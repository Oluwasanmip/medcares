// @vitest-environment jsdom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it, vi } from "vitest";

(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
vi.mock("next/image", () => ({ default: (p: { src: string; alt: string }) => <img src={p.src} alt={p.alt} /> }));
vi.mock("@/data/images", () => ({ PHOTOS: {
  "doctor-with-photo": { src: "/images/doctors/x.webp", alt: "Illustrative stock portrait", width: 800, height: 1000 },
  "doctor-no-photo": { src: null, alt: "x", width: 800, height: 1000 },
} }));

import { Portrait } from "@/components/Art";
import * as images from "@/data/images";

describe("photo slots", () => {
  const mount = (el: React.ReactElement) => { const h = document.createElement("div"); document.body.appendChild(h); act(() => createRoot(h).render(el)); return h; };
  it("renders a photo when a slot has a src", () => {
    const h = mount(<Portrait slug="with-photo" className="aspect-[4/5]" />);
    expect(h.querySelector("img")?.getAttribute("src")).toBe("/images/doctors/x.webp");
    expect(h.querySelector("svg")).toBeNull();
  });
  it("omits the portrait when no photograph is available", () => {
    const h = mount(<Portrait slug="no-photo" tone={1} />);
    expect(h.querySelector("img")).toBeNull();
    expect(h.querySelector("svg")).toBeNull();
    expect(Object.keys(images.PHOTOS)).toHaveLength(2);
  });
});

