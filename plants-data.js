/**
 * Curated plant care profiles with optimal and tolerable ranges for:
 * - water: Soil moisture percentage (0-100%)
 * - sunlight: Effective daily light hours (0-14 hrs)
 * - humidity: Relative humidity percentage (10-100%)
 * - temperature: Ambient temperature in Celsius (°C)
 */
const PLANT_PROFILES = [
  {
    id: "tulsi",
    name: "Tulsi (Holy Basil)",
    scientific: "Ocimum tenuiflorum",
    category: "Sacred Medicinal Herb",
    wateringNote: "Keep soil lightly moist; water when the top 1 inch of soil feels dry.",
    lightNote: "Thrives in 5–8 hours of bright sunlight daily, ideally morning sun.",
    ranges: {
      water: { min: 35, optMin: 45, optMax: 65, max: 80 },
      sunlight: { min: 4, optMin: 5, optMax: 8, max: 11 },
      humidity: { min: 35, optMin: 45, optMax: 70, max: 85 },
      temperature: { min: 15, optMin: 20, optMax: 32, max: 38 }
    }
  },
  {
    id: "rose",
    name: "Rose",
    scientific: "Rosa spp.",
    category: "Flowering Shrub",
    wateringNote: "Water deeply at the base when top 2 inches dry out; avoid wetting leaves.",
    lightNote: "Needs at least 6 hours of direct sunlight for healthy blooms.",
    ranges: {
      water: { min: 35, optMin: 45, optMax: 65, max: 80 },
      sunlight: { min: 4.5, optMin: 6, optMax: 9, max: 12 },
      humidity: { min: 35, optMin: 45, optMax: 65, max: 80 },
      temperature: { min: 10, optMin: 16, optMax: 27, max: 33 }
    }
  },
  {
    id: "aloe-vera",
    name: "Aloe Vera",
    scientific: "Aloe barbadensis miller",
    category: "Medicinal Succulent",
    wateringNote: "Let soil dry out completely between waterings (every 2–3 weeks).",
    lightNote: "Loves bright, indirect to direct sunlight; too little light causes leggy growth.",
    ranges: {
      water: { min: 8, optMin: 12, optMax: 30, max: 45 },
      sunlight: { min: 4, optMin: 6, optMax: 9, max: 12 },
      humidity: { min: 15, optMin: 25, optMax: 50, max: 65 },
      temperature: { min: 12, optMin: 18, optMax: 29, max: 36 }
    }
  },
  {
    id: "money-plant",
    name: "Money Plant (Golden Pothos)",
    scientific: "Epipremnum aureum",
    category: "Indoor Trailing Vine",
    wateringNote: "Water when the top 1–2 inches of soil feel dry (typically every 7–10 days).",
    lightNote: "Prefers bright, indirect light; adapts well to medium indoor light.",
    ranges: {
      water: { min: 25, optMin: 40, optMax: 60, max: 75 },
      sunlight: { min: 2, optMin: 4, optMax: 7, max: 9 },
      humidity: { min: 30, optMin: 45, optMax: 70, max: 85 },
      temperature: { min: 15, optMin: 18, optMax: 28, max: 33 }
    }
  },
  {
    id: "snake-plant",
    name: "Snake Plant",
    scientific: "Dracaena trifasciata",
    category: "Hardy Succulent",
    wateringNote: "Allow soil to dry completely between waterings; very sensitive to overwatering.",
    lightNote: "Tolerates low light, but grows best in medium to bright indirect light.",
    ranges: {
      water: { min: 10, optMin: 15, optMax: 35, max: 50 },
      sunlight: { min: 1.5, optMin: 3, optMax: 7, max: 11 },
      humidity: { min: 20, optMin: 30, optMax: 55, max: 70 },
      temperature: { min: 13, optMin: 18, optMax: 29, max: 35 }
    }
  },
  {
    id: "monstera",
    name: "Monstera Deliciosa",
    scientific: "Monstera deliciosa",
    category: "Tropical Foliage",
    wateringNote: "Water when top 2 inches of soil feel dry (every 7–10 days).",
    lightNote: "Bright, indirect light; avoid harsh midday direct sun.",
    ranges: {
      water: { min: 30, optMin: 45, optMax: 65, max: 80 },
      sunlight: { min: 3, optMin: 5, optMax: 8, max: 10 },
      humidity: { min: 40, optMin: 55, optMax: 75, max: 90 },
      temperature: { min: 16, optMin: 20, optMax: 27, max: 32 }
    }
  },
  {
    id: "peace-lily",
    name: "Peace Lily",
    scientific: "Spathiphyllum wallisii",
    category: "Flowering Houseplant",
    wateringNote: "Keep soil lightly moist; leaves droop slightly when thirsty.",
    lightNote: "Medium to low indirect light; direct sun scorches leaves.",
    ranges: {
      water: { min: 45, optMin: 55, optMax: 75, max: 85 },
      sunlight: { min: 2, optMin: 3, optMax: 6, max: 8 },
      humidity: { min: 45, optMin: 55, optMax: 75, max: 90 },
      temperature: { min: 16, optMin: 19, optMax: 26, max: 30 }
    }
  },
  {
    id: "custom",
    name: "Custom Plant Profile",
    scientific: "User-defined targets",
    category: "Custom",
    wateringNote: "Adjust the optimal ranges below to match your specific plant species.",
    lightNote: "Set your plant's ideal daily light hours.",
    ranges: {
      water: { min: 25, optMin: 40, optMax: 65, max: 80 },
      sunlight: { min: 3, optMin: 5, optMax: 8, max: 11 },
      humidity: { min: 35, optMin: 45, optMax: 70, max: 85 },
      temperature: { min: 15, optMin: 18, optMax: 26, max: 32 }
    }
  }
];
