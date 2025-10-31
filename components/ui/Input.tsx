"use client"
import styled from "styled-components"
import { theme } from "@/styles/theme"

export const Input = styled.input`
    padding: 10px 12px;
    /* border: 1px solid ${({ theme }) => theme.colors.border}; */
    border-radius: ${({ theme }) => theme.radius.md};
    outline: none;
    width: 100%;
    background: #fff;
    font-size: 14px;
    color: ${({ theme }) => theme.colors.text};

    &:focus {
        border-color: ${({ theme }) => theme.colors.primary};
        box-shadow: 0 0 0 2px ${({ theme }) => theme.colors.primary}22;
    }

    &::placeholder {
        color: #9ca3af;
    }

    transition: all 0.15s ease;
`