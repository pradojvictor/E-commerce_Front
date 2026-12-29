import Link from "next/link";
import { styled } from "styled-components";
import Center from "./Center";
import { useContext } from "react";
import { CartContext } from "./CartContext";
import { FavoritesContext } from "./FavoritesContext";

const StyledHeader = styled.header`
    background: rgba(30, 30, 30, 0.85);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    position: sticky;
    top: 0;
    z-index: 100;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
`;
const Logo = styled(Link)`
    color: #fff;
    text-decoration: none;
    font-size: 1.25rem;
    font-weight: 600;
    letter-spacing: -0.5px;
`;
const Wrapper = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.875rem 0;
`;
const StyledNav = styled.nav`
    display: flex;
    gap: 0.375rem;
    align-items: center;
    background: rgba(80, 80, 80, 0.3);
    border-radius: 2rem;
    padding: 0.25rem;
`;
const NavLink = styled(Link)`
    color: rgba(255, 255, 255, 0.7);
    text-decoration: none;
    padding: 0.5rem 1rem;
    border-radius: 1.5rem;
    font-size: 0.875rem;
    font-weight: 500;
    transition: all 0.2s;
    &:hover {
        color: #fff;
        background: rgba(255, 255, 255, 0.1);
    }
`;
const CartLink = styled(Link)`
    color: #fff;
    text-decoration: none;
    padding: 0.5rem 1.25rem;
    border-radius: 1.5rem;
    font-size: 0.875rem;
    font-weight: 500;
    background: rgba(85, 66, 246, 0.8);
    display: inline-flex;
    align-items: center;
    gap: 0.375rem;
    transition: all 0.2s;
    &:hover {
        background: rgba(85, 66, 246, 1);
    }
    svg {
        width: 1rem;
        height: 1rem;
    }
`;

export default function Header() {
    const { cartProducts } = useContext(CartContext);
    const { favorites } = useContext(FavoritesContext);
    return (
        <StyledHeader>
            <Center>
                <Wrapper>
                    <Logo href={'/'}>Ecommerce</Logo>
                    <StyledNav>
                        <NavLink href={'/'}>Home</NavLink>
                        <NavLink href={'/products'}>All Products</NavLink>
                        <NavLink href={'/categories'}>Categories</NavLink>
                        <NavLink href={'/favorites'}>
                            Salvos{favorites.length > 0 ? ` (${favorites.length})` : ''}
                        </NavLink>
                        <NavLink href={'/account'}>Account</NavLink>
                        <CartLink href={'/cart'}>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M2.25 2.25a.75.75 0 000 1.5h1.386c.17 0 .318.114.362.278l2.558 9.592a3.752 3.752 0 00-2.806 3.63c0 .414.336.75.75.75h15.75a.75.75 0 000-1.5H5.378A2.25 2.25 0 017.5 15h11.218a.75.75 0 00.674-.421 60.358 60.358 0 002.96-7.228.75.75 0 00-.525-.965A60.864 60.864 0 005.68 4.509l-.232-.867A1.875 1.875 0 003.636 2.25H2.25zM3.75 20.25a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0zM16.5 20.25a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0z" />
                            </svg>
                            Cart ({cartProducts.length})
                        </CartLink>
                    </StyledNav>
                </Wrapper>
            </Center>
        </StyledHeader>
    )
}
