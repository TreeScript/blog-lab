export interface DashboardSummary {
    readonly period: { 
        from: string
        to: string
     },
     readonly totals: {
        visitor: number
        views: number
     },
     readonly deltaVsPrev: {
        visitorsPct: number
        viewsPct: number
     } // 전 기간 대비 증감(%)
}

export interface DailyTrendPoint {
    readonly date: string
    readonly visitors: number
    readonly views: number
}

export interface TopPostItem {
    readonly id: string
    readonly title: string
    readonly views: number
    readonly deltaPct?: number
}

export interface KeywordItem {
    readonly keyword: string
    readonly views: number
    readonly new?: boolean
    readonly deltaPct?: number
}

export type SourceKind = "search" | "direct" | "social" | "external"

export interface ReferrerItem {
    readonly source: SourceKind
    readonly label: string
    readonly visits: number
}

// 대시보드 화면에서 한 번에 나타나는 최종 형태 (페이지 단위)
export interface DashboardPayload {
    readonly summary: DashboardSummary
    readonly byDate: DailyTrendPoint[]
    readonly topPosts: TopPostItem[]
    readonly topKeywords: KeywordItem[]
    readonly referrers: ReferrerItem[]
}