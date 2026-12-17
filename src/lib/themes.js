export const THEMES = [
  {
    id: "crimson-mint",
    label: "Crimson & Mint",
    description: "White & red, light green borders",
    scheme: "light",
    swatches: ["#ffffff", "#dc2626", "#4ade80"],
  },
  {
    id: "royal-violet",
    label: "Royal & Gold",
    description: "White & royal blue, gold borders",
    scheme: "light",
    swatches: ["#ffffff", "#1d4ed8", "#d4a017"],
  },
  {
    id: "dark-ember",
    label: "Dark Ember",
    description: "Dark, orange & yellow",
    scheme: "dark",
    swatches: ["#0c0a09", "#f97316", "#facc15"],
  },
  {
    id: "solar-gold",
    label: "Solar Gold",
    description: "Warm yellow, gold & red",
    scheme: "light",
    swatches: ["#fef3c7", "#eab308", "#dc2626"],
  },
];

export const THEME_MAP = Object.fromEntries(THEMES.map((t) => [t.id, t]));

export const DEFAULT_THEME = "royal-violet";
