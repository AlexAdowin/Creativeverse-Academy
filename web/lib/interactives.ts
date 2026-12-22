export const INTERACTIVES = ["two-point-box", "cylinder", "shading-series"] as const;
export type InteractiveId = (typeof INTERACTIVES)[number];
