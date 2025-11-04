"use client"
import styled from "styled-components"

import type { GapKey } from "../factories/_flex"
import { gapScale } from "@/styles/variants"

type Elevation = "flat" | "raised"
type Padding = GapKey

interface SurfaceProps {
    $elevation?: Elevation
    $padding?: Padding
}

const Surface = styled.div<SurfaceProps>`
    background: ${({ theme }) => theme.colors.card};
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: ${({ theme }) => theme.radius.lg};
    padding: ${({ theme, $padding = "md" }) => theme.space[gapScale[$padding]]};
    box-shadow: ${({ theme, $elevation = "flat"}) => 
        $elevation === "raised" ? theme.shadow.sm : "none"};
`

export default Surface