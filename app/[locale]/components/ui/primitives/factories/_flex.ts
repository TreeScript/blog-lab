"use client"
import styled from "styled-components"
import type { SectionSize, TextSize } from "@/styles/variants"
import { gapScale } from "@/styles/variants"

type StringKeys<T> = Extract<keyof T, string>

function createMapper<TMap extends Record<string, string>>(
    map: TMap, 
    fallbackKey: StringKeys<TMap>
) {
    return (key?: StringKeys<TMap>): TMap[StringKeys<TMap>] => map[(key ?? fallbackKey) as StringKeys<TMap>]
}

const ALIGN_MAP = {
    start: "flex-start",
    center: "center",
    end: "flex-end",
    stretch: "stretch",
    baseline: "baseline",
} as const

const JUSTIFY_MAP = {
    start: "flex-start",
    center: "center",
    end: "flex-end",
    between: "space-between",
} as const

const WRAP_MAP = {
    nowrap: "nowrap",
    wrap: "wrap"
} as const

export type Align = keyof typeof ALIGN_MAP
export type Justify = keyof typeof JUSTIFY_MAP
export type Wrap = keyof typeof WRAP_MAP
export type GapKey = SectionSize | TextSize

const mapAlign = createMapper(ALIGN_MAP, "center")
const mapJustify = createMapper(JUSTIFY_MAP, "center")
const mapWrap = createMapper(WRAP_MAP, "nowrap")


export interface FlexProps {
    $gap?: GapKey
    $align?: Align
    $justify?: Justify
    $wrap?: Wrap
}

export function createFlexPrimitive(direction: "row" | "column") {
    return styled.div<FlexProps>`
        display: flex;
        flex-direction: ${direction};
        gap: ${({ theme, $gap = "md" }) => theme.space[gapScale[$gap]]};
        align-items: ${({ $align }) => mapAlign($align)};
        justify-content: ${({ $justify }) => mapJustify($justify)};
        flex-wrap: ${({ $wrap }) => mapWrap($wrap)};
    `
}