"use client"

import { ThemeProvider, createGlobalStyle } from "styled-components"
import { theme } from "./theme"

const GlobalStyle = createGlobalStyle`
    *,*::before, *::after {
        box-sizing: border-box;
    }

    html, body {
        margin: 0;
        padding: 0;
        background: ${theme.colors.bgCard};
        color: ${theme.colors.text};
        font-family: 'Inter', 'Pretendard', sans-serif;
    }

    a {
        color: inherit;
        text-decoration: none;
    }

    button, input {
        font-family: inherit;
    }
`

export default function StyledProviders({ children }: { children: React.ReactNode }) {
    return (
        <ThemeProvider theme={theme}>            
            <GlobalStyle />
            {children}
        </ThemeProvider>
    )
}