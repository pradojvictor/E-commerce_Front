/* eslint-disable @next/next/no-img-element */
/* eslint-disable jsx-a11y/alt-text */
import { styled } from "styled-components";
import Center from "./Center";
import Button from "./Button";
import ButtonLink from "./ButtonLink";
import { useContext } from "react";
import { CartContext } from "./CartContext";

const Bg = styled.div`
    background: linear-gradient(135deg, #141414 0%, #1E1E1E 50%, #2a2520 100%);
    color: #FAF8F5;
    padding: 4rem 0;
    position: relative;
    overflow: hidden;
    &::before {
        content: '';
        position: absolute;
        top: -50%;
        right: -20%;
        width: 60%;
        height: 200%;
        background: radial-gradient(circle, rgba(184, 138, 59, 0.1) 0%, transparent 70%);
        pointer-events: none;
    }
`;
const Title = styled.h1`
    margin: 0;
    font-weight: 700;
    font-size: 3rem;
    letter-spacing: -1px;
    line-height: 1.1;
    color: #FAF8F5;
`;
const Desc = styled.p`
    color: #66615A;
    font-size: 0.9rem;
    line-height: 1.6;
    max-width: 28rem;
`;
const ColumnsWrapper = styled.div`
    display: grid;
    grid-template-columns: 1.1fr 0.9fr;
    gap: 2.5rem;
    img{
        max-width: 100%;
        filter: drop-shadow(0 20px 40px rgba(0, 0, 0, 0.3));
    }
`;
const Column = styled.div`
    display: flex;
    align-items: center;
`;
const ButtonsWrapper = styled.div`
    display: flex;
    gap: 0.75rem;
    margin-top: 2rem;
`;

export default function Featured({ product }) {
    const { addProduct } = useContext(CartContext);
    function addFeaturedToCart() {
        addProduct(product._id);
    }
    return (
        <Bg>
            <Center>
                <ColumnsWrapper>
                    <Column>
                        <div>
                            <Title>{product.title}</Title>
                            <Desc>{product.description}</Desc>
                            <ButtonsWrapper>
                                <ButtonLink href={'/products/' + product._id} $outline={1} $white={1} $size="lg">Saiba mais</ButtonLink>
                                <Button $primary={1} $size="lg" onClick={addFeaturedToCart}>
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                                        <path d="M2.25 2.25a.75.75 0 000 1.5h1.386c.17 0 .318.114.362.278l2.558 9.592a3.752 3.752 0 00-2.806 3.63c0 .414.336.75.75.75h15.75a.75.75 0 000-1.5H5.378A2.25 2.25 0 017.5 15h11.218a.75.75 0 00.674-.421 60.358 60.358 0 002.96-7.228.75.75 0 00-.525-.965A60.864 60.864 0 005.68 4.509l-.232-.867A1.875 1.875 0 003.636 2.25H2.25zM3.75 20.25a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0zM16.5 20.25a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0z" />
                                    </svg>
                                    Adicionar
                                </Button>
                            </ButtonsWrapper>
                        </div>
                    </Column>
                    <Column>
                        {product.images?.[0] ? (
                            <img src={product.images[0]} alt={product.title} />
                        ) : (
                            <img src="https://via.placeholder.com/400x300?text=Product" alt={product.title} />
                        )}
                    </Column>
                </ColumnsWrapper>

            </Center>
        </Bg>
    )
}
