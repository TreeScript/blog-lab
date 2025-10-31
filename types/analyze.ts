export type Summary = {
    totalPosts: number
    analyzed: number
    avgWordCount: number
    avgImageCount: number
    avgLinkCount: number
}

export type AnalyzeOk = {
    ok: true,
    summary: Summary,
    results: any[]
}

export type AnalyzeErr = {
    ok: false,
    error: string
}

export type AnalyzeResp = AnalyzeOk | AnalyzeErr