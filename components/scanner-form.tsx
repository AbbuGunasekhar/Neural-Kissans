"use client"

import { useState, useCallback } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Upload, Camera, FileText, Check, Loader2, Pencil, ArrowRight, X } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { cropStandards, type SoilData } from "@/lib/soil-data"
import { useSoilData } from "@/lib/soil-store"

type ScanState = "idle" | "uploading" | "processing" | "extracted" | "manual"

const nutrientFields = [
  { key: "N", label: "Nitrogen (N)", unit: "kg/ha", min: 0, max: 500 },
  { key: "P", label: "Phosphorus (P)", unit: "kg/ha", min: 0, max: 200 },
  { key: "K", label: "Potassium (K)", unit: "kg/ha", min: 0, max: 500 },
  { key: "OC", label: "Organic Carbon", unit: "%", min: 0, max: 3 },
  { key: "pH", label: "Soil pH", unit: "", min: 0, max: 14 },
]

function simulateOCR(): SoilData {
  return {
    N: Math.floor(80 + Math.random() * 100),
    P: Math.floor(8 + Math.random() * 25),
    K: Math.floor(60 + Math.random() * 150),
    OC: parseFloat((0.2 + Math.random() * 0.8).toFixed(2)),
    pH: parseFloat((4.5 + Math.random() * 4).toFixed(1)),
    crop: "wheat",
  }
}

