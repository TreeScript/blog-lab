import type { AxiosInstance } from "axios"
import { createAxiosClient } from "./axios"

let browserApi: AxiosInstance | null = null

export function getBrowserApi(): AxiosInstance {
    if(browserApi) return browserApi
    browserApi = createAxiosClient({
        baseURL: "",
        injectLocaleHeader: true,
        timeout: 25_000
    })

    return browserApi
}