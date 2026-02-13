// Crop standards for nutrient levels (kg/ha)
export const cropStandards: Record<string, CropStandard> = {
  wheat: { name: "Wheat", N: 150, P: 25, K: 120, OC: 0.75, pH: { min: 6.0, max: 8.0 } },
  rice: { name: "Rice", N: 120, P: 20, K: 140, OC: 0.5, pH: { min: 5.5, max: 7.0 } },
  cotton: { name: "Cotton", N: 100, P: 22, K: 110, OC: 0.6, pH: { min: 6.0, max: 8.0 } },
  sugarcane: { name: "Sugarcane", N: 175, P: 30, K: 150, OC: 0.8, pH: { min: 6.5, max: 7.5 } },
  maize: { name: "Maize", N: 135, P: 28, K: 100, OC: 0.65, pH: { min: 5.5, max: 7.5 } },
}

export type CropStandard = {
  name: string
  N: number
  P: number
  K: number
  OC: number
  pH: { min: number; max: number }
}

export type SoilData = {
  N: number
  P: number
  K: number
  OC: number
  pH: number
  crop: string
}

export type NutrientAnalysis = {
  name: string
  key: string
  current: number
  ideal: number
  unit: string
  deficiencyPercent: number
  severity: "good" | "low" | "critical"
}

export type FertilizerProduct = {
  id: string
  name: string
  description: string
  nutrientKey: string
  pricePerKg: number
  bagSizeKg: number
  pricePerBag: number
  nutrientContent: number
}

export type CartItem = FertilizerProduct & {
  quantity: number
  farmSize: number
}

// Fertilizer product catalog
export const fertilizerCatalog: Record<string, FertilizerProduct[]> = {
  "N-low": [
    { id: "urea-1", name: "Neem Coated Urea (46-0-0)", description: "High nitrogen content, slow release", nutrientKey: "N", pricePerKg: 6, bagSizeKg: 50, pricePerBag: 300, nutrientContent: 46 },
    { id: "amm-sulph-1", name: "Ammonium Sulphate (21-0-0)", description: "Good for sulphur-deficient soils", nutrientKey: "N", pricePerKg: 10, bagSizeKg: 50, pricePerBag: 500, nutrientContent: 21 },
  ],
  "N-critical": [
    { id: "urea-2", name: "Neem Coated Urea (46-0-0)", description: "High nitrogen content, slow release", nutrientKey: "N", pricePerKg: 6, bagSizeKg: 50, pricePerBag: 300, nutrientContent: 46 },
    { id: "can-1", name: "Calcium Ammonium Nitrate (25-0-0)", description: "Quick acting nitrogen source", nutrientKey: "N", pricePerKg: 14, bagSizeKg: 50, pricePerBag: 700, nutrientContent: 25 },
  ],
  "P-low": [
    { id: "ssp-1", name: "Single Super Phosphate (0-16-0)", description: "Also provides calcium & sulphur", nutrientKey: "P", pricePerKg: 8, bagSizeKg: 50, pricePerBag: 400, nutrientContent: 16 },
  ],
  "P-critical": [
    { id: "dap-1", name: "Di-Ammonium Phosphate (18-46-0)", description: "High phosphorus with some nitrogen", nutrientKey: "P", pricePerKg: 27, bagSizeKg: 50, pricePerBag: 1350, nutrientContent: 46 },
    { id: "ssp-2", name: "Single Super Phosphate (0-16-0)", description: "Also provides calcium & sulphur", nutrientKey: "P", pricePerKg: 8, bagSizeKg: 50, pricePerBag: 400, nutrientContent: 16 },
  ],
  "K-low": [
    { id: "mop-1", name: "Muriate of Potash (0-0-60)", description: "Most common potassium fertilizer", nutrientKey: "K", pricePerKg: 17, bagSizeKg: 50, pricePerBag: 850, nutrientContent: 60 },
  ],
  "K-critical": [
    { id: "mop-2", name: "Muriate of Potash (0-0-60)", description: "Most common potassium fertilizer", nutrientKey: "K", pricePerKg: 17, bagSizeKg: 50, pricePerBag: 850, nutrientContent: 60 },
    { id: "sop-1", name: "Sulphate of Potash (0-0-50)", description: "For chloride-sensitive crops", nutrientKey: "K", pricePerKg: 30, bagSizeKg: 25, pricePerBag: 750, nutrientContent: 50 },
  ],
  "pH-acidic": [
    { id: "lime-1", name: "Agricultural Lime (CaCO3)", description: "Raises soil pH for acidic soils", nutrientKey: "pH", pricePerKg: 4, bagSizeKg: 50, pricePerBag: 200, nutrientContent: 0 },
  ],
  "pH-alkaline": [
    { id: "gypsum-1", name: "Gypsum (CaSO4)", description: "Lowers pH and improves soil structure", nutrientKey: "pH", pricePerKg: 5, bagSizeKg: 50, pricePerBag: 250, nutrientContent: 0 },
  ],
}

