export const theme = {
    colors: {
        bg: "#0b0f17",           // 배경 (대시보드 다크 기본 예시)
        card: "#111827",         // 카드 배경
        text: "#e5e7eb",         // 기본 텍스트
        subtext: "#9ca3af",      // 서브 텍스트
        border: "#1f2937",       // 카드/구분선
        primary: "#60a5fa",      // 주요 포인트(버튼/링크)
        positive: "#34d399",     // 상승
        negative: "#f87171",     // 하락
        neutral: "#94a3b8",      // 중립
        warning: "#f59e0b",      // 경고/배지
    },
    font : {
        family: `ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI",
            Roboto, "Helvetica Neue", Arial, "Noto Sans", "Apple SD Gothic Neo",
            "Nanum Gothic", "Malgun Gothic", "Apple Color Emoji", 
            "Segoe UI Emoji", "Segoe UI Symbol", sans-serif`,
        size: {
            xs: "12px",
            sm: "13px",
            md: "14px",
            lg: "16px",
            xl: "20px",
            "2xl": "24px",
        },
        weight: {
            regular: 400,
            medium: 500,
            bold: 700,
        },
        lineHeight: {
            tight: 1.2,
            normal: 1.5,
        },
    },
    space: {
        xs: "4px",
        sm: "8px",
        md: "12px",
        lg: "16px",
        xl: "24px",
        "2xl": "32px",
    },
    radius: {
        sm: "6px",
        md: "12px",
        lg: "16px",
        full: "9999px",
    },
    shadow: {
        sm: "0 1px 2px rgba(0,0,0,0.25)",
        md: "0 6px 16px rgba(0,0,0,0.25)",
        lg: "0 12px 28px rgba(0,0,0,0.35)",
    },
    z: {
        header: 50,
        overlay: 100,
        toast: 200,
    },
    transition: {
        fast: "120ms ease",
        normal: "200ms ease",
        slow: "300ms ease",
    },
} as const

export type AppTheme = typeof theme