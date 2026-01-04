// Shopify Customer API - Authentication & Account Management
// Uses Storefront API Legacy Customer Mutations

import type {
  Customer,
  CustomerAccessToken,
  CustomerUserError,
  CustomerOrder,
  CustomerAddress,
  AddressInput,
  CustomerUpdateInput,
} from "@/types/auth";

const domain = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN?.replace(/^https?:\/\//, "").replace(/\/$/, "") || "";
const storefrontAccessToken = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN || "";
const apiVersion = process.env.NEXT_PUBLIC_SHOPIFY_API_VERSION || "2025-10";

const endpoint = domain ? `https://${domain}/api/${apiVersion}/graphql.json` : "";

// GraphQL Fetch Helper (client-side compatible)
async function customerFetch<T>({
  query,
  variables = {},
}: {
  query: string;
  variables?: Record<string, unknown>;
}): Promise<T> {
  if (!domain || !storefrontAccessToken) {
    throw new Error("Shopify not configured");
  }

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": storefrontAccessToken,
    },
    body: JSON.stringify({ query, variables }),
  });

  const json = await response.json();

  if (json.errors) {
    console.error("Shopify Customer API Error:", json.errors);
    throw new Error(json.errors[0]?.message || "Shopify API Error");
  }

  return json.data;
}

// ===== FRAGMENTS =====

const CUSTOMER_ADDRESS_FRAGMENT = `
  fragment CustomerAddressFragment on MailingAddress {
    id
    firstName
    lastName
    company
    address1
    address2
    city
    province
    provinceCode
    country
    countryCodeV2
    zip
    phone
    formatted
  }
`;

const CUSTOMER_ORDER_FRAGMENT = `
  fragment CustomerOrderFragment on Order {
    id
    orderNumber
    name
    processedAt
    financialStatus
    fulfillmentStatus
    currentTotalPrice {
      amount
      currencyCode
    }
    lineItems(first: 10) {
      edges {
        node {
          title
          quantity
          variant {
            title
            price {
              amount
              currencyCode
            }
            image {
              url
              altText
            }
            product {
              handle
            }
          }
        }
      }
    }
    shippingAddress {
      ...CustomerAddressFragment
    }
    successfulFulfillments(first: 5) {
      trackingCompany
      trackingInfo(first: 5) {
        number
        url
      }
    }
  }
  ${CUSTOMER_ADDRESS_FRAGMENT}
`;

const CUSTOMER_FRAGMENT = `
  fragment CustomerFragment on Customer {
    id
    email
    firstName
    lastName
    displayName
    phone
    acceptsMarketing
    createdAt
    defaultAddress {
      ...CustomerAddressFragment
    }
    addresses(first: 10) {
      edges {
        node {
          ...CustomerAddressFragment
        }
      }
    }
    orders(first: 20, sortKey: PROCESSED_AT, reverse: true) {
      edges {
        node {
          ...CustomerOrderFragment
        }
      }
    }
  }
  ${CUSTOMER_ADDRESS_FRAGMENT}
  ${CUSTOMER_ORDER_FRAGMENT}
`;

// ===== AUTHENTICATION MUTATIONS =====

/**
 * Create a new customer account
 */
export async function customerCreate(
  email: string,
  password: string,
  firstName?: string,
  lastName?: string,
  acceptsMarketing: boolean = false
): Promise<{ customer: Customer | null; errors: CustomerUserError[] }> {
  const query = `
    mutation customerCreate($input: CustomerCreateInput!) {
      customerCreate(input: $input) {
        customer {
          id
          email
          firstName
          lastName
          displayName
          acceptsMarketing
          createdAt
        }
        customerUserErrors {
          code
          field
          message
        }
      }
    }
  `;

  const data = await customerFetch<{
    customerCreate: {
      customer: Customer | null;
      customerUserErrors: CustomerUserError[];
    };
  }>({
    query,
    variables: {
      input: {
        email,
        password,
        firstName,
        lastName,
        acceptsMarketing,
      },
    },
  });

  return {
    customer: data.customerCreate.customer,
    errors: data.customerCreate.customerUserErrors,
  };
}

/**
 * Login - Create customer access token
 */
