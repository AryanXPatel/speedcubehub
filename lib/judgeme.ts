// Judge.me Reviews API Client
// Judge.me is a Shopify reviews app that provides public API access

const JUDGEME_API_URL = "https://judge.me/api/v1";
const SHOP_DOMAIN = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN?.replace("https://", "").replace("/", "") || "";

export interface JudgeMeReview {
  id: number;
  title: string;
  body: string;
  rating: number;
  reviewer: {
    id: number;
    email: string;
    name: string;
    phone: string | null;
  };
  created_at: string;
  curated: string;
  verified: string;
  product_title: string;
  product_handle: string;
}

export interface JudgeMeReviewsResponse {
  reviews: JudgeMeReview[];
  per_page: number;
  current_page: number;
  total_count: number;
}

export interface JudgeMeWidgetResponse {
  widget: string;
  badge: string;
  average_rating: number;
  review_count: number;
}

/**
 * Fetch product reviews from Judge.me API
 * @param productHandle - The Shopify product handle
 * @param page - Page number (1-indexed)
 * @param perPage - Number of reviews per page
 */
export async function getProductReviews(
  productHandle: string,
  page: number = 1,
  perPage: number = 10
): Promise<JudgeMeReviewsResponse> {
  const url = new URL(`${JUDGEME_API_URL}/reviews`);
  url.searchParams.append("shop_domain", SHOP_DOMAIN);
  url.searchParams.append("handle", productHandle);
  url.searchParams.append("page", page.toString());
  url.searchParams.append("per_page", perPage.toString());

  const response = await fetch(url.toString(), {
    method: "GET",
    headers: {
      "Accept": "application/json",
    },
    next: { revalidate: 300 }, // Cache for 5 minutes
  });

  if (!response.ok) {
    console.error(`Judge.me API error: ${response.status}`);
    return { reviews: [], per_page: perPage, current_page: page, total_count: 0 };
  }

  return response.json();
}

/**
 * Get review widget data for a product
 * @param productHandle - The Shopify product handle
 */
export async function getProductReviewWidget(
  productHandle: string
): Promise<JudgeMeWidgetResponse | null> {
  const url = new URL(`${JUDGEME_API_URL}/widgets/product_review`);
  url.searchParams.append("shop_domain", SHOP_DOMAIN);
  url.searchParams.append("handle", productHandle);

  const response = await fetch(url.toString(), {
    method: "GET",
    headers: {
      "Accept": "application/json",
    },
    next: { revalidate: 300 }, // Cache for 5 minutes
  });

  if (!response.ok) {
    console.error(`Judge.me widget API error: ${response.status}`);
    return null;
  }

  return response.json();
}

/**
 * Get the URL to write a review for a product on Judge.me
 * @param productHandle - The Shopify product handle
 */
export function getWriteReviewUrl(productHandle: string): string {
  return `https://judge.me/reviews/${SHOP_DOMAIN.replace(".myshopify.com", "")}/${productHandle}#product-reviews`;
}

/**
 * Transform Judge.me review to app review format
 */
export function transformReview(review: JudgeMeReview) {
  return {
    id: review.id,
    author: review.reviewer.name || "Anonymous",
    rating: review.rating,
    date: review.created_at,
    title: review.title || "",
    content: review.body,
    verified: review.verified === "buyer" || review.verified === "admin",
  };
}
