export const APP_NAME =
  process.env.NEXT_PUBLIC_STORE_NAME ?? "Raghava Organics";

/**
 * Per-client prefix for browser storage keys (cart, wishlist, …). Lives in the
 * design layer (this file is excluded from core sync) so the core store files
 * stay client-agnostic and never overwrite another client's keys on sync.
 */
export const STORAGE_PREFIX = "raghava";

/** Canonical brand logo served from Next.js `public/` (do not store at repo root). */
export const BRAND_LOGO_SRC = "/images/raghava-organics-logo.png";

/** Picture of a shared link (WhatsApp, Facebook) on pages without a photo of their own; a file in `public/`. */
export const SHARE_PICTURE_SRC: string | null = BRAND_LOGO_SRC;

/** Without the slash at the end that the setting may have: paths are added to it. */
export const STOREFRONT_URL = (
  process.env.NEXT_PUBLIC_STOREFRONT_URL ?? "http://localhost:3101"
).replace(/\/$/, "");

/** Endpoints that require idempotency-key on mutation */
export const IDEMPOTENT_MUTATION_PREFIXES = [
  "/orders",
  "/payments/initiate",
  "/payments/verify",
] as const;
