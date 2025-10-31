"use client"
import styled from "styled-components"

const Wrap = styled.section`
    margin: ${({ theme }) => theme.space["2xl"]} 0;
`

const Head = styled.header`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    margin-bottom: ${({ theme }) => theme.space.lg};
`

const Title = styled.h2`
    margin: 0;
    font-size: ${({ theme }) => theme.font.size.xl};
    line-height: ${({ theme }) => theme.font.lineHeight.tight};
`

const Desc = styled.p`
    margin: 0;
    color: ${({ theme }) => theme.colors.subtext};
    font-size: ${({ theme }) => theme.font.size.sm};
`
const Actions = styled.div`
    display: flex;
    gap: ${({ theme }) => theme.space.sm}
`

export interface SectionProps {
    title: string
    description?: string
    actions?: React.ReactNode
    children: React.ReactNode
}

export default function Section({
    title,
    description,
    actions,
    children
}: SectionProps) {
    return (
        <Wrap>
            <Head>
                <div>
                    <Title>{title}</Title>
                    {description 
                        ? <Desc>{description}</Desc>
                        : null}
                </div>
                {actions
                    ? <Actions>{actions}</Actions>
                    : null}
            </Head>
            {children}
        </Wrap>
    )
}