export async function customerAccessTokenCreate(
  email: string,
  password: string
): Promise<{ accessToken: CustomerAccessToken | null; errors: CustomerUserError[] }> {
  const query = `
    mutation customerAccessTokenCreate($input: CustomerAccessTokenCreateInput!) {
      customerAccessTokenCreate(input: $input) {
        customerAccessToken {
          accessToken
          expiresAt
        }
        customerUserErrors {
          code
          field
          message
        }
      }
    }
  `;

  const data = await customerFetch<{
    customerAccessTokenCreate: {
      customerAccessToken: CustomerAccessToken | null;
      customerUserErrors: CustomerUserError[];
    };
  }>({
    query,
    variables: {
      input: { email, password },
    },
  });

  return {
    accessToken: data.customerAccessTokenCreate.customerAccessToken,
    errors: data.customerAccessTokenCreate.customerUserErrors,
  };
}

/**
 * Logout - Delete customer access token
 */
export async function customerAccessTokenDelete(
  accessToken: string
): Promise<{ deletedAccessToken: string | null; errors: CustomerUserError[] }> {
  const query = `
    mutation customerAccessTokenDelete($customerAccessToken: String!) {
      customerAccessTokenDelete(customerAccessToken: $customerAccessToken) {
        deletedAccessToken
        deletedCustomerAccessTokenId
        userErrors {
          field
          message
        }
      }
    }
  `;

  const data = await customerFetch<{
    customerAccessTokenDelete: {
      deletedAccessToken: string | null;
      deletedCustomerAccessTokenId: string | null;
      userErrors: CustomerUserError[];
    };
  }>({
    query,
    variables: { customerAccessToken: accessToken },
  });

  return {
    deletedAccessToken: data.customerAccessTokenDelete.deletedAccessToken,
    errors: data.customerAccessTokenDelete.userErrors,
  };
}

/**
 * Renew customer access token (before expiry)
 */
export async function customerAccessTokenRenew(
  accessToken: string
): Promise<{ accessToken: CustomerAccessToken | null; errors: CustomerUserError[] }> {
  const query = `
    mutation customerAccessTokenRenew($customerAccessToken: String!) {
      customerAccessTokenRenew(customerAccessToken: $customerAccessToken) {
        customerAccessToken {
          accessToken
          expiresAt
        }
        userErrors {
          field
          message
        }
      }
    }
  `;

  const data = await customerFetch<{
    customerAccessTokenRenew: {
      customerAccessToken: CustomerAccessToken | null;
      userErrors: CustomerUserError[];
    };
  }>({
    query,
    variables: { customerAccessToken: accessToken },
  });

  return {
    accessToken: data.customerAccessTokenRenew.customerAccessToken,
    errors: data.customerAccessTokenRenew.userErrors,
  };
}

/**
 * Send password recovery email
 */
export async function customerRecover(
  email: string
): Promise<{ errors: CustomerUserError[] }> {
  const query = `
    mutation customerRecover($email: String!) {
      customerRecover(email: $email) {
        customerUserErrors {
          code
          field
          message
        }
      }
    }
  `;

  const data = await customerFetch<{
    customerRecover: {
      customerUserErrors: CustomerUserError[];
    };
  }>({
    query,
    variables: { email },
  });

  return {
    errors: data.customerRecover.customerUserErrors,
  };
}

/**
 * Reset password with token (from email link)
 */
export async function customerReset(
  id: string,
  password: string,
  resetToken: string
): Promise<{ accessToken: CustomerAccessToken | null; errors: CustomerUserError[] }> {
  const query = `
    mutation customerReset($id: ID!, $input: CustomerResetInput!) {
      customerReset(id: $id, input: $input) {
        customerAccessToken {
          accessToken
          expiresAt
        }
        customerUserErrors {
          code
          field
          message
        }
      }
    }
  `;

  const data = await customerFetch<{
    customerReset: {
      customerAccessToken: CustomerAccessToken | null;
      customerUserErrors: CustomerUserError[];
    };
  }>({
    query,
    variables: {
      id,
      input: { password, resetToken },
    },
  });

  return {
    accessToken: data.customerReset.customerAccessToken,
    errors: data.customerReset.customerUserErrors,
  };
}

/**
 * Reset password by URL (alternative method)
 */
