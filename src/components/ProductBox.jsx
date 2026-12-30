import { useContext } from "react";
import { CartContext } from "../contexts/CartContext";
import { FavoritesContext } from "../contexts/FavoritesContext";
import styles from "./ProductBox.module.css";

export default function ProductBox({ _id, title, description, price, images, properties, category, onProductClick }) {
  const { addProduct } = useContext(CartContext);
  const { toggleFavorite, isFavorite } = useContext(FavoritesContext);
  const installment = Math.ceil(price / 12);
  const fav = isFavorite(_id);

  function handleClick() {
    if (onProductClick) {
      onProductClick({ _id, title, description, price, images, properties, category });
    }
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.whiteBox} onClick={handleClick}>
        <button className={`${styles.favBtn} ${fav ? styles.favBtnActive : ''}`} onClick={(e) => { e.stopPropagation(); toggleFavorite(_id); }}>
          <svg xmlns="http://www.w3.org/2000/svg" fill={fav ? "currentColor" : "none"} viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
          </svg>
        </button>
        {images?.[0] ? (
          <img src={images[0]} alt={title} />
        ) : (
          <img src="https://via.placeholder.com/150x100?text=Sem+Foto" alt={title} />
        )}
      </div>
      <div className={styles.infoBox}>
        <div className={styles.title} onClick={handleClick}>{title}</div>
        <div className={styles.priceRow}>
          <div>
            <div className={styles.price}>R$ {price.toLocaleString("pt-BR")}</div>
            <div className={styles.installment}>12x R$ {installment.toLocaleString("pt-BR")}</div>
          </div>
          <button className={styles.cartBtn} onClick={(e) => { e.stopPropagation(); addProduct(_id); }}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
              <path d="M2.25 2.25a.75.75 0 000 1.5h1.386c.17 0 .318.114.362.278l2.558 9.592a3.752 3.752 0 00-2.806 3.63c0 .414.336.75.75.75h15.75a.75.75 0 000-1.5H5.378A2.25 2.25 0 017.5 15h11.218a.75.75 0 00.674-.421 60.358 60.358 0 002.96-7.228.75.75 0 00-.525-.965A60.864 60.864 0 005.68 4.509l-.232-.867A1.875 1.875 0 003.636 2.25H2.25zM3.75 20.25a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0zM16.5 20.25a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