export function ScannerForm() {
  const router = useRouter()
  const { setSoilData } = useSoilData()
  const [state, setState] = useState<ScanState>("idle")
  const [progress, setProgress] = useState(0)
  const [fileName, setFileName] = useState("")
  const [values, setValues] = useState<SoilData>({
    N: 0, P: 0, K: 0, OC: 0, pH: 7, crop: "wheat",
  })

  const processImage = useCallback(async (name: string) => {
    setFileName(name)
    setState("uploading")
    setProgress(0)

    // Simulate upload
    for (let i = 0; i <= 40; i += 8) {
      await new Promise((r) => setTimeout(r, 80))
      setProgress(i)
    }

    setState("processing")
    // Simulate OCR extraction
    for (let i = 40; i <= 95; i += 5) {
      await new Promise((r) => setTimeout(r, 120))
      setProgress(i)
    }

    const extracted = simulateOCR()
    setValues(extracted)
    setProgress(100)
    await new Promise((r) => setTimeout(r, 300))
    setState("extracted")
    toast.success("Values extracted successfully! Review and edit if needed.")
  }, [])

  const handleFileDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      const file = e.dataTransfer.files[0]
      if (file) processImage(file.name)
    },
    [processImage]
  )

  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0]
      if (file) processImage(file.name)
    },
    [processImage]
  )

  const handleManualEntry = () => {
    setState("manual")
    setValues({ N: 0, P: 0, K: 0, OC: 0, pH: 7, crop: "wheat" })
  }

  const handleAnalyze = () => {
    if (values.N <= 0 && values.P <= 0 && values.K <= 0) {
      toast.error("Please enter at least one nutrient value.")
      return
    }
    setSoilData(values)
    router.push("/dashboard")
  }

  const updateValue = (key: string, val: string) => {
    setValues((prev) => ({ ...prev, [key]: parseFloat(val) || 0 }))
  }

  return (
    <div className="mx-auto max-w-2xl px-4 pb-28 pt-8 md:pb-12">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-heading text-2xl font-bold text-foreground md:text-3xl">
          Scan Soil Health Card
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Upload a photo of your card or enter values manually.
        </p>
      </motion.div>

      <AnimatePresence mode="wait">
        {(state === "idle") && (
          <motion.div
            key="upload"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-6 space-y-4"
          >
            {/* Drop zone */}
            <label
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleFileDrop}
              className="flex cursor-pointer flex-col items-center gap-3 rounded-xl border-2 border-dashed border-border bg-card p-10 text-center transition-colors hover:border-primary/40 hover:bg-primary/5"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                <Upload className="h-7 w-7 text-primary" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">
                  Drag & drop your Soil Health Card
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  or click to browse (JPG, PNG, PDF)
                </p>
              </div>
              <input
                type="file"
                accept="image/*,.pdf"
                className="sr-only"
                onChange={handleFileInput}
              />
            </label>

            {/* Camera button */}
            <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/40 hover:bg-primary/5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                <Camera className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">Take a Photo</p>
                <p className="text-xs text-muted-foreground">Use your phone camera</p>
              </div>
              <input
                type="file"
                accept="image/*"
                capture="environment"
                className="sr-only"
                onChange={handleFileInput}
              />
            </label>

            {/* Manual entry */}
            <button
              onClick={handleManualEntry}
              className="flex w-full items-center gap-3 rounded-xl border border-border bg-card p-4 text-left transition-colors hover:border-primary/40 hover:bg-primary/5"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                <Pencil className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">Enter Manually</p>
                <p className="text-xs text-muted-foreground">Type in your soil test values</p>
              </div>
            </button>
          </motion.div>
        )}

        {(state === "uploading" || state === "processing") && (
          <motion.div
            key="processing"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-8"
          >
            <Card className="border-border">
              <CardContent className="flex flex-col items-center gap-4 p-8">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                  {progress < 100 ? (
                    <Loader2 className="h-7 w-7 animate-spin text-primary" />
                  ) : (
                    <Check className="h-7 w-7 text-primary" />
                  )}
                </div>
                <div className="text-center">
                  <p className="font-heading text-lg font-bold text-foreground">
                    {state === "uploading" ? "Uploading image..." : "Extracting nutrients..."}
                  </p>
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    {fileName && (
                      <span className="flex items-center justify-center gap-1">
                        <FileText className="h-3.5 w-3.5" /> {fileName}
                      </span>
                    )}
                  </p>
                </div>
                <Progress value={progress} className="h-2 w-full max-w-xs" />
                <span className="text-xs text-muted-foreground">{progress}%</span>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {(state === "extracted" || state === "manual") && (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-6 space-y-4"
          >
            {state === "extracted" && (
              <div className="flex items-center gap-2 rounded-lg bg-primary/10 px-3 py-2">
                <Check className="h-4 w-4 text-primary" />
                <p className="text-sm font-medium text-primary">
                  Values extracted. Review and edit if needed.
                </p>
              </div>
            )}

            <Card className="border-border">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="font-heading text-lg">Nutrient Values</CardTitle>
                  {state === "extracted" && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => { setState("idle"); setFileName("") }}
                      className="gap-1 text-xs text-muted-foreground"
                    >
                      <X className="h-3.5 w-3.5" /> Re-upload
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {nutrientFields.map((field) => (
                  <div key={field.key} className="flex items-center gap-3">
                    <Label className="w-36 shrink-0 text-sm text-foreground">
                      {field.label}
                      {field.unit && (
                        <span className="ml-1 text-xs text-muted-foreground">({field.unit})</span>
                      )}
                    </Label>
                    <Input
                      type="number"
                      step={field.key === "OC" || field.key === "pH" ? "0.1" : "1"}
                      min={field.min}
                      max={field.max}
                      value={values[field.key as keyof SoilData] ?? 0}
                      onChange={(e) => updateValue(field.key, e.target.value)}
                      className="bg-card"
                    />
                  </div>
                ))}

                <div className="flex items-center gap-3 pt-2">
                  <Label className="w-36 shrink-0 text-sm text-foreground">Crop Type</Label>
                  <Select
                    value={values.crop}
                    onValueChange={(v) => setValues((prev) => ({ ...prev, crop: v }))}
                  >
                    <SelectTrigger className="bg-card">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(cropStandards).map(([key, std]) => (
                        <SelectItem key={key} value={key}>
                          {std.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Button
              onClick={handleAnalyze}
              size="lg"
              className="w-full gap-2 bg-primary text-primary-foreground hover:bg-primary/90 h-12 text-base"
            >
              Analyze Soil
              <ArrowRight className="h-4 w-4" />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
