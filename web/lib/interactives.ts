export const INTERACTIVES = ["two-point-box", "cylinder", "mug-handle", "floor-scale", "shading-series"] as const;
export type InteractiveId = (typeof INTERACTIVES)[number];
