// Bu dosya scaffolder tarafından üretilir — elle düzenleme.
export const designTokens = {
  "colors": {
    "primary": "#C9485B",
    "secondary": "#2B2222",
    "accent": "#E8A9A0",
    "background": "#FBF1EE",
    "foreground": "#2B2222",
    "muted": "#8A7A77",
    "border": "#EBD9D4"
  },
  "typography": {
    "headingFont": "Playfair Display",
    "bodyFont": "Nunito Sans",
    "headingWeight": 500,
    "bodyWeight": 400,
    "scale": "spacious"
  },
  "layout": {
    "style": "editorial",
    "radius": "sm",
    "density": "airy",
    "containerWidth": "normal"
  },
  "mood": [
    "feminine",
    "refined",
    "warm",
    "sophisticated",
    "calm"
  ]
} as const;

export type DesignTokensShape = typeof designTokens;
