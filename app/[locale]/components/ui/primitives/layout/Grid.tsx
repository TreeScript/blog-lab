"use client"
import styled from "styled-components"

import type { GapKey } from "../factories/_flex"
import { gapScale } from "@/styles/variants"

interface GridProps {
    $gap?: GapKey
    $min?: string
}

const Grid = styled.div<GridProps>`
    display: grid;
    gap: ${({ theme, $gap = "md" }) => theme.space[gapScale[$gap]]};
    grid-template-columns: repeat(auto-fill, minmax(${({ $min = "240px" }) => $min}, 1fr));
`

export default Grid