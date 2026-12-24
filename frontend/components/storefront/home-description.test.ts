import { beforeEach, describe, expect, it, vi } from "vitest";

const { config } = vi.hoisted(() => ({ config: { deliveryEnabled: true } }));
vi.mock("@/lib/storefront-settings", async (original) => ({
  ...(await original<typeof import("@/lib/storefront-settings")>()),
  getPublicStoreConfig: async () => config,
}));

import { generateMetadata } from "@/app/(storefront)/page";
import { HOME_META_DESCRIPTION } from "@/lib/content";

describe("page description", () => {
  beforeEach(() => {
    config.deliveryEnabled = true;
  });

  it("promises no delivery where the delivery setting is not known", () => {
    // Core uses this text for every page that has no description of its own.
    expect(HOME_META_DESCRIPTION).not.toMatch(/deliver/i);
    expect(HOME_META_DESCRIPTION).toMatch(/Lab-tested for 300\+ pesticide residues\.$/);
  });

  it("mentions delivery on the home page only while delivery is on", async () => {
    expect((await generateMetadata()).description).toBe(`${HOME_META_DESCRIPTION} Delivered within 48 hours.`);
    config.deliveryEnabled = false;
    expect((await generateMetadata()).description).toBe(HOME_META_DESCRIPTION);
  });
});
