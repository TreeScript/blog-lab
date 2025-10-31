// app/layout.tsx - 전역 Root Layout

"use client"

import StyledProviders from "@/styles/StyledProviders"

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <StyledProviders>{children}</StyledProviders>
      </body>
    </html>
  )
}