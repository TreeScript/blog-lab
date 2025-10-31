import "server-only"
import { getNaverApi } from "../naver/client"

export type BlogListItem = {
    title: string
    link: string
    snippet?: string
}

export async function fetchMyPostLinksBySearch(
    blogHost: string,
    pages = 10,
): Promise<BlogListItem[]> {
    const api = getNaverApi()
    const items: BlogListItem[] = []
    const query: string = `site:${blogHost}`

    for(let page = 0; page < pages; page++) {
        const start: number = 1 + page * 30
        const { data } = await api.get("/v1/search/blog.json", {
            params: { query, start, display: 30, sort: "date" },
        })

        const pageItems = (data?.items ?? []).map((item: any) => ({
            title: item.title ?? "",
            link: item.link ?? "",
            snippet: item.description ?? "",
        }))

        items.push(...pageItems)
        if(!pageItems.length) break
        await new Promise((r) => setTimeout(r, 250))
    }

    const seen = new Set<string>()
    
    return items.filter(item => {
        const key = item.link
        if(seen.has(key)) return false
        seen.add(key) 
        return true
    })
}