"use client"

import styled from "styled-components"
import type { TextSize, Tone } from "@/styles/variants"
import { textSizeMap, toneColorMap } from "@/styles/variants"
import { ElementType } from "react"

interface TextProps {
    as?: ElementType
    $size?: TextSize
    $tone?: Tone,
    $weight?: "regular" | "medium" | "bold"
}

const Text = styled.p<TextProps>`
    margin: 0;
    color: ${({ theme, $tone = "subtle" }) => theme.colors[toneColorMap[$tone]]};
    font-size: ${({ theme, $size = "sm" }) => theme.font.size[textSizeMap[$size]]};
    line-height: ${({ theme }) => theme.font.lineHeight.normal};
    font-weight: ${({ theme, $weight = "regular" }) => theme.font.weight[$weight] };
`

export default Text