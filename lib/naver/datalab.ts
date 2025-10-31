import "server-only"
import { naverApi } from "./client"

export type DataLabRequire = {
    startDate: string
    endDate: string
    timeUnit: "date" | "week" | "month"
    keywordGroups: {
        groupName: string
        keywords: string[]
    }[]
    device?: "pc" | "mo"
    gender?: "m" | "f"
    ages?: string[]
}

type DataLabResponse = {
    results: Array<{
        title: string
        data: Array<{ period: string; ratio: number }>
    }>
}

export async function getSearchTrend(body: DataLabRequire): Promise<DataLabResponse> {
    const { data } = await naverApi.post<DataLabResponse>(
        "/v1/datalab/search", 
        body,
        {
            headers: { "Content-Type": "application/json" },
        },
    )

    return data
}