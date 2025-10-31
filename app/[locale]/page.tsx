"use client"

import { useState } from "react"
import { useTranslations } from "next-intl"
import { Input, Button, Card, Stat, ResultTable } from '@/ui'

export default function AnalyzePage() {
    const t = useTranslations('app')

    const [blogUrl, setBlogUrl] = useState('blog.naver.com/kihoonworks')
    const [pages, setPages] = useState(2)
    const [loading, setLoading] = useState(false)
    const [summary, setSummary] = useState<any>(null)
    const [rows, setRows] = useState<any[]>([])
    const [error, setError] = useState<string | null>(null)

    async function run() {
        setLoading(true)
        setError(null)
        setSummary(null)
        setRows([])
    }

    try{
        // const result = await
    } catch(err) {
        
    }
}