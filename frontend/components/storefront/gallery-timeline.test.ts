import { mount } from "@/components/storefront/test/mini-dom";
import { act, createElement } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

/** Raghava's own gallery page. The theme is not synced with the template, so its test lives here too. */
vi.mock("next/image", () => ({
  default: ({ src, alt }: { src: string; alt: string }) => createElement("img", { src, alt }),
}));
vi.mock("@/lib/gallery-timeline", async (original) => ({
  ...(await original<typeof import("@/lib/gallery-timeline")>()),
  // The stand-in document has no widths: one row with every photo.
  buildJustifiedRows: (images: unknown[]) => [images.map((image) => ({ image, width: 200, height: 150 }))],
}));

import { GalleryTimeline } from "@/components/storefront/GalleryTimeline";
import type { GalleryImage } from "@/lib/gallery-api";

const items = [1, 2, 3].map((n) => ({
  id: `g${n}`,
  imageUrl: `/photo-${n}.jpg`,
  altText: null,
  caption: `Photo ${n}`,
  timelineDate: "2026-10-01T00:00:00.000Z",
})) as unknown as GalleryImage[];

let pressKey: (key: string, shiftKey?: boolean) => Promise<ReturnType<typeof vi.fn>>;

beforeEach(() => {
  const listeners = new Set<(event: unknown) => void>();
  vi.spyOn(window, "addEventListener").mockImplementation(((type: string, run: (event: unknown) => void) => {
    if (type === "keydown") listeners.add(run);
  }) as typeof window.addEventListener);
  vi.spyOn(window, "removeEventListener").mockImplementation(((_: string, run: (event: unknown) => void) => {
    listeners.delete(run);
  }) as typeof window.removeEventListener);
  pressKey = async (key, shiftKey = false) => {
    const preventDefault = vi.fn();
    await act(async () => listeners.forEach((run) => run({ key, shiftKey, preventDefault })));
    return preventDefault;
  };
  class Observer {
    observe() {}
    disconnect() {}
  }
  vi.stubGlobal("ResizeObserver", Observer);
  vi.stubGlobal("IntersectionObserver", Observer);
});
afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("an open gallery photo", () => {
  const open = async () => {
    const page = await mount(GalleryTimeline, { items, storeName: "Shop" });
    await page.click("Photo 1");
    return page;
  };
  /** The label of the button that has the focus. */
  const focused = () => (document.activeElement as unknown as { props: Record<string, unknown> }).props["aria-label"];

  it("keeps the focus on Next while going through the photos", async () => {
    const page = await open();
    expect(focused()).toBe("Close photo");
    page.button("Next photo").focus();
    await page.click("Next photo");
    expect(page.text()).toContain("2 / 3");
    expect(focused()).toBe("Next photo");
    await pressKey("ArrowRight");
    expect(page.text()).toContain("3 / 3");
    expect(focused()).toBe("Next photo");
  });

  it("keeps Tab inside the photo", async () => {
    const page = await open();
    page.button("Next photo").focus();
    expect(await pressKey("Tab")).toHaveBeenCalled();
    expect(focused()).toBe("Close photo");
    expect(await pressKey("Tab", true)).toHaveBeenCalled();
    expect(focused()).toBe("Next photo");
    // In between, the browser moves the focus itself.
    page.button("Previous photo").focus();
    expect(await pressKey("Tab")).not.toHaveBeenCalled();
  });
});
