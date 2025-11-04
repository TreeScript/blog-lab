export type KpiKey = "visitors" | "views" | "newKeywords" | "avgReadTime" | "ctr"

export interface KpiDatum {
    key: KpiKey
    label: string
    value: number
    unit?: string
    deltaPct?: number
    footnote?: string
}

export interface KpiSummary {
    period: {
        from: string
        to: string
    }
    itmes: KpiDatum[]
}