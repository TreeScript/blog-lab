import { NextResponse } from "next/server"
import { findMyBlogPosition } from "@/lib/naver/search"

console.log(`SERP route called`)

export const runtime = "nodejs"

const OWNER = process.env.OWNER_BLOG_HOST || ""

export async function POST(req: Request) {
    try {
        const { keywords } = (await req.json()) as { keywords: string[] }
        if(!Array.isArray(keywords) || keywords.length === 0) {
            return NextResponse.json({ ok: false, error: "keywords[] 필요" }, { status: 400 })
        }

        const results = []
        for (const keyword of keywords) {
            const hit = await findMyBlogPosition(keyword, OWNER, 3)
            results.push({ keyword: keyword, ...hit})
        }
        return NextResponse.json({ ok: true, results })
    }catch(err: any) {
        console.error(`/api/serp Error: ${err}`)
        return NextResponse.json({ ok: false, error: err.message }, { status: 500 })
    }
}
// import axios from "axios"
// export const runtime = "nodejs"

// export async function POST() {
//     try {
//         const id = process.env.NAVER_CLIENT_ID!;
//         const sec = process.env.NAVER_CLIENT_SECRET!;
//         console.log("ID:", id.slice(0,6)+"****", "SEC:", sec.slice(0,6)+"****");

//         const r = await axios.get("https://openapi.naver.com/v1/search/blog.json", {
//         headers: {
//             "X-Naver-Client-Id": id,
//             "X-Naver-Client-Secret": sec,
//         },
//         params: { query: "Next.js", display: 1 },
//         timeout: 10000,
//         });
//         return NextResponse.json({ ok: true, status: r.status });
//     } catch (e: any) {
//         return NextResponse.json({ ok: false, error: e.message }, { status: 500 });
//     }
// }