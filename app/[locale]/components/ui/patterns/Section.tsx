"use client"

import type { ReactNode } from "react"
import Stack from "../primitives/layout/Stack"
import { createFlexPrimitive } from "../primitives/factories/_flex"
import Heading from "../primitives/typography/Heading"
import Text from "../primitives/typography/Text"
import type { GapKey } from "../primitives/factories/_flex"
import { sectionHeadingSize } from "@/styles/variants"

const Inline = createFlexPrimitive("row")

interface SectionProps {
    title: string
    description?: string
    actions?: ReactNode
    gap?: GapKey
    size?: GapKey
    tone?: "neutral" | "positive" | "negative"
    children: ReactNode
}

export default function Section({
    title,
    description,
    actions,
    gap = "lg",
    size = "md",
    tone = "neutral",
    children
}: SectionProps) {

    const headingSize = sectionHeadingSize[size]

    return (
        <Stack $gap={gap} $align="stretch">
            <Inline $gap="sm" $align="baseline" $justify="between">
                <Stack $gap="sm" $align="start">
                    <Heading $size={headingSize} $tone={tone}>
                        {title}
                    </Heading>
                    {description ? (
                        <Text $size="sm" $tone="subtle">
                            {description}
                        </Text>
                    ) : null}
                </Stack>

                {actions ? (
                    <Inline $gap="sm" $align="center">
                        {actions}
                    </Inline>
                ) : null}
            </Inline>

            <Stack $gap={gap} $align="stretch">
                {children}
            </Stack>
        </Stack>
    )
}