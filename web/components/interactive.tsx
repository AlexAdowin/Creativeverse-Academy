"use client";
import dynamic from "next/dynamic";
import type { Lang } from "@/lib/i18n";
import type { InteractiveId } from "@/lib/interactives";

// Each exercise is a separate file, loaded only by the pages that use it.
const components = {
  "two-point-box": dynamic(() => import("./two-point-box")),
  cylinder: dynamic(() => import("./cylinder")),
  "mug-handle": dynamic(() => import("./mug-handle")),
  "floor-scale": dynamic(() => import("./floor-scale")),
  "value-scale": dynamic(() => import("./value-scale")),
  "sphere-light": dynamic(() => import("./sphere-light")),
  "tone-planes": dynamic(() => import("./tone-planes")),
  "edge-choice": dynamic(() => import("./edge-choice")),
  "value-plan": dynamic(() => import("./value-plan")),
  "shading-series": dynamic(() => import("./shading-series")),
} satisfies Record<InteractiveId, unknown>;

export function Interactive({ id, lang }: { id: InteractiveId; lang: Lang }) {
  const Component = components[id];
  return <Component lang={lang} />;
}
