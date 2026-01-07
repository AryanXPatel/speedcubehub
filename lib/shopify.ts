// Shopify Storefront API Client
// Handles all GraphQL queries to the Shopify Storefront API

const domain = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN?.replace(/^https?:\/\//, "").replace(/\/$/, "") || "";
const storefrontAccessToken = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN || "";
const apiVersion = process.env.NEXT_PUBLIC_SHOPIFY_API_VERSION || "2025-10";

// Check if Shopify integration is enabled
export function isShopifyEnabled(): boolean {
  return process.env.NEXT_PUBLIC_USE_SHOPIFY === "true" && !!domain && !!storefrontAccessToken;
}

// Validate environment variables
function validateEnv(): boolean {
  if (!domain || !storefrontAccessToken) {
    console.warn("Shopify environment variables not configured. Using fallback data.");
    return false;
  }
  return true;
}

const endpoint = domain ? `https://${domain}/api/${apiVersion}/graphql.json` : "";

// Type definitions
export interface ShopifyImage {
  url: string;
  altText: string | null;
  width: number;
  height: number;
}

export interface ShopifyPrice {
  amount: string;
  currencyCode: string;
}

export interface ShopifyProductVariant {
  id: string;
  title: string;
  availableForSale: boolean;
  price: ShopifyPrice;
  compareAtPrice: ShopifyPrice | null;
  selectedOptions: { name: string; value: string }[];
  image: ShopifyImage | null;
  sku: string | null;
}

export interface ShopifyProduct {
  id: string;
  handle: string;
  title: string;
  description: string;
  descriptionHtml: string;
  productType: string;
  vendor: string;
  tags: string[];
  availableForSale: boolean;
  priceRange: {
    minVariantPrice: ShopifyPrice;
    maxVariantPrice: ShopifyPrice;
  };
  compareAtPriceRange: {
    minVariantPrice: ShopifyPrice;
    maxVariantPrice: ShopifyPrice;
  };
  images: {
    edges: { node: ShopifyImage }[];
  };
  variants: {
    edges: { node: ShopifyProductVariant }[];
  };
  featuredImage: ShopifyImage | null;
  seo: {
    title: string | null;
    description: string | null;
  };
}

export interface ShopifyCollection {
  id: string;
  handle: string;
  title: string;
  description: string;
  image: ShopifyImage | null;
  products?: {
    edges: { node: ShopifyProduct }[];
  };
}

export interface ShopifyCart {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  cost: {
    totalAmount: ShopifyPrice;
    subtotalAmount: ShopifyPrice;
    totalTaxAmount: ShopifyPrice | null;
  };
  lines: {
    edges: {
      node: {
        id: string;
        quantity: number;
        cost: {
          totalAmount: ShopifyPrice;
        };
        merchandise: {
          id: string;
          title: string;
          selectedOptions: { name: string; value: string }[];
          product: {
            id: string;
            handle: string;
            title: string;
            images: {
              edges: { node: ShopifyImage }[];
            };
          };
          price: ShopifyPrice;
          image: ShopifyImage | null;
        };
      };
    }[];
  };
}

// GraphQL Query Helper
async function shopifyFetch<T>({
  query,
  variables = {},
  revalidate = 60, // Revalidate every 60 seconds by default (ISR)
}: {
  query: string;
  variables?: Record<string, unknown>;
  revalidate?: number | false;
}): Promise<T> {
  if (!validateEnv()) {
    throw new Error("Shopify not configured");
  }

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": storefrontAccessToken,
      },
      body: JSON.stringify({ query, variables }),
      next: revalidate === false ? undefined : { revalidate },
    });

    const json = await response.json();

    if (json.errors && json.data) {
      console.warn("Shopify API partial errors:", json.errors);
      return json.data;
    }

    if (json.errors && !json.data) {
      console.error("Shopify API Error:", json.errors);
      throw new Error(json.errors[0]?.message || "Shopify API Error");
    }

    return json.data;
  } catch (error) {
    console.error("Shopify Fetch Error:", error);
    throw error;
  }
}

