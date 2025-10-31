import { getRequestConfig } from "next-intl/server"
import { defaultLocale, locales } from "./config"

export default getRequestConfig(async ({ locale }) => {
    if(!locale || !locale.includes(locale as any)) locale = defaultLocale

    const messages = (await import(`./message/${locale}.json`)).default
    return { messages }
})