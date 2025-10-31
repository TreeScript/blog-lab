import "server-only"
import { naverApi } from "./client"

type BlogItem = {
    title: string
    link: string
    description: string
}

type BlogSearchResponse = {
    items: BlogItem[]
}

export function normalizeHost(url: string) {
    return url.replace(/^http?:\/\//, "").replace(/^m\./, "")
}

export async function searchBlog(query: string, start: number = 1, display: number = 30) {
    const { data } = await naverApi.get<BlogSearchResponse>("/v1/search/blog.json", {
        params: { query, start, display, sort: "sim" },
    })

    return data.items ?? []
}

export async function findMyBlogPosition(
    keyword: string,
    ownerHost: string,
    maxPages: number = 3
) {
    const target = normalizeHost(ownerHost)
    let rank = 1

    for(let page = 0; page < maxPages; page++) {
        const start = 1 + page * 30
        const items = await searchBlog(keyword, start, 30)

        for(const item of items) {
            const linkHost = normalizeHost(item.link || "")
            if(linkHost.includes(target)) {
                return {
                    position: rank,
                    title: item.title,
                    url: item.link
                }
            }
            rank++
        }
        await new Promise((r) => setTimeout(r, 250))
    }
    return null
}