"use client"

import { useMemo } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { AlertTriangle, CheckCircle2, Droplets, ArrowRight, ScanLine, ShoppingCart } from "lucide-react"
import { toast } from "sonner"
import { Bar, BarChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Cell } from "recharts"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { NutrientGauge } from "@/components/nutrient-gauge"
import { ProductCard } from "@/components/product-card"
import {
  analyzeSoil,
  analyzePH,
  getRecommendations,
  calculateBagsNeeded,
  cropStandards,
  type SoilData,
  type CartItem,
} from "@/lib/soil-data"
import { useSoilData, useCart, useFarmSize } from "@/lib/soil-store"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

function EmptyState() {
  const router = useRouter()
  return (
    <div className="mx-auto max-w-md px-4 pb-28 pt-16 text-center md:pb-12">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-muted">
        <ScanLine className="h-8 w-8 text-muted-foreground" />
      </div>
      <h2 className="mt-4 font-heading text-xl font-bold text-foreground">No Soil Data Yet</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Upload a Soil Health Card or enter values manually to see your analysis.
      </p>
      <Button
        onClick={() => router.push("/scanner")}
        className="mt-6 gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
      >
        <ScanLine className="h-4 w-4" />
        Scan a Card
      </Button>
    </div>
  )
}

const barColors: Record<string, string> = {
  good: "hsl(160, 84%, 39%)",
  low: "hsl(35, 92%, 50%)",
  critical: "hsl(0, 84%, 60%)",
}

