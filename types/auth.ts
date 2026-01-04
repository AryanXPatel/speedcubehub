// Customer & Authentication Types

export interface CustomerAddress {
  id: string;
  firstName?: string;
  lastName?: string;
  company?: string;
  address1?: string;
  address2?: string;
  city?: string;
  province?: string;
  provinceCode?: string;
  country?: string;
  countryCodeV2?: string;
  zip?: string;
  phone?: string;
  formatted?: string[];
}

export interface CustomerOrder {
  id: string;
  orderNumber: number;
  name: string;
  processedAt: string;
  financialStatus: string;
  fulfillmentStatus: string;
  currentTotalPrice: {
    amount: string;
    currencyCode: string;
  };
  lineItems: {
    edges: {
      node: {
        title: string;
        quantity: number;
        variant?: {
          title: string;
          price: {
            amount: string;
            currencyCode: string;
          };
          image?: {
            url: string;
            altText?: string;
          };
          product: {
            handle: string;
          };
        };
      };
    }[];
  };
  shippingAddress?: CustomerAddress;
  successfulFulfillments?: {
    trackingCompany?: string;
    trackingInfo?: {
      number?: string;
      url?: string;
    }[];
  }[];
}

export interface Customer {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  displayName: string;
  phone?: string;
  acceptsMarketing: boolean;
  createdAt: string;
  defaultAddress?: CustomerAddress;
  addresses: {
    edges: {
      node: CustomerAddress;
    }[];
  };
  orders: {
    edges: {
      node: CustomerOrder;
    }[];
  };
}

export interface CustomerAccessToken {
  accessToken: string;
  expiresAt: string;
}

export interface WishlistItem {
  id: string;
  productId: string;
  variantId?: string;
  addedAt: string;
  // For display purposes (stored locally, refreshed from Shopify)
  name?: string;
  image?: string;
  price?: number;
  slug?: string;
}

export interface AuthState {
  customer: Customer | null;
  accessToken: string | null;
  expiresAt: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  error: string | null;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
  acceptsMarketing?: boolean;
}

export interface CustomerUpdateInput {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  password?: string;
  acceptsMarketing?: boolean;
}

export interface AddressInput {
  firstName?: string;
  lastName?: string;
  company?: string;
  address1?: string;
  address2?: string;
  city?: string;
  province?: string;
  country?: string;
  zip?: string;
  phone?: string;
}

// API Response types
export interface CustomerUserError {
  code?: string;
  field?: string[];
  message: string;
}

export interface CustomerCreateResponse {
  customer: Customer | null;
  customerUserErrors: CustomerUserError[];
}

export interface CustomerAccessTokenCreateResponse {
  customerAccessToken: CustomerAccessToken | null;
  customerUserErrors: CustomerUserError[];
}
