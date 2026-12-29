import { css, styled } from "styled-components"

export const ButtonStyle = css`
    border: 0;
    padding: 0.5rem 1.25rem;
    border-radius: 2rem;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    text-decoration: none;
    font-weight: 500;
    font-size: 0.875rem;
    transition: all 0.2s;
    svg{
        height: 1rem;
        margin-right: 0.375rem;
    }
    ${props => props.$white && !props.$outline && css`
        background: rgba(255, 255, 255, 0.9);
        backdrop-filter: blur(10px);
        color: #111;
        &:hover {
            background: #fff;
        }
    `}
    ${props => props.$white && props.$outline && css`
        background: rgba(255, 255, 255, 0.1);
        backdrop-filter: blur(10px);
        color: #fff;
        border: 1.5px solid rgba(255, 255, 255, 0.3);
        &:hover {
            background: rgba(255, 255, 255, 0.2);
            border-color: rgba(255, 255, 255, 0.5);
        }
    `}
    ${props => props.$primary && css`
        background: rgba(85, 66, 246, 0.9);
        backdrop-filter: blur(10px);
        color: #fff;
        border: 1.5px solid rgba(85, 66, 246, 0.6);
        &:hover {
            background: rgba(85, 66, 246, 1);
        }
    `}
    ${props => props.$size === 'lg' && css`
        font-size: 1rem;
        padding: 0.75rem 1.75rem;
        svg{
            height: 1.25rem;
        }
    `}
`;

const StyledButton = styled.button`
    ${ButtonStyle}
`;

export default function Button({ children, ...rest }) {
    return (
        <StyledButton {...rest}>{children}</StyledButton>
    )
}
