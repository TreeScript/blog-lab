import { createGlobalStyle } from "styled-components"

export const GloablStyle = createGlobalStyle`
    /* Box-sizing */
    *, *::before, *::after { box-sizing: border-box; }

    html, body, #__next { height: 100%; }

    body {
        margin: 0;
        background: ${({ theme }) => theme.colors.bg};
        color: ${({ theme }) => theme.colors.text};
        font-family: ${({ theme }) => theme.font.family};
        font-size: ${({ theme }) => theme.font.size.md};
        line-height: ${({ theme }) => theme.font.lineHeight.normal};
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
    }

    a { color: ${({ theme }) => theme.colors.primary}; text-decoration: none; }
`