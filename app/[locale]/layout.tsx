import type { Metadata } from "next"
import { NextIntlClientProvider, useMessages } from "next-intl"
import { notFound } from "next/navigation"
import { locales, type Locale } from "@/i18n/config"
import StyledProviders from "@/styles/StyledProviders"

export const dynamic = "force-dynamic"

export function generateStaticParams() {
    return locales.map((locale) => ({ locale }))
}

export const metadata: Metadata = {
    title: 'Blog Analyzer',
    description: 'Analyzer your Naver blog content'
}

export default function LocaleLayout({
    children, params
}: {
    children: React.ReactNode,
    params: { locale: Locale }
}) {
    const { locale } = params
    if(!locale.includes(locale)) notFound()
    
    const message = useMessages()

    return (
        <html lang={locale}>
            <body>
                <StyledProviders>
                    <NextIntlClientProvider
                        locale={locale}
                        messages={message}
                    >
                        {children}
                    </NextIntlClientProvider>
                </StyledProviders>
            </body>
        </html>
    )
}