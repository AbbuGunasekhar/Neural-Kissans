"use client"

import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Minus, Plus, Trash2, ShoppingCart as CartIcon, ArrowLeft, Package, Tractor } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { useCart, useFarmSize } from "@/lib/soil-store"

function EmptyCart() {
  const router = useRouter()
  return (
    <div className="mx-auto max-w-md px-4 pb-28 pt-16 text-center md:pb-12">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-muted">
        <CartIcon className="h-8 w-8 text-muted-foreground" />
      </div>
      <h2 className="mt-4 font-heading text-xl font-bold text-foreground">Your Cart is Empty</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Analyze your soil and add recommended fertilizers to get started.
      </p>
      <Button
        onClick={() => router.push("/dashboard")}
        className="mt-6 gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Results
      </Button>
    </div>
  )
}

export function CartView() {
  const router = useRouter()
  const { items, removeItem, updateQuantity, clearCart, total } = useCart()
  const { farmSize, setFarmSize } = useFarmSize()

  if (items.length === 0) return <EmptyCart />

  const totalBags = items.reduce((s, i) => s + i.quantity, 0)

  return (
    <div className="mx-auto max-w-3xl px-4 pb-28 pt-6 md:pb-12">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-heading text-2xl font-bold text-foreground md:text-3xl">
              Shopping Cart
            </h1>
            <p className="mt-0.5 text-sm text-muted-foreground">
              {items.length} product{items.length !== 1 ? "s" : ""} - {totalBags} bag{totalBags !== 1 ? "s" : ""}
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => router.push("/dashboard")}
            className="gap-1.5 border-border text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Results
          </Button>
        </div>
      </motion.div>

      {/* Farm size slider */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <Card className="mt-6 border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <Tractor className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-foreground">Farm Size</p>
                  <Badge variant="outline" className="border-primary/20 bg-primary/10 text-primary font-bold">
                    {farmSize} acre{farmSize !== 1 ? "s" : ""}
                  </Badge>
                </div>
                <Slider
                  value={[farmSize]}
                  onValueChange={([v]) => setFarmSize(v)}
                  min={0.5}
                  max={10}
                  step={0.5}
                  className="mt-2"
                />
                <div className="mt-1 flex justify-between text-[10px] text-muted-foreground">
                  <span>0.5 acre</span>
                  <span>10 acres</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Cart items */}
      <div className="mt-4 space-y-3">
        <AnimatePresence>
          {items.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10, height: 0 }}
              transition={{ delay: 0.05 * i }}
            >
              <Card className="border-border">
                <CardContent className="p-4">
                  <div className="flex gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-muted">
                      <Package className="h-6 w-6 text-muted-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="text-sm font-semibold text-foreground leading-tight">
                            {item.name}
                          </h3>
                          <p className="text-xs text-muted-foreground">
                            {item.bagSizeKg}kg bags - {"₹"}{item.pricePerBag.toLocaleString("en-IN")} each
                          </p>
                        </div>
                        <button
                          onClick={() => {
                            removeItem(item.id)
                            toast.info(`${item.name} removed`)
                          }}
                          className="rounded p-1 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                          aria-label={`Remove ${item.name}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-card text-foreground transition-colors hover:bg-muted"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-10 text-center text-sm font-bold text-foreground">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-card text-foreground transition-colors hover:bg-muted"
                            aria-label="Increase quantity"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <span className="text-lg font-bold font-heading text-foreground">
                          {"₹"}{(item.pricePerBag * item.quantity).toLocaleString("en-IN")}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Summary */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card className="mt-6 border-border">
          <CardHeader className="pb-3">
            <CardTitle className="font-heading text-base">Order Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {items.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span className="text-muted-foreground truncate mr-4">
                  {item.name} x {item.quantity}
                </span>
                <span className="shrink-0 text-foreground font-medium">
                  {"₹"}{(item.pricePerBag * item.quantity).toLocaleString("en-IN")}
                </span>
              </div>
            ))}
            <Separator className="my-3" />
            <div className="flex justify-between">
              <span className="text-sm font-semibold text-foreground">Total</span>
              <span className="text-xl font-bold font-heading text-primary">
                {"₹"}{total.toLocaleString("en-IN")}
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              For {farmSize} acre{farmSize !== 1 ? "s" : ""} of farmland
            </p>
          </CardContent>
        </Card>

        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <Button
            size="lg"
            className="flex-1 gap-2 bg-primary text-primary-foreground hover:bg-primary/90 h-12 text-base"
            onClick={() => toast.success("Order placed! Check with your local dealer for availability.")}
          >
            <CartIcon className="h-4 w-4" />
            Place Order
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={() => {
              clearCart()
              toast.info("Cart cleared")
            }}
            className="h-12 border-border text-foreground"
          >
            Clear Cart
          </Button>
        </div>
      </motion.div>
    </div>
  )
}
