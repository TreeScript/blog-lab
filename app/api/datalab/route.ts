import { NextResponse } from "next/server"
import { getSearchTrend, type DataLabRequire } from "@/lib/naver/datalab"

export const runtime = "nodejs"

export async function POST(req: Request) {
    try{
        const body = (await req.json()) as DataLabRequire
        const data = await getSearchTrend(body)

        return NextResponse.json({ ok: true, data })
    }catch(err: any) {
        return NextResponse.json({ ok: false, error: err.message }, { status: 500 })
    }
}