/**
 * Fetch all pages of a paginated Shopify GraphQL connection using cursor-based pagination
 */
async function fetchAllPages<T>(
  fetchPage: (cursor: string | null) => Promise<{
    items: T[];
    pageInfo: { hasNextPage: boolean; endCursor: string | null };
  }>,
  maxPages: number = 50
): Promise<T[]> {
  const allItems: T[] = [];
  let cursor: string | null = null;
  let hasNextPage = true;
  let pageCount = 0;

  while (hasNextPage && pageCount < maxPages) {
    const { items, pageInfo } = await fetchPage(cursor);
    allItems.push(...items);
    hasNextPage = pageInfo.hasNextPage;
    cursor = pageInfo.endCursor;
    pageCount++;
  }

  return allItems;
}

// Product Fragment for reusable queries
const PRODUCT_FRAGMENT = `
  fragment ProductFragment on Product {
    id
    handle
    title
    description
    descriptionHtml
    productType
    vendor
    tags
    availableForSale
    priceRange {
      minVariantPrice {
        amount
        currencyCode
      }
      maxVariantPrice {
        amount
        currencyCode
      }
    }
    compareAtPriceRange {
      minVariantPrice {
        amount
        currencyCode
      }
      maxVariantPrice {
        amount
        currencyCode
      }
    }
    featuredImage {
      url
      altText
      width
      height
    }
    images(first: 10) {
      edges {
        node {
          url
          altText
          width
          height
        }
      }
    }
    variants(first: 10) {
      edges {
        node {
          id
          title
          availableForSale
          sku
          price {
            amount
            currencyCode
          }
          compareAtPrice {
            amount
            currencyCode
          }
          selectedOptions {
            name
            value
          }
          image {
            url
            altText
            width
            height
          }
        }
      }
    }
    seo {
      title
      description
    }
  }
`;

const CART_FRAGMENT = `
  fragment CartFragment on Cart {
    id
    checkoutUrl
    totalQuantity
    cost {
      totalAmount {
        amount
        currencyCode
      }
      subtotalAmount {
        amount
        currencyCode
      }
      totalTaxAmount {
        amount
        currencyCode
      }
    }
    lines(first: 100) {
      edges {
        node {
          id
          quantity
          cost {
            totalAmount {
              amount
              currencyCode
            }
          }
          merchandise {
            ... on ProductVariant {
              id
              title
              selectedOptions {
                name
                value
              }
              product {
                id
                handle
                title
                images(first: 1) {
                  edges {
                    node {
                      url
                      altText
                      width
                      height
                    }
                  }
                }
              }
              price {
                amount
                currencyCode
              }
              image {
                url
                altText
                width
                height
              }
            }
          }
        }
      }
    }
  }
`;

// ===== PRODUCT QUERIES =====

export async function getAllProducts(): Promise<ShopifyProduct[]> {
  const PRODUCTS_PER_PAGE = 50;

  const fetchPage = async (cursor: string | null) => {
    const query = `
      ${PRODUCT_FRAGMENT}
      query GetAllProducts($first: Int!, $after: String) {
        products(first: $first, after: $after) {
          edges {
            node {
              ...ProductFragment
            }
          }
          pageInfo {
            hasNextPage
            endCursor
          }
        }
      }
    `;

    const data = await shopifyFetch<{
      products: {
        edges: { node: ShopifyProduct }[];
        pageInfo: { hasNextPage: boolean; endCursor: string | null };
      };
    }>({
      query,
      variables: { first: PRODUCTS_PER_PAGE, after: cursor },
    });

    return {
      items: data.products.edges.map((edge) => edge.node),
      pageInfo: data.products.pageInfo,
    };
  };

  return fetchAllPages(fetchPage);
}

