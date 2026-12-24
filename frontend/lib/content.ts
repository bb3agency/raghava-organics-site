/**
 * content.ts — per-client COPY / CONTENT (design layer, excluded from core sync).
 *
 * `lib/constants.ts` holds brand IDENTITY (name, logo, storage prefix); THIS file
 * holds client-specific PROSE (taglines, blurbs, product-attribute defaults). Core
 * components import from here so they stay content-agnostic. (Guide §1.1.)
 */
export const STORE_TAGLINE =
  "Farm-fresh, naturally grown produce. Lab-tested. Delivered to your door.";
/** Shown instead while delivery is switched off. */
export const STORE_TAGLINE_NO_DELIVERY = "Farm-fresh, naturally grown produce. Lab-tested.";
export const STORE_TAGLINE_SHORT = "Farm-fresh, naturally grown produce";
export const HEADER_PROMO = "Shop fresh, naturally grown produce today!";
export const CART_EMPTY_BLURB =
  "Add some fresh, naturally grown products to your cart and come back here to complete your order.";

/** Product-detail attribute defaults (shown when a product has no explicit value). */
export const PRODUCT_ORIGIN_DEFAULT = "Telangana, India";
export const PRODUCT_CERTIFICATION_DEFAULT = "Naturally grown, Lab-tested";

/** SEO description of every page without its own, so it promises no delivery. */
export const HOME_META_DESCRIPTION =
  "Native-seed fruits, vegetables, and traditional spices from 120+ partner farmers across Telangana. Lab-tested for 300+ pesticide residues.";
/** Homepage description while delivery is switched on. */
export const HOME_META_DESCRIPTION_DELIVERY = `${HOME_META_DESCRIPTION} Delivered within 48 hours.`;