export function DashboardView() {
  const { soilData } = useSoilData()
  const { addItem } = useCart()
  const { farmSize } = useFarmSize()
  const router = useRouter()

  const analysis = useMemo(() => (soilData ? analyzeSoil(soilData) : []), [soilData])
  const phAnalysis = useMemo(() => (soilData ? analyzePH(soilData) : null), [soilData])
  const recommendations = useMemo(() => (soilData ? getRecommendations(soilData) : []), [soilData])

  const chartData = useMemo(
    () =>
      analysis.map((a) => ({
        name: a.key,
        Current: a.current,
        Ideal: a.ideal,
        severity: a.severity,
      })),
    [analysis]
  )

  const chartConfig = {
    Current: { label: "Current", color: "hsl(var(--chart-1))" },
    Ideal: { label: "Ideal", color: "hsl(var(--muted-foreground))" },
  }

  if (!soilData) return <EmptyState />

  const cropName = cropStandards[soilData.crop]?.name || soilData.crop

  const handleAddToCart = (product: (typeof recommendations)[0], deficiency: number) => {
    const bags = calculateBagsNeeded(product, deficiency, farmSize)
    const item: CartItem = { ...product, quantity: bags, farmSize }
    addItem(item)
    toast.success(`${product.name} added to cart`)
  }

  return (
    <div className="mx-auto max-w-5xl px-4 pb-28 pt-6 md:pb-12">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-heading text-2xl font-bold text-foreground md:text-3xl">
              Soil Analysis
            </h1>
            <p className="mt-0.5 text-sm text-muted-foreground">
              Results for <span className="font-medium text-foreground">{cropName}</span> crop
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => router.push("/scanner")}
            className="gap-1.5 border-border text-foreground"
          >
            <ScanLine className="h-4 w-4" />
            New Scan
          </Button>
        </div>
      </motion.div>

      <div className="mt-6 grid gap-6 lg:grid-cols-5">
        {/* Left panel: Health Status */}
        <div className="space-y-6 lg:col-span-3">
          {/* Gauges */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Card className="border-border">
              <CardHeader className="pb-2">
                <CardTitle className="font-heading text-base">Nutrient Levels</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap items-center justify-center gap-6 py-2 sm:justify-around">
                  {analysis.map((a) => (
                    <NutrientGauge key={a.key} analysis={a} />
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Bar Chart */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card className="border-border">
              <CardHeader className="pb-2">
                <CardTitle className="font-heading text-base">Current vs Ideal</CardTitle>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig} className="h-56 w-full">
                  <BarChart data={chartData} barGap={4}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                    <XAxis dataKey="name" tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="Current" radius={[4, 4, 0, 0]} maxBarSize={32}>
                      {chartData.map((entry, i) => (
                        <Cell key={i} fill={barColors[entry.severity]} />
                      ))}
                    </Bar>
                    <Bar dataKey="Ideal" fill="hsl(var(--muted-foreground) / 0.3)" radius={[4, 4, 0, 0]} maxBarSize={32} />
                  </BarChart>
                </ChartContainer>
              </CardContent>
            </Card>
          </motion.div>

          {/* pH & Deficiency */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Card className="border-border">
              <CardHeader className="pb-2">
                <CardTitle className="font-heading text-base">Deficiency Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {/* pH */}
                {phAnalysis && (
                  <div className="flex items-center gap-3 rounded-lg bg-muted/50 p-3">
                    <Droplets className="h-5 w-5 text-chart-4" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">Soil pH: {soilData.pH}</p>
                      <p className="text-xs text-muted-foreground">{phAnalysis.message}</p>
                    </div>
                    <Badge
                      variant="outline"
                      className={
                        phAnalysis.status === "good"
                          ? "border-primary/20 bg-primary/10 text-primary"
                          : "border-destructive/20 bg-destructive/10 text-destructive"
                      }
                    >
                      {phAnalysis.status === "good" ? "Normal" : phAnalysis.status === "acidic" ? "Acidic" : "Alkaline"}
                    </Badge>
                  </div>
                )}
                {/* Nutrient deficiencies */}
                {analysis.map((a) => (
                  <div key={a.key} className="flex items-center gap-3 rounded-lg bg-muted/50 p-3">
                    {a.severity === "good" ? (
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                    ) : (
                      <AlertTriangle className={`h-5 w-5 ${a.severity === "critical" ? "text-destructive" : "text-warning"}`} />
                    )}
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">{a.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {a.severity === "good"
                          ? "Adequate levels for your crop"
                          : `Deficient by ${Math.round(a.deficiencyPercent)}% (need ${a.ideal - a.current} more ${a.unit})`}
                      </p>
                    </div>
                    <Badge
                      variant="outline"
                      className={
                        a.severity === "good"
                          ? "border-primary/20 bg-primary/10 text-primary"
                          : a.severity === "low"
                          ? "border-warning/20 bg-warning/10 text-warning"
                          : "border-destructive/20 bg-destructive/10 text-destructive"
                      }
                    >
                      {a.severity === "good" ? "OK" : a.severity === "low" ? "Low" : "Critical"}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Right panel: Recommendations */}
        <div className="space-y-4 lg:col-span-2">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <h2 className="font-heading text-lg font-bold text-foreground">
              Recommended Fertilizers
            </h2>
            <p className="text-xs text-muted-foreground">
              Based on your soil deficiencies for {farmSize} acre(s)
            </p>
          </motion.div>

          {recommendations.length === 0 ? (
            <Card className="border-border">
              <CardContent className="flex flex-col items-center gap-2 p-6 text-center">
                <CheckCircle2 className="h-10 w-10 text-primary" />
                <p className="text-sm font-semibold text-foreground">Your soil looks great!</p>
                <p className="text-xs text-muted-foreground">
                  No additional fertilizers recommended.
                </p>
              </CardContent>
            </Card>
          ) : (
            <>
              <div className="space-y-3">
                {recommendations.map((product, i) => {
                  const nutrientAnalysis = analysis.find((a) => a.key === product.nutrientKey)
                  const deficiency = nutrientAnalysis ? nutrientAnalysis.ideal - nutrientAnalysis.current : 10
                  const bags = calculateBagsNeeded(product, Math.max(0, deficiency), farmSize)

                  return (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + i * 0.1 }}
                    >
                      <ProductCard
                        product={product}
                        bags={bags}
                        onAdd={() => handleAddToCart(product, Math.max(0, deficiency))}
                      />
                    </motion.div>
                  )
                })}
              </div>
              <Button
                onClick={() => router.push("/cart")}
                size="lg"
                className="w-full gap-2 bg-primary text-primary-foreground hover:bg-primary/90 h-12"
              >
                <ShoppingCart className="h-4 w-4" />
                View Cart
                <ArrowRight className="h-4 w-4" />
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
