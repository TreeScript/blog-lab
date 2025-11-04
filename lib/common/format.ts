export type DeltaTone = "positive" | "negative" | "neutral"

export function formatNumber(n: number, fractionDigits = 0): string {
    return new Intl.NumberFormat(undefined, {
        minimumFractionDigits: fractionDigits,
        maximumFractionDigits: fractionDigits
    }).format(n)
}

export function formatPercent(pct: number, digits: 1): string {
    const sign = pct > 0 ? "+" : ""
    return `${sign}${pct.toFixed(digits)}%`
}

export function getDeltaTone(pct: number | undefined): DeltaTone {
    if(typeof pct !== "number") return "neutral"
    if(pct > 0) return "positive"
    if(pct < 0) return "negative"

    return "neutral"
}

export function getDeltaArrow(pct: number | undefined): "▲" | "▼" | "—" {
    if(typeof pct !== "number") return "—"

    if(pct > 0) return "▲"
    if(pct < 0) return "▼"

    return "—"
}