export async function customerResetByUrl(
  resetUrl: string,
  password: string
): Promise<{ accessToken: CustomerAccessToken | null; errors: CustomerUserError[] }> {
  const query = `
    mutation customerResetByUrl($resetUrl: URL!, $password: String!) {
      customerResetByUrl(resetUrl: $resetUrl, password: $password) {
        customerAccessToken {
          accessToken
          expiresAt
        }
        customerUserErrors {
          code
          field
          message
        }
      }
    }
  `;

  const data = await customerFetch<{
    customerResetByUrl: {
      customerAccessToken: CustomerAccessToken | null;
      customerUserErrors: CustomerUserError[];
    };
  }>({
    query,
    variables: { resetUrl, password },
  });

  return {
    accessToken: data.customerResetByUrl.customerAccessToken,
    errors: data.customerResetByUrl.customerUserErrors,
  };
}

// ===== CUSTOMER QUERIES =====

/**
 * Get customer details by access token
 */
export async function getCustomer(
  accessToken: string
): Promise<Customer | null> {
  const query = `
    ${CUSTOMER_FRAGMENT}
    query getCustomer($customerAccessToken: String!) {
      customer(customerAccessToken: $customerAccessToken) {
        ...CustomerFragment
      }
    }
  `;

  const data = await customerFetch<{
    customer: Customer | null;
  }>({
    query,
    variables: { customerAccessToken: accessToken },
  });

  return data.customer;
}

/**
 * Get customer orders
 */
export async function getCustomerOrders(
  accessToken: string,
  first: number = 20
): Promise<CustomerOrder[]> {
  const query = `
    ${CUSTOMER_ORDER_FRAGMENT}
    query getCustomerOrders($customerAccessToken: String!, $first: Int!) {
      customer(customerAccessToken: $customerAccessToken) {
        orders(first: $first, sortKey: PROCESSED_AT, reverse: true) {
          edges {
            node {
              ...CustomerOrderFragment
            }
          }
        }
      }
    }
  `;

  const data = await customerFetch<{
    customer: {
      orders: {
        edges: { node: CustomerOrder }[];
      };
    } | null;
  }>({
    query,
    variables: { customerAccessToken: accessToken, first },
  });

  return data.customer?.orders.edges.map((edge) => edge.node) || [];
}

// ===== CUSTOMER UPDATE MUTATIONS =====

/**
 * Update customer profile
 */
export async function customerUpdate(
  accessToken: string,
  customer: CustomerUpdateInput
): Promise<{ customer: Customer | null; errors: CustomerUserError[] }> {
  const query = `
    mutation customerUpdate($customerAccessToken: String!, $customer: CustomerUpdateInput!) {
      customerUpdate(customerAccessToken: $customerAccessToken, customer: $customer) {
        customer {
          id
          email
          firstName
          lastName
          displayName
          phone
          acceptsMarketing
        }
        customerUserErrors {
          code
          field
          message
        }
      }
    }
  `;

  const data = await customerFetch<{
    customerUpdate: {
      customer: Customer | null;
      customerUserErrors: CustomerUserError[];
    };
  }>({
    query,
    variables: { customerAccessToken: accessToken, customer },
  });

  return {
    customer: data.customerUpdate.customer,
    errors: data.customerUpdate.customerUserErrors,
  };
}

// ===== ADDRESS MUTATIONS =====

/**
 * Create a new customer address
 */
export async function customerAddressCreate(
  accessToken: string,
  address: AddressInput
): Promise<{ address: CustomerAddress | null; errors: CustomerUserError[] }> {
  const query = `
    ${CUSTOMER_ADDRESS_FRAGMENT}
    mutation customerAddressCreate($customerAccessToken: String!, $address: MailingAddressInput!) {
      customerAddressCreate(customerAccessToken: $customerAccessToken, address: $address) {
        customerAddress {
          ...CustomerAddressFragment
        }
        customerUserErrors {
          code
          field
          message
        }
      }
    }
  `;

  const data = await customerFetch<{
    customerAddressCreate: {
      customerAddress: CustomerAddress | null;
      customerUserErrors: CustomerUserError[];
    };
  }>({
    query,
    variables: { customerAccessToken: accessToken, address },
  });

  return {
    address: data.customerAddressCreate.customerAddress,
    errors: data.customerAddressCreate.customerUserErrors,
  };
}

