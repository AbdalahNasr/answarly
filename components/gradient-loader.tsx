"use client"

import { useId } from "react"
import { cn } from "@/lib/utils"

type LoaderVariant = "spinner" | "dots" | "pulse" | "bars"
type LoaderSize = number | "sm" | "md" | "lg" | "xl"
type LoaderSpeed = "slow" | "normal" | "fast"

interface GradientLoaderProps {
  variant?: LoaderVariant
  size?: LoaderSize
  speed?: LoaderSpeed
  overlay?: boolean
  label?: string
  className?: string
}

const sizeValues = {
  sm: 16,
  md: 24,
  lg: 36,
  xl: 48,
} as const

const speedValues = {
  slow: "1.8s",
  normal: "1.2s",
  fast: "0.7s",
} as const

export default function GradientLoader({
  variant = "spinner",
  size = 20,
  speed = "normal",
  overlay = false,
  label = "Loading",
  className,
}: GradientLoaderProps) {
  const gradientId = useId().replace(/:/g, "")
  const dimension = typeof size === "number" ? size : sizeValues[size]
  const animationDuration = speedValues[speed]

  const indicator = variant === "spinner" ? (
    <svg
      width={dimension}
      height={dimension}
      viewBox={`0 0 ${dimension} ${dimension}`}
      aria-hidden="true"
      className="animate-spin"
      style={{ animationDuration, transformOrigin: "center" }}
    >
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#a855f7" />
          <stop offset="50%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#ec4899" />
        </linearGradient>
      </defs>
      <circle
        cx={dimension / 2}
        cy={dimension / 2}
        r={(dimension - 3) / 2}
        stroke="rgba(0,0,0,0.12)"
        strokeWidth="3"
        fill="none"
      />
      <circle
        cx={dimension / 2}
        cy={dimension / 2}
        r={(dimension - 3) / 2}
        stroke={`url(#${gradientId})`}
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
        strokeDasharray={`${(2 * Math.PI * ((dimension - 3) / 2)) * 0.3} ${2 * Math.PI * ((dimension - 3) / 2)}`}
        strokeDashoffset={(2 * Math.PI * ((dimension - 3) / 2)) * 0.1}
      />
    </svg>
  ) : variant === "dots" ? (
    <span className="flex items-center gap-1" aria-hidden="true">
      {[0, 1, 2].map((dot) => (
        <span
          key={dot}
          className="rounded-full bg-gradient-to-r from-fuchsia-500 via-indigo-500 to-pink-500 animate-bounce"
          style={{
            width: Math.max(4, dimension / 5),
            height: Math.max(4, dimension / 5),
            animationDuration,
            animationDelay: `${dot * 0.12}s`,
          }}
        />
      ))}
    </span>
  ) : variant === "pulse" ? (
    <span
      className="block rounded-full bg-gradient-to-br from-fuchsia-500 via-indigo-500 to-pink-500 animate-pulse"
      aria-hidden="true"
      style={{ width: dimension, height: dimension, animationDuration }}
    />
  ) : (
    <span className="flex items-center gap-1" aria-hidden="true">
      {[0, 1, 2, 3].map((bar) => (
        <span
          key={bar}
          className="rounded-full bg-gradient-to-t from-fuchsia-500 via-indigo-500 to-pink-500 animate-pulse"
          style={{
            width: Math.max(3, dimension / 8),
            height: dimension,
            animationDuration,
            animationDelay: `${bar * 0.1}s`,
          }}
        />
      ))}
    </span>
  )

  if (overlay) {
    return (
      <div
        className="fixed inset-0 z-[100] flex items-center justify-center bg-background/70 backdrop-blur-sm"
        role="status"
        aria-live="polite"
      >
        <div className="flex flex-col items-center gap-3 text-sm text-muted-foreground">
          {indicator}
          <span>{label}</span>
        </div>
      </div>
    )
  }

  return (
    <span
      className={cn("inline-flex items-center gap-2", className)}
      role="status"
      aria-live="polite"
      aria-label={label}
    >
      {indicator}
      <span className="sr-only">{label}</span>
    </span>
  )
}
