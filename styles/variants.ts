import { AppTheme } from "./theme"
// 디자인 "규칙" 모음 → theme 토큰으로 해석

export type SectionSize = "sm" | "md" | "lg"
export type TextSize = "sm" | "md"
export type HeadingSize = "md" | "lg" | "xl"
export type Tone = "neutral" | "subtle" | "positive" | "negative"

export const gapScale: Record<SectionSize | TextSize, keyof AppTheme["space"]> = {
    sm: "sm",
    md: "md",
    lg: "xl"
} as const

export const headingSizeMap: Record<HeadingSize, keyof AppTheme["font"]["size"]> = {
    md: "lg",
    lg: "xl",
    xl: "2xl"
}

export const textSizeMap: Record<TextSize, keyof AppTheme["font"]["size"]> = {
    sm: "sm",
    md: "md"
}

export const toneColorMap: Record<Tone, keyof AppTheme["colors"]> = {
    neutral: "text",
    subtle: "subtext",
    positive: "positive",
    negative: "negative"
}