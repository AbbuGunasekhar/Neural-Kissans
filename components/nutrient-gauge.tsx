"use client"

import { cn } from "@/lib/utils"
import type { NutrientAnalysis } from "@/lib/soil-data"

const severityConfig = {
  good: { color: "text-primary", bg: "bg-primary/10", ringColor: "stroke-primary", label: "Good" },
  low: { color: "text-warning", bg: "bg-warning/10", ringColor: "stroke-warning", label: "Low" },
  critical: { color: "text-destructive", bg: "bg-destructive/10", ringColor: "stroke-destructive", label: "Critical" },
}

export function NutrientGauge({ analysis }: { analysis: NutrientAnalysis }) {
  const config = severityConfig[analysis.severity]
  const percentage = Math.min(100, (analysis.current / analysis.ideal) * 100)
  const circumference = 2 * Math.PI * 40
  const strokeDashoffset = circumference - (percentage / 100) * circumference * 0.75 // 270 degrees arc
  const rotation = 135 // start from bottom-left

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative h-28 w-28">
        <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
          {/* Background arc */}
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            strokeWidth="8"
            stroke="hsl(var(--muted))"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference * 0.25}
            style={{ transform: `rotate(${rotation}deg)`, transformOrigin: "50% 50%" }}
          />
          {/* Value arc */}
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            strokeWidth="8"
            className={config.ringColor}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            style={{
              transform: `rotate(${rotation}deg)`,
              transformOrigin: "50% 50%",
              transition: "stroke-dashoffset 1s ease-out",
            }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={cn("text-xl font-bold font-heading", config.color)}>
            {analysis.current}
          </span>
          <span className="text-[10px] text-muted-foreground">/{analysis.ideal} {analysis.unit}</span>
        </div>
      </div>
      <div className="text-center">
        <p className="text-sm font-semibold text-foreground">{analysis.name}</p>
        <span className={cn("inline-block rounded-full px-2 py-0.5 text-xs font-medium", config.bg, config.color)}>
          {config.label}
          {analysis.severity !== "good" && ` (-${Math.round(analysis.deficiencyPercent)}%)`}
        </span>
      </div>
    </div>
  )
}
