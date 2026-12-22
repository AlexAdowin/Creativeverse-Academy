export const INTERACTIVES = ["two-point-box", "cylinder", "mug-handle", "floor-scale", "value-scale", "sphere-light", "tone-planes", "edge-choice", "value-plan", "shading-series"] as const;
export type InteractiveId = (typeof INTERACTIVES)[number];
