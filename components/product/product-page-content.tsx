"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import type { Product } from "@/types";
import { cn } from "@/lib/utils";
import { ProductBreadcrumb } from "./product-breadcrumb";
import { ProductImageGallery } from "./product-image-gallery";
import { ProductInfo } from "./product-info";
import { ProductTabs } from "./product-tabs";
import { RelatedProducts } from "./related-products";
import { TrustFeatures } from "./trust-features";

interface ProductPageContentProps {
  product: Product;
  relatedProducts: Product[];
}

export function ProductPageContent({
  product,
  relatedProducts,
}: ProductPageContentProps) {
  return (
    <>
      {/* Breadcrumb */}
      <section className="border-b border-[var(--neutral-100)]">
        <div className="container mx-auto px-4">
          <ProductBreadcrumb product={product} />
        </div>
      </section>

      {/* Main Product Section */}
      <section className="py-8 md:py-12 lg:py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
            {/* Left: Image Gallery */}
            <ProductImageGallery product={product} />

            {/* Right: Product Info */}
            <ProductInfo product={product} />
          </div>
        </div>
      </section>

      {/* Trust Features */}
      <TrustFeatures />

      {/* Product Tabs (Description, Specs, Shipping, Reviews) */}
      <ProductTabs product={product} />

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <RelatedProducts products={relatedProducts} />
      )}
    </>
  );
}
