"use client"

import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { ScanLine, BarChart3, ShoppingCart, ArrowRight, Leaf, Sprout, Wheat } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { demoCards } from "@/lib/soil-data"
import { useSoilData } from "@/lib/soil-store"

const steps = [
  { icon: ScanLine, title: "Upload Card", description: "Take a photo or upload your Soil Health Card" },
  { icon: BarChart3, title: "Get Analysis", description: "See nutrient levels, deficiencies & pH status" },
  { icon: ShoppingCart, title: "Shop Smart", description: "Get a personalized fertilizer shopping list" },
]

const cropIcons: Record<string, React.ElementType> = {
  wheat: Wheat,
  rice: Sprout,
  cotton: Leaf,
  sugarcane: Sprout,
  maize: Wheat,
}

export function LandingHero() {
  const router = useRouter()
  const { setSoilData } = useSoilData()

  const handleDemoCard = (card: (typeof demoCards)[0]) => {
    setSoilData(card.data)
    router.push("/dashboard")
  }

  return (
    <div className="pb-24 md:pb-8">
      {/* Hero */}
      <section className="relative overflow-hidden bg-card">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(var(--primary)/0.08),transparent_70%)]" />
        <div className="relative mx-auto max-w-5xl px-4 pb-16 pt-16 md:pt-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10">
              <Leaf className="h-6 w-6 text-primary" />
            </div>
            <h1 className="font-heading text-3xl font-extrabold tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance">
              Scan Your Soil Health Card.
              <br />
              <span className="text-primary">Get Fertilizer Recommendations.</span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground md:text-lg leading-relaxed">
              Upload your government-issued Soil Health Card and get instant, personalized fertilizer recommendations with a ready-to-shop list.
            </p>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Button
                size="lg"
                onClick={() => router.push("/scanner")}
                className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90 text-base px-8 h-12"
              >
                Upload Card Now
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => {
                  const el = document.getElementById("demo-cards")
                  el?.scrollIntoView({ behavior: "smooth" })
                }}
                className="text-base h-12 px-8 border-border text-foreground"
              >
                Try a Demo
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Steps */}
      <section className="mx-auto max-w-5xl px-4 py-16">
        <h2 className="text-center font-heading text-2xl font-bold text-foreground md:text-3xl">
          How It Works
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 * i }}
            >
              <Card className="relative h-full border-border bg-card">
                <CardContent className="flex flex-col items-center p-6 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                    <step.icon className="h-7 w-7 text-primary" />
                  </div>
                  <span className="mt-1 text-xs font-semibold text-muted-foreground">
                    Step {i + 1}
                  </span>
                  <h3 className="mt-2 font-heading text-lg font-bold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Demo Cards */}
      <section id="demo-cards" className="mx-auto max-w-5xl px-4 pb-16">
        <h2 className="text-center font-heading text-2xl font-bold text-foreground md:text-3xl">
          Try a Sample Card
        </h2>
        <p className="mx-auto mt-2 max-w-md text-center text-sm text-muted-foreground">
          Explore real-world soil data samples to see how MittiScan works.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {demoCards.map((card, i) => {
            const CropIcon = cropIcons[card.crop] || Leaf
            return (
              <motion.div
                key={card.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 * i }}
              >
                <Card
                  className="cursor-pointer border-border bg-card transition-all hover:shadow-md hover:border-primary/30"
                  onClick={() => handleDemoCard(card)}
                >
                  <CardContent className="flex items-center gap-4 p-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                      <CropIcon className="h-5 w-5 text-primary" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold text-foreground truncate">{card.name}</h3>
                      <p className="text-xs text-muted-foreground">{card.description}</p>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">N:{card.data.N}</span>
                        <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">P:{card.data.P}</span>
                        <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">K:{card.data.K}</span>
                        <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">pH:{card.data.pH}</span>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground" />
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
