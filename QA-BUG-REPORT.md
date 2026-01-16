# SpeedCubeHub QA Bug Report

**Date:** 2026-01-12
**Tested URL:** http://localhost:3000/en
**Viewports:** Desktop (default browser size)

---

## CRITICAL ISSUES (Blocks Revenue/Core Functionality)

### Issue #1: Add to   / Buy Now Buttons Disabled on Product Pages
- **Severity:** CRITICAL
- **Page:** `/en/product/gan-356-i3-bluetooth` (and likely all product pages)
- **Problem:** Product shows "In Stock" but "Add to Cart" and "Buy Now" buttons are disabled
- **Impact:** Users CANNOT purchase products - complete conversion blocker
- **Element UIDs:** `uid=1_64` (Add to Cart), `uid=1_65` (Buy Now)
- **Expected:** Buttons should be enabled when product is in stock
- **Fix:** Check the disabled logic in ProductPage component - likely a state initialization issue or missing cart context 
//HEY ITS ME SO I CHECKED MY SHOPIFY WHEN I WENT TO SHOPIFY https://speed-cube-hub.myshopify.com/products/gan-356-i3-bluetooth IT GAVE ME Page not found
BUT http://localhost:3000/en/product/gan-356-i-3-smart-cube-with-gyroscope-3-0-7-magnet-levels-smart-core-3-0-cubestation-app AND 
https://speed-cube-hub.myshopify.com/products/gan-356-i-3-smart-cube-with-gyroscope-3-0-7-magnet-levels-smart-core-3-0-cubestation-app WORKED SO IS products/gan-356-i3-bluetoot HARDCODED 

### Issue #2: Contact Page Has Placeholder Phone Numbers
- **Severity:** CRITICAL
- **Page:** `/en/contact`
- **Problem:** Phone numbers display as `+971 50 XXX XXXX` (placeholder text)
- **Impact:** Customers CANNOT contact support via phone/WhatsApp
- **Elements:**
  - WhatsApp link: `https://wa.me/+97150XXXXXXX` (invalid)
  - Phone link: `tel:+97150XXXXXXX` (invalid)
- **Fix:** Replace placeholder values with actual phone number in contact page data
//WELL USE 971 56 910 0882
### Issue #3: Multiple "Add to Cart" Buttons Disabled Across Site
- **Severity:** CRITICAL
- **Pages:** Homepage, Deals, Best Sellers sections
- **Problem:** Some product cards have disabled "Add to Cart" buttons without clear "Out of Stock" indication
- **Count:** 3+ buttons on homepage, 2+ on deals page
- **Impact:** Lost sales, confused users
- **Fix:** Either enable buttons or show clear "Out of Stock" badge/text
//ALSO THE SHOP NOW AND LEARN MORE DOES NOT WORK IN HOME PAGE http://localhost:3000/en
---

## HIGH PRIORITY ISSUES

### Issue #4: 22+ Broken Images on Homepage
- **Severity:** HIGH
- **Page:** `/en` (Homepage)
- **Problem:** JavaScript detection found 22 images that failed to load
- **Impact:** Poor visual experience, unprofessional appearance
- **Fix:** Verify all image URLs are valid and accessible from Shopify CDN

### Issue #5: Product Card Images - Invalid Parent Position
- **Severity:** HIGH
- **Pages:** All pages with product cards (Homepage, Shop, Deals, etc.)
- **Problem:** Next.js Image with `fill` prop requires parent with `position: relative|absolute|fixed`
- **Console Warning:** `Image has "fill" and parent element with invalid "position". Provided "static"`
- **Count:** 12+ warnings per page
- **Fix:** Add `position: relative` to product card image container in `components/products/product-card.tsx`

