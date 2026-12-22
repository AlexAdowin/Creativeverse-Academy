export const INTERACTIVES = ["two-point-box", "shading-series"] as const;
export type InteractiveId = (typeof INTERACTIVES)[number];
