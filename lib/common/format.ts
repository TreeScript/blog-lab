export type DeltaTone = "positive" | "negative" | "neutral"

export function formatNumber(n: Number): string {
    return new Intl.NumberFormat(undefined, {
        maximumFractionDigits: 0
    }).format(n)
}

export function formatPercent(pct: number): string {
    const sign = pct > 0 ? "+" : ""
    return `${sign}${pct.toFixed(1)}`
}

export function getDeltaArrow(pct: number): "▲" | "▼" | "—" {
    if(pct > 0) return "▲"
    if(pct < 0) return "▼"

    return "—"
}

export function getDeltaTone(pct: number): DeltaTone {
    if(pct > 0) return "positive"
    if(pct < 0) return "negative"

    return "neutral"
}