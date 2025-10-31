import { NextResponse } from "next/server"
import { fetchMyPostLinksBySearch } from "@/lib/blog/list"
import { extractMetricsFromPost } from "@/lib/blog/scrape"

export const runtime = "nodejs"

const OWNER = process.env.OWNER_BLOG_HOST || ""

type AnalyzedPost = {
    url: string
    wordCount?: number
    imageCount?: number
    linkCount?: number
    [key: string]: any
}

export async function POST(request: Request) {
    try{

        const { pages = 5 } = await request.json().catch(() => ({ pages: 5 }))
        if(!OWNER) throw new Error(`OWNER_BLOG_HOST 미설정`)

        const links = await fetchMyPostLinksBySearch(OWNER, pages)

        const results: AnalyzedPost[] = []
        for(const { link, title } of links) {
            try {
                const m = await extractMetricsFromPost(link)
                results.push({ ...m, searchTitle: title })
            }catch(err: any) {
                results.push({ url: link, error: err.message || "parse failed" })
            }
            await new Promise((r) => setTimeout(r, 300))
        }

        const valid = results.filter((r: any) => !r.error)
        const sum = (k: keyof AnalyzedPost) => 
            valid.reduce((a: number, b: any) => a + (Number(b[k]) || 0), 0)

        const summary = {
            totalPosts: results.length,
            analyzed: valid.length,
            avgWordCount: valid.length ? Math.round(sum("wordCount") / valid.length) : 0,
            avgImageCount: valid.length ? +(sum("imageCount") / valid.length).toFixed(2) : 0,
            avgLinkCount: valid.length ? +(sum("linkCount") / valid.length).toFixed(2) : 0,
        }

        return NextResponse.json({ ok: true, summary, results })
    }catch(err: any) {
        return NextResponse.json({ ok: false, error: err.message }, { status: 500})
    }
}