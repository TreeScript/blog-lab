"use client"
import styled from "styled-components"

import type { SectionSize, TextSize } from "@/styles/variants"
import { gapScale } from "@/styles/variants"

type Align = "start" | "center" | "end" | "stretch"
type Justify = "start" | "center" | "end" | "between"
type GapKey = SectionSize | TextSize

interface StackProps {
    $gap?: GapKey
    $align?: Align
    $justify?: Justify
}

const mapAlign = (a?: Align) => 
    a === "start" ? "flex-start" 
        :    a === "end" ? "flex-end" 
            :   a === "stretch" ? "stretch" 
                :   "center"


