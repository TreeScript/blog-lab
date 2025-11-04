"use client"

import styled from "styled-components"
import type { HeadingSize, Tone } from "@/styles/variants"
import { headingSizeMap, toneColorMap } from "@/styles/variants"
import { ElementType } from "react"

interface HeadingProps {
    as?: ElementType
    $size?: HeadingSize,
    $tone?: Exclude<Tone, "subtle">
    $weight?: "regular" | "medium" | "bold"
}

const Heading = styled.h2<HeadingProps>`
    margin: 0;
    color: ${({ theme, $tone = "neutral" }) => theme.colors[toneColorMap[$tone]]};
    font-size: ${({ theme, $size = "md" }) => theme.font.size[headingSizeMap[$size]]};
    line-height: ${({ theme }) => theme.font.lineHeight.tight};
    font-weight: ${({ theme, $weight = "bold" }) => theme.font.weight[$weight] };
`

export default Heading