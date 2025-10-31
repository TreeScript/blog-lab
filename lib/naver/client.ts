import "server-only"
import axios, { AxiosInstance, AxiosError } from "axios"
import { createAxiosClient } from "../http/axios"

let naverApiSingleton: AxiosInstance | null = null

export function getNaverApi(): AxiosInstance {
    // 싱글톤 패턴은 이미 만들어졌다면 그대로 반환
    if(naverApiSingleton) return naverApiSingleton

    const CLIENT_ID = process.env.NAVER_CLIENT_ID!
    const CLIENT_SECRET = process.env.NAVER_CLIENT_SECRET!

    if(!CLIENT_ID || !CLIENT_SECRET) {
        throw new Error(`NAVER_CLINET_ID / SECRET가 환경변수에 없습니다.`)
    }
    const NAVER_OPENAPI_BASE = "https://openapi.naver.com"
    
    // axios 객체(인스턴스) 생성
    const instance = createAxiosClient({
        baseURL: NAVER_OPENAPI_BASE,
        headers: {
            "X-Naver-Client-Id": CLIENT_ID,
            "X-Naver-Client-Secret": CLIENT_SECRET,
        }
    })

    instance.interceptors.request.use((config) => {
        console.log(
            `➡️ [NAVER] ${config.method?.toUpperCase()} ${config.baseURL}${config.url}`
        )
        return config
    })

    instance.interceptors.response.use(
        (res) => res,
        (err: AxiosError) => {
            if(err.response) {
                console.error(
                    `[NAVER ERROR ${err.response.status}]`,
                    JSON.stringify(err.response.data)
                )
                return Promise.reject(err)
            } else if(err.request) {
                return Promise.reject(new Error(`No response from Naver API (timeout)`))
            } else {
                return Promise.reject(new Error(err.message))
            }
        }
    )

    naverApiSingleton = instance
    return instance
}