/**
 * Update an existing customer address
 */
export async function customerAddressUpdate(
  accessToken: string,
  addressId: string,
  address: AddressInput
): Promise<{ address: CustomerAddress | null; errors: CustomerUserError[] }> {
  const query = `
    ${CUSTOMER_ADDRESS_FRAGMENT}
    mutation customerAddressUpdate($customerAccessToken: String!, $id: ID!, $address: MailingAddressInput!) {
      customerAddressUpdate(customerAccessToken: $customerAccessToken, id: $id, address: $address) {
        customerAddress {
          ...CustomerAddressFragment
        }
        customerUserErrors {
          code
          field
          message
        }
      }
    }
  `;

  const data = await customerFetch<{
    customerAddressUpdate: {
      customerAddress: CustomerAddress | null;
      customerUserErrors: CustomerUserError[];
    };
  }>({
    query,
    variables: { customerAccessToken: accessToken, id: addressId, address },
  });

  return {
    address: data.customerAddressUpdate.customerAddress,
    errors: data.customerAddressUpdate.customerUserErrors,
  };
}

/**
 * Delete a customer address
 */
export async function customerAddressDelete(
  accessToken: string,
  addressId: string
): Promise<{ deletedId: string | null; errors: CustomerUserError[] }> {
  const query = `
    mutation customerAddressDelete($customerAccessToken: String!, $id: ID!) {
      customerAddressDelete(customerAccessToken: $customerAccessToken, id: $id) {
        deletedCustomerAddressId
        customerUserErrors {
          code
          field
          message
        }
      }
    }
  `;

  const data = await customerFetch<{
    customerAddressDelete: {
      deletedCustomerAddressId: string | null;
      customerUserErrors: CustomerUserError[];
    };
  }>({
    query,
    variables: { customerAccessToken: accessToken, id: addressId },
  });

  return {
    deletedId: data.customerAddressDelete.deletedCustomerAddressId,
    errors: data.customerAddressDelete.customerUserErrors,
  };
}

/**
 * Set default address
 */
export async function customerDefaultAddressUpdate(
  accessToken: string,
  addressId: string
): Promise<{ customer: Customer | null; errors: CustomerUserError[] }> {
  const query = `
    mutation customerDefaultAddressUpdate($customerAccessToken: String!, $addressId: ID!) {
      customerDefaultAddressUpdate(customerAccessToken: $customerAccessToken, addressId: $addressId) {
        customer {
          id
          defaultAddress {
            id
          }
        }
        customerUserErrors {
          code
          field
          message
        }
      }
    }
  `;

  const data = await customerFetch<{
    customerDefaultAddressUpdate: {
      customer: Customer | null;
      customerUserErrors: CustomerUserError[];
    };
  }>({
    query,
    variables: { customerAccessToken: accessToken, addressId },
  });

  return {
    customer: data.customerDefaultAddressUpdate.customer,
    errors: data.customerDefaultAddressUpdate.customerUserErrors,
  };
}

// ===== CART BUYER IDENTITY =====

/**
 * Associate customer with cart (for logged-in checkout)
 */
export async function updateCartBuyerIdentity(
  cartId: string,
  customerAccessToken: string
): Promise<{ cartId: string; errors: CustomerUserError[] }> {
  const query = `
    mutation cartBuyerIdentityUpdate($cartId: ID!, $buyerIdentity: CartBuyerIdentityInput!) {
      cartBuyerIdentityUpdate(cartId: $cartId, buyerIdentity: $buyerIdentity) {
        cart {
          id
          buyerIdentity {
            email
            phone
            customer {
              id
            }
          }
        }
        userErrors {
          field
          message
        }
      }
    }
  `;

  const data = await customerFetch<{
    cartBuyerIdentityUpdate: {
      cart: { id: string } | null;
      userErrors: CustomerUserError[];
    };
  }>({
    query,
    variables: {
      cartId,
      buyerIdentity: { customerAccessToken },
    },
  });

  return {
    cartId: data.cartBuyerIdentityUpdate.cart?.id || cartId,
    errors: data.cartBuyerIdentityUpdate.userErrors,
  };
}
