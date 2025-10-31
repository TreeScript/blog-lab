"use clinet"
import styled, { css } from "styled-components"

export const Button = styled.button<{ $variant?: 'primary' | 'secondary' }>`
    padding: 10px 16px;
    border-radius: ${({ theme }) => theme.radius.md};
`