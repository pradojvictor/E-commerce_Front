import Header from "@/components/Header";
import Center from "@/components/Center";
import Footer from "@/components/Footer";
import ProductBox from "@/components/ProductBox";
import ProductModal from "@/components/ProductModal";
import { styled } from "styled-components";
import { useContext, useEffect, useState } from "react";
import { FavoritesContext } from "@/components/FavoritesContext";
import axios from "axios";

const Title = styled.h1`
  font-size: 1.75rem;
  margin: 2rem 0 0.5rem 0;
  color: #1E1E1E;
`;

const Subtitle = styled.p`
  color: #66615A;
  margin: 0 0 2rem 0;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
  padding-bottom: 3rem;
  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 4rem 0;
  color: #aaa;
  svg {
    width: 4rem;
    height: 4rem;
    margin-bottom: 1rem;
    color: #ddd;
  }
  h3 {
    color: #66615A;
    margin: 0 0 0.5rem 0;
  }
  p {
    font-size: 0.9rem;
  }
`;

export default function FavoritesPage() {
  const { favorites } = useContext(FavoritesContext);
  const [products, setProducts] = useState([]);
  const [modalProduct, setModalProduct] = useState(null);

  useEffect(() => {
    if (favorites.length > 0) {
      axios.post("/api/cart", { ids: favorites }).then(res => setProducts(res.data));
    } else {
      setProducts([]);
    }
  }, [favorites]);

  return (
    <>
      <Header />
      <Center>
        <Title>Meus Favoritos</Title>
        <Subtitle>{favorites.length} {favorites.length === 1 ? 'item salvo' : 'itens salvos'}</Subtitle>
        {!favorites.length ? (
          <EmptyState>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
            </svg>
            <h3>Nenhum favorito ainda</h3>
            <p>Clique no coração dos produtos para adicioná-los aqui.</p>
          </EmptyState>
        ) : (
          <Grid>
            {products.map(p => (
              <ProductBox key={p._id} {...p} onProductClick={setModalProduct} />
            ))}
          </Grid>
        )}
      </Center>
      <Footer />
      {modalProduct && (
        <ProductModal product={modalProduct} onClose={() => setModalProduct(null)} />
      )}
    </>
  );
}