### Issue #6: Logo Image Aspect Ratio Warning
- **Severity:** HIGH
- **Pages:** ALL pages (global header/footer)
- **Problem:** Logo image has width OR height modified but not both
- **Console Warning:** `Image with src "/logo.png" has either width or height modified...`
- **Fix:** Add `width: "auto"` or `height: "auto"` to logo image styles, or specify both dimensions

### Issue #7: Shop Page Price Filter Bug
- **Severity:** HIGH
- **Page:** `/en/shop`
- **Problem:** Price range filter has Max value of 0
- **Impact:** Users cannot filter by price properly
- **Fix:** Initialize max price from product data or set sensible default

---

## MEDIUM PRIORITY ISSUES

### Issue #8: Account Page UX - No "Login Required" Page
- **Severity:** MEDIUM
- **Page:** `/en/account`
- **Problem:** Accessing account page while logged out redirects to homepage and shows login modal
- **Expected:** Dedicated "Please log in to access your account" page with redirect after login
- **Fix:** Create proper authentication redirect flow

### Issue #9: scroll-behavior Warning
- **Severity:** MEDIUM
- **Pages:** All pages
- **Problem:** `scroll-behavior: smooth` detected without `data-scroll-behavior` attribute
- **Console Warning:** `Detected scroll-behavior: smooth on <html>...`
- **Fix:** Add `data-scroll-behavior="smooth"` to `<html>` element in layout

### Issue #10: Missing Clear Stock Status on Disabled Products
- **Severity:** MEDIUM
- **Pages:** Homepage, Deals, Shop
- **Problem:** Products with disabled "Add to Cart" don't clearly show WHY (no "Out of Stock" badge)
- **Fix:** Add conditional "Out of Stock" badge when product unavailable

---

## LOW PRIORITY ISSUES

### Issue #11: Page Title Not Unique
- **Severity:** LOW
- **Page:** `/en/contact`
- **Problem:** Title is generic "SpeedCubeHub | UAE's Premier Cube Store" instead of "Contact Us | SpeedCubeHub"
- **Fix:** Set proper page-specific titles in metadata

### Issue #12: Instagram Feed Uses Placeholder Images
- **Severity:** LOW
- **Page:** Homepage
- **Problem:** Instagram section uses Unsplash stock photos instead of actual Instagram feed
- **Note:** May be intentional for development, but should be real content in production

---

## SUMMARY BY SEVERITY

| Severity | Count | Revenue Impact |
|----------|-------|----------------|
| CRITICAL | 3 | Direct revenue loss |
| HIGH | 4 | Poor UX, potential bounce |
| MEDIUM | 3 | Degraded experience |
| LOW | 2 | Polish issues |

---

## RECOMMENDED FIX ORDER

1. **IMMEDIATE:** Fix Add to Cart button disabled state (Issue #1)
2. **IMMEDIATE:** Replace contact placeholder phone numbers (Issue #2)
3. **TODAY:** Fix product card image positioning (Issue #5)
4. **TODAY:** Fix logo aspect ratio warning (Issue #6)
5. **THIS WEEK:** Address broken images (Issue #4)
6. **THIS WEEK:** Fix price filter (Issue #7)
7. **LATER:** UX improvements (Issues #8-12)

---

## CONSOLE WARNINGS SUMMARY

```
[warn] Image with src "/logo.png" has either width or height modified...
[warn] Image with src "..." has "fill" and parent element with invalid "position"
[warn] Detected scroll-behavior: smooth on <html>...
```

---

## FILES TO INVESTIGATE

1. `components/products/product-card.tsx` - Image container positioning, Add to Cart logic
2. `app/[locale]/product/[slug]/page.tsx` - Buy Now / Add to Cart button state
3. `app/[locale]/contact/page.tsx` - Placeholder phone numbers
4. `components/layout/header.tsx` - Logo image styling
5. `app/[locale]/shop/page.tsx` - Price filter initialization
6. `app/layout.tsx` - scroll-behavior attribute

---

**Report Generated:** 2026-01-12 via Claude Code QA Testing
