"use client";

import { useState, useEffect, useMemo } from "react";
import { cn } from "@/lib/utils";
import type { Product, ProductVariant } from "@/types";

interface VariantSelectorProps {
  product: Product;
  onVariantChange: (variant: ProductVariant) => void;
  className?: string;
}

export function VariantSelector({
  product,
  onVariantChange,
  className,
}: VariantSelectorProps) {
  // Track selected options
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});

  // Initialize with first variant's options
  useEffect(() => {
    if (product.variants && product.variants.length > 0 && product.options) {
      const initialOptions: Record<string, string> = {};
      product.variants[0].options.forEach((opt) => {
        initialOptions[opt.name] = opt.value;
      });
      setSelectedOptions(initialOptions);
    }
  }, [product.variants, product.options]);

  // Find the variant that matches selected options
  const selectedVariant = useMemo(() => {
    if (!product.variants || product.variants.length === 0) return null;

    return product.variants.find((variant) =>
      variant.options.every(
        (opt) => selectedOptions[opt.name] === opt.value
      )
    );
  }, [product.variants, selectedOptions]);

  // Notify parent when variant changes
  useEffect(() => {
    if (selectedVariant) {
      onVariantChange(selectedVariant);
    }
  }, [selectedVariant, onVariantChange]);

  // Handle option selection
  const handleOptionChange = (optionName: string, value: string) => {
    setSelectedOptions((prev) => ({
      ...prev,
      [optionName]: value,
    }));
  };

  // Check if a specific option value is available
  const isOptionAvailable = (optionName: string, value: string): boolean => {
    if (!product.variants) return false;

    // Find variants that have this option value
    const matchingVariants = product.variants.filter((variant) =>
      variant.options.some((opt) => opt.name === optionName && opt.value === value)
    );

    // Check if any matching variant is available with current other selections
    return matchingVariants.some((variant) => {
      const otherOptionsMatch = variant.options.every((opt) => {
        if (opt.name === optionName) return true;
        return selectedOptions[opt.name] === opt.value || !selectedOptions[opt.name];
      });
      return variant.available && otherOptionsMatch;
    });
  };

  // Don't render if no options
  if (!product.options || product.options.length === 0) {
    return null;
  }

  return (
    <div className={cn("space-y-4", className)}>
      {product.options.map((option) => (
        <div key={option.name}>
          <label className="block text-sm font-medium text-[var(--neutral-300)] mb-2">
            {option.name}
            {selectedOptions[option.name] && (
              <span className="text-[var(--neutral-500)] font-normal ms-1">
                — {selectedOptions[option.name]}
              </span>
            )}
          </label>
          <div className="flex flex-wrap gap-2">
            {option.values.map((value) => {
              const isSelected = selectedOptions[option.name] === value;
              const isAvailable = isOptionAvailable(option.name, value);

              return (
                <button
                  key={value}
                  type="button"
                  onClick={() => handleOptionChange(option.name, value)}
                  disabled={!isAvailable}
                  className={cn(
                    "px-4 py-2 rounded-lg text-sm font-medium",
                    "border transition-all duration-200",
                    isSelected
                      ? "border-[var(--brand-600)] bg-[var(--brand-50)] text-[var(--brand-700)]"
                      : isAvailable
                      ? "border-[var(--neutral-200)] hover:border-[var(--neutral-300)] text-[var(--neutral-300)]"
                      : "border-[var(--neutral-100)] text-[var(--neutral-500)] cursor-not-allowed line-through"
                  )}
                >
                  {value}
                </button>
              );
            })}
          </div>
        </div>
      ))}

      {/* Show variant availability message */}
      {selectedVariant && !selectedVariant.available && (
        <p className="text-sm text-amber-600 font-medium">
          This combination is currently out of stock
        </p>
      )}
    </div>
  );
}