// Demo soil cards
export const demoCards: { name: string; description: string; crop: string; data: SoilData }[] = [
  { name: "Wheat Field - N Deficient", description: "Low nitrogen, needs urea", crop: "wheat", data: { N: 140, P: 12, K: 180, OC: 0.45, pH: 5.5, crop: "wheat" } },
  { name: "Rice Paddy - Balanced", description: "P & K balanced soil", crop: "rice", data: { N: 115, P: 19, K: 135, OC: 0.52, pH: 6.2, crop: "rice" } },
  { name: "Cotton Field - Acidic", description: "Acidic soil needing lime", crop: "cotton", data: { N: 95, P: 20, K: 105, OC: 0.58, pH: 4.8, crop: "cotton" } },
  { name: "Sugarcane - All Low", description: "All nutrients deficient", crop: "sugarcane", data: { N: 80, P: 10, K: 60, OC: 0.3, pH: 6.8, crop: "sugarcane" } },
  { name: "Maize - Healthy Soil", description: "All green, well-managed", crop: "maize", data: { N: 140, P: 30, K: 105, OC: 0.7, pH: 6.5, crop: "maize" } },
]

// Analysis functions
export function analyzeSoil(soil: SoilData): NutrientAnalysis[] {
  const standards = cropStandards[soil.crop]
  if (!standards) return []

  const nutrients: { key: string; name: string; unit: string }[] = [
    { key: "N", name: "Nitrogen", unit: "kg/ha" },
    { key: "P", name: "Phosphorus", unit: "kg/ha" },
    { key: "K", name: "Potassium", unit: "kg/ha" },
  ]

  return nutrients.map((n) => {
    const current = soil[n.key as keyof SoilData] as number
    const ideal = standards[n.key as keyof CropStandard] as number
    const deficiencyPercent = Math.max(0, ((ideal - current) / ideal) * 100)
    let severity: "good" | "low" | "critical" = "good"
    if (deficiencyPercent > 30) severity = "critical"
    else if (deficiencyPercent > 10) severity = "low"

    return { name: n.name, key: n.key, current, ideal, unit: n.unit, deficiencyPercent, severity }
  })
}

export function analyzePH(soil: SoilData): { status: "acidic" | "alkaline" | "good"; message: string } {
  const standards = cropStandards[soil.crop]
  if (!standards) return { status: "good", message: "Unknown crop" }
  if (soil.pH < standards.pH.min) return { status: "acidic", message: `pH ${soil.pH} is below ideal range (${standards.pH.min}-${standards.pH.max})` }
  if (soil.pH > standards.pH.max) return { status: "alkaline", message: `pH ${soil.pH} is above ideal range (${standards.pH.min}-${standards.pH.max})` }
  return { status: "good", message: `pH ${soil.pH} is within ideal range (${standards.pH.min}-${standards.pH.max})` }
}

export function getRecommendations(soil: SoilData): FertilizerProduct[] {
  const analysis = analyzeSoil(soil)
  const phAnalysis = analyzePH(soil)
  const recommendations: FertilizerProduct[] = []

  analysis.forEach((a) => {
    if (a.severity !== "good") {
      const key = `${a.key}-${a.severity}`
      const products = fertilizerCatalog[key]
      if (products) recommendations.push(...products)
    }
  })

  if (phAnalysis.status !== "good") {
    const key = `pH-${phAnalysis.status}`
    const products = fertilizerCatalog[key]
    if (products) recommendations.push(...products)
  }

  return recommendations
}

export function calculateBagsNeeded(product: FertilizerProduct, deficiencyKg: number, farmSizeAcres: number): number {
  const totalNeeded = deficiencyKg * farmSizeAcres
  const kgFromBag = (product.nutrientContent / 100) * product.bagSizeKg
  if (kgFromBag <= 0) return Math.ceil(farmSizeAcres) // for lime/gypsum, 1 bag per acre
  return Math.max(1, Math.ceil(totalNeeded / kgFromBag))
}
