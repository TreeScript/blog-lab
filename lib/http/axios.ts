import axios, { AxiosInstance, AxiosRequestConfig, AxiosError } from "axios"

export type CreateAxiosClientOptions = AxiosRequestConfig & {
    injectLocaleHeader?: boolean
}

export function createAxiosClient(opts: CreateAxiosClientOptions = {}): AxiosInstance {
    const instance = axios.create({
        baseURL: opts.baseURL ?? "",
        timeout: opts.timeout ?? 20_000,
        withCredentials: false,
        ...opts
    })

    instance.interceptors.request.use((config) => {
        config.headers = config.headers ?? {}
        if(!config.headers["Content-Type"]) {
            config.headers["Content-Type"] = "application/json"
        }

        if(opts.injectLocaleHeader && typeof window !== "undefined") {

            const m = window.location.pathname.match(/^\/(ko|en)\b/)
            const locale = m?.[1] ?? "ko"
            config.headers["Accept-Language"] = locale
            config.headers["X-Locale"] = locale
        }
        return config
    })

    instance.interceptors.response.use(
        (res) => res,
        (err: AxiosError<any>) => {
            if(err.response) {
                const status = err.response.status
                const data = err.response.data
                const message = 
                    (typeof data === "object" && data?.error) ||
                    (typeof data === "string" && data) ||
                    `HTTP ${status}`
                
                return Promise.reject(new Error(message))
            }
            if(err.request) {
                return Promise.reject(new Error(`No respose (network/timeout)`))
            }
            return Promise.reject(new Error(err.message || "Unknown axios error"))
        }
    )

    return instance
}