export async function getProductByHandle(handle: string): Promise<ShopifyProduct | null> {
  const query = `
    ${PRODUCT_FRAGMENT}
    query GetProductByHandle($handle: String!) {
      product(handle: $handle) {
        ...ProductFragment
      }
    }
  `;

  const data = await shopifyFetch<{ product: ShopifyProduct | null }>({
    query,
    variables: { handle },
  });

  return data.product;
}

export async function getProductsByCollection(
  collectionHandle: string
): Promise<ShopifyProduct[]> {
  const PRODUCTS_PER_PAGE = 50;

  const fetchPage = async (cursor: string | null) => {
    const query = `
      ${PRODUCT_FRAGMENT}
      query GetProductsByCollection($handle: String!, $first: Int!, $after: String) {
        collection(handle: $handle) {
          products(first: $first, after: $after) {
            edges {
              node {
                ...ProductFragment
              }
            }
            pageInfo {
              hasNextPage
              endCursor
            }
          }
        }
      }
    `;

    const data = await shopifyFetch<{
      collection: {
        products: {
          edges: { node: ShopifyProduct }[];
          pageInfo: { hasNextPage: boolean; endCursor: string | null };
        };
      } | null;
    }>({
      query,
      variables: { handle: collectionHandle, first: PRODUCTS_PER_PAGE, after: cursor },
    });

    if (!data.collection) {
      return { items: [], pageInfo: { hasNextPage: false, endCursor: null } };
    }

    return {
      items: data.collection.products.edges.map((edge) => edge.node),
      pageInfo: data.collection.products.pageInfo,
    };
  };

  return fetchAllPages(fetchPage);
}

export async function getProductsByTag(tag: string): Promise<ShopifyProduct[]> {
  const PRODUCTS_PER_PAGE = 50;

  const fetchPage = async (cursor: string | null) => {
    const query = `
      ${PRODUCT_FRAGMENT}
      query GetProductsByTag($query: String!, $first: Int!, $after: String) {
        products(first: $first, query: $query, after: $after) {
          edges {
            node {
              ...ProductFragment
            }
          }
          pageInfo {
            hasNextPage
            endCursor
          }
        }
      }
    `;

    const data = await shopifyFetch<{
      products: {
        edges: { node: ShopifyProduct }[];
        pageInfo: { hasNextPage: boolean; endCursor: string | null };
      };
    }>({
      query,
      variables: { query: `tag:${tag}`, first: PRODUCTS_PER_PAGE, after: cursor },
    });

    return {
      items: data.products.edges.map((edge) => edge.node),
      pageInfo: data.products.pageInfo,
    };
  };

  return fetchAllPages(fetchPage);
}

export async function searchProducts(
  searchQuery: string,
  first: number = 20
): Promise<ShopifyProduct[]> {
  const query = `
    ${PRODUCT_FRAGMENT}
    query SearchProducts($query: String!, $first: Int!) {
      products(first: $first, query: $query) {
        edges {
          node {
            ...ProductFragment
          }
        }
      }
    }
  `;

  const data = await shopifyFetch<{
    products: { edges: { node: ShopifyProduct }[] };
  }>({
    query,
    variables: { query: searchQuery, first },
  });

  return data.products.edges.map((edge) => edge.node);
}

// ===== COLLECTION QUERIES =====

export async function getAllCollections(): Promise<ShopifyCollection[]> {
  const query = `
    query GetAllCollections {
      collections(first: 20) {
        edges {
          node {
            id
            handle
            title
            description
            image {
              url
              altText
              width
              height
            }
          }
        }
      }
    }
  `;

  const data = await shopifyFetch<{
    collections: { edges: { node: ShopifyCollection }[] };
  }>({ query });

  return data.collections.edges.map((edge) => edge.node);
}

