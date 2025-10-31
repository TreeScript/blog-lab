"use client"

import { useRef, useState, useEffect, useCallback } from "react"
import type { Summary } from "@/types/analyze"
import { analyzeByOwner } from "./api"

export function useAnalyze() {
    const abortRef = useRef<AbortController | null>(null)

    const [loading, setLoading] = useState(false)
    const [summary, setSummary] = useState<Summary | null>(null)
    const [rows, setRows] = useState<any[]>([])
    const [error, setError] = useState<string | null>(null)

    useEffect(() => () => abortRef.current?.abort(), [])

    const runByOwner = useCallback(async (pages: number, host: string) => {
        setLoading(true)
        setError(null)
        setSummary(null)
        setRows([])

        const controller = new AbortController()
        abortRef.current = controller

        try{
            const data = await analyzeByOwner(pages)
            setSummary(data.summary)
            setRows(data.results)
        }catch(err: any) {
            if(err?.name !== "CanceledError") setError(err?.message ?? "failed")
        } finally {
            setLoading(false)
            abortRef.current = null
        }
    }, [])

    return {
        loading, summary, rows, error,
        runByOwner,
    }
}

