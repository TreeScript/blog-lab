import { getBrowserApi } from "../http/browser"
import type { AnalyzeResp } from "@/types/analyze"

const api = getBrowserApi()

export async function analyzeByOwner(pages: number, host?: string) {
    const { data } = await api.post<AnalyzeResp>(`/api/analyze`, {
        pages,
        host
    })
    if(!data.ok) throw new Error(data.error)

    return data
}