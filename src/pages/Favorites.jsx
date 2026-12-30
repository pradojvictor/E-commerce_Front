import Header from "../components/Header";
import Center from "../components/Center";
import Footer from "../components/Footer";
import ProductBox from "../components/ProductBox";
import ProductModal from "../components/ProductModal";
import { useContext, useEffect, useState } from "react";
import { FavoritesContext } from "../contexts/FavoritesContext";
import styles from "./favorites.module.css";

export default function Favorites() {
  const { favorites } = useContext(FavoritesContext);
  const [products, setProducts] = useState([]);
  const [modalProduct, setModalProduct] = useState(null);

  useEffect(() => {
    if (favorites.length > 0) {
      fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: favorites }),
      }).then(res => res.json()).then(setProducts);
    } else {
      setProducts([]);
    }
  }, [favorites]);

  return (
    <>
      <Header />
      <Center>
        <h1 className={styles.title}>Meus Favoritos</h1>
        <p className={styles.subtitle}>{favorites.length} {favorites.length === 1 ? 'item salvo' : 'itens salvos'}</p>
        {!favorites.length ? (
          <div className={styles.emptyState}>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
            </svg>
            <h3>Nenhum favorito ainda</h3>
            <p>Clique no coração dos produtos para adicioná-los aqui.</p>
          </div>
        ) : (
          <div className={styles.grid}>
            {products.map(p => (
              <ProductBox key={p._id} {...p} onProductClick={setModalProduct} />
            ))}
          </div>
        )}
      </Center>
      <Footer />
      {modalProduct && (
        <ProductModal product={modalProduct} onClose={() => setModalProduct(null)} />
      )}
    </>
  );
}
