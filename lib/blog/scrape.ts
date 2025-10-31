import "server-only"
import axios from "axios"
import * as cheerio from "cheerio"

export type PostMetrics = {
    url: string
    title: string
    date?: string
    wordCount: number
    paragraphCount: number
    headingCount: number
    imageCount: number
    linkCount: number
    tags?: string[]
}

function cleanText(text?: string) {
    return (text ?? "").replace(/\s+/g, " ").trim()
}

export async function extractMetricsFromPost(url: string): Promise<PostMetrics> {
    const { data: html } = await axios.get(url, {
        headers: {
            "User-Agent": "Mozilla/5.0 (Self-Analysis Bot; +https://example.com)",
        },
        timeout: 15000,
        maxRedirects: 5,
    })

    const $ = cheerio.load(html)

    const title = 
        cleanText($("meta[property='og:title']").attr("content")) ||
        cleanText($("title").text())

    const body = 
        $(".se-main-container").first().length
        ? $(".se-main-container").first()
        : $("#postViewArea").length
        ? $("#postViewArea")
        : $("article").length
        ? $("article")
        : $("body")

    const text = cleanText(body.text())

    const wordCount = (text.match(/\S+/g) || []).length
    const paragraphCount = body.find("p").length
    const headingCount = body.find("h1, h2, h3, h4, h5, h6").length
    const imageCount = body.find("img").length
    const linkCount = body.find("a[hred]").length

    const date = 
        cleanText($("meta[property='article:published_time']").attr("content")) ||
        cleanText($("span.se_publishDate, .se_publishDate").first().text()) ||
        cleanText($("span.se_date, .se_date").first().text()) ||
        undefined

    const tags: string[] = []
    $("a[href*='tag.naver.com'], a[class*='tag']").each((_, el) => {
        const tag = cleanText($(el).text())
        if(tag) tags.push(tag.replace(/^#/, ""))
    })

    return {
        url,
        title,
        date,
        wordCount,
        paragraphCount,
        headingCount,
        imageCount,
        linkCount,
        tags: tags.length ? tags: undefined,
    }
}