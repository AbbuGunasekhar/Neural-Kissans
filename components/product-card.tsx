"use client"

import { ShoppingCart, Package } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { FertilizerProduct } from "@/lib/soil-data"

const nutrientColors: Record<string, string> = {
  N: "bg-chart-1/10 text-chart-1 border-chart-1/20",
  P: "bg-warning/10 text-warning border-warning/20",
  K: "bg-chart-4/10 text-chart-4 border-chart-4/20",
  pH: "bg-chart-5/10 text-chart-5 border-chart-5/20",
}

export function ProductCard({
  product,
  bags,
  onAdd,
}: {
  product: FertilizerProduct
  bags: number
  onAdd: () => void
}) {
  return (
    <Card className="overflow-hidden border-border transition-shadow hover:shadow-md">
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-muted">
            <Package className="h-6 w-6 text-muted-foreground" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h4 className="text-sm font-semibold text-foreground leading-tight">{product.name}</h4>
                <p className="mt-0.5 text-xs text-muted-foreground">{product.description}</p>
              </div>
              <Badge variant="outline" className={nutrientColors[product.nutrientKey] || ""}>
                {product.nutrientKey}
              </Badge>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <div>
                <span className="text-lg font-bold font-heading text-foreground">
                  {"₹"}{(product.pricePerBag * bags).toLocaleString("en-IN")}
                </span>
                <span className="ml-1.5 text-xs text-muted-foreground">
                  {bags} x {product.bagSizeKg}kg bag
                </span>
              </div>
              <Button size="sm" onClick={onAdd} className="gap-1.5 bg-primary text-primary-foreground hover:bg-primary/90">
                <ShoppingCart className="h-3.5 w-3.5" />
                Add
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
