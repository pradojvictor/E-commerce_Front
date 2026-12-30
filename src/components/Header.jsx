import { Link } from "react-router-dom";
import Center from "./Center";
import { useContext } from "react";
import { CartContext } from "../contexts/CartContext";
import { FavoritesContext } from "../contexts/FavoritesContext";
import styles from "./Header.module.css";

export default function Header() {
  const { cartProducts } = useContext(CartContext);
  const { favorites } = useContext(FavoritesContext);
  return (
    <header className={styles.header}>
      <Center>
        <div className={styles.wrapper}>
          <Link to="/" className={styles.logo}>Ecommerce</Link>
          <nav className={styles.nav}>
            <Link to="/" className={styles.navLink}>Home</Link>
            <Link to="/products" className={styles.navLink}>Produtos</Link>
            <Link to="/categories" className={styles.navLink}>Categorias</Link>
            <Link to="/favorites" className={styles.navLink}>
              Salvos{favorites.length > 0 ? ` (${favorites.length})` : ''}
            </Link>
            <Link to="/account" className={styles.navLink}>Conta</Link>
            <Link to="/cart" className={styles.cartLink}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                <path d="M2.25 2.25a.75.75 0 000 1.5h1.386c.17 0 .318.114.362.278l2.558 9.592a3.752 3.752 0 00-2.806 3.63c0 .414.336.75.75.75h15.75a.75.75 0 000-1.5H5.378A2.25 2.25 0 017.5 15h11.218a.75.75 0 00.674-.421 60.358 60.358 0 002.96-7.228.75.75 0 00-.525-.965A60.864 60.864 0 005.68 4.509l-.232-.867A1.875 1.875 0 003.636 2.25H2.25zM3.75 20.25a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0zM16.5 20.25a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0z" />
              </svg>
              Carrinho ({cartProducts.length})
            </Link>
          </nav>
        </div>
      </Center>
    </header>
  );
}