export async function getCollectionByHandle(handle: string): Promise<ShopifyCollection | null> {
  const query = `
    ${PRODUCT_FRAGMENT}
    query GetCollectionByHandle($handle: String!) {
      collection(handle: $handle) {
        id
        handle
        title
        description
        image {
          url
          altText
          width
          height
        }
        products(first: 50) {
          edges {
            node {
              ...ProductFragment
            }
          }
        }
      }
    }
  `;

  const data = await shopifyFetch<{ collection: ShopifyCollection | null }>({
    query,
    variables: { handle },
  });

  return data.collection;
}

// ===== CART MUTATIONS =====

export async function createCart(): Promise<ShopifyCart> {
  const query = `
    ${CART_FRAGMENT}
    mutation CreateCart {
      cartCreate {
        cart {
          ...CartFragment
        }
        userErrors {
          field
          message
        }
      }
    }
  `;

  const data = await shopifyFetch<{
    cartCreate: {
      cart: ShopifyCart;
      userErrors: { field: string; message: string }[];
    };
  }>({ query });

  if (data.cartCreate.userErrors.length > 0) {
    throw new Error(data.cartCreate.userErrors[0].message);
  }

  return data.cartCreate.cart;
}

export async function getCart(cartId: string): Promise<ShopifyCart | null> {
  const query = `
    ${CART_FRAGMENT}
    query GetCart($cartId: ID!) {
      cart(id: $cartId) {
        ...CartFragment
      }
    }
  `;

  const data = await shopifyFetch<{ cart: ShopifyCart | null }>({
    query,
    variables: { cartId },
  });

  return data.cart;
}

export async function addToCart(
  cartId: string,
  lines: { merchandiseId: string; quantity: number }[]
): Promise<ShopifyCart> {
  const query = `
    ${CART_FRAGMENT}
    mutation AddToCart($cartId: ID!, $lines: [CartLineInput!]!) {
      cartLinesAdd(cartId: $cartId, lines: $lines) {
        cart {
          ...CartFragment
        }
        userErrors {
          field
          message
        }
      }
    }
  `;

  const data = await shopifyFetch<{
    cartLinesAdd: {
      cart: ShopifyCart;
      userErrors: { field: string; message: string }[];
    };
  }>({
    query,
    variables: { cartId, lines },
  });

  if (data.cartLinesAdd.userErrors.length > 0) {
    throw new Error(data.cartLinesAdd.userErrors[0].message);
  }

  return data.cartLinesAdd.cart;
}

export async function updateCartLines(
  cartId: string,
  lines: { id: string; quantity: number }[]
): Promise<ShopifyCart> {
  const query = `
    ${CART_FRAGMENT}
    mutation UpdateCartLines($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
      cartLinesUpdate(cartId: $cartId, lines: $lines) {
        cart {
          ...CartFragment
        }
        userErrors {
          field
          message
        }
      }
    }
  `;

  const data = await shopifyFetch<{
    cartLinesUpdate: {
      cart: ShopifyCart;
      userErrors: { field: string; message: string }[];
    };
  }>({
    query,
    variables: { cartId, lines },
  });

  if (data.cartLinesUpdate.userErrors.length > 0) {
    throw new Error(data.cartLinesUpdate.userErrors[0].message);
  }

  return data.cartLinesUpdate.cart;
}

export async function removeFromCart(
  cartId: string,
  lineIds: string[]
): Promise<ShopifyCart> {
  const query = `
    ${CART_FRAGMENT}
    mutation RemoveFromCart($cartId: ID!, $lineIds: [ID!]!) {
      cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
        cart {
          ...CartFragment
        }
        userErrors {
          field
          message
        }
      }
    }
  `;

  const data = await shopifyFetch<{
    cartLinesRemove: {
      cart: ShopifyCart;
      userErrors: { field: string; message: string }[];
    };
  }>({
    query,
    variables: { cartId, lineIds },
  });

  if (data.cartLinesRemove.userErrors.length > 0) {
    throw new Error(data.cartLinesRemove.userErrors[0].message);
  }

  return data.cartLinesRemove.cart;
}
