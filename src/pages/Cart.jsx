import Header from "../components/Header";
import Center from "../components/Center";
import Footer from "../components/Footer";
import { useContext, useEffect, useState } from "react";
import { CartContext } from "../contexts/CartContext";
import { FavoritesContext } from "../contexts/FavoritesContext";
import ShippingCalculator from "../components/ShippingCalculator";
import styles from "./cart.module.css";

export default function Cart() {
  const { cartProducts, addProduct, removeProduct, clearCart } = useContext(CartContext);
  const { favorites } = useContext(FavoritesContext);
  const [products, setProducts] = useState([]);
  const [favProducts, setFavProducts] = useState([]);

  useEffect(() => {
    if (cartProducts.length > 0) {
      const uniqueIds = [...new Set(cartProducts)];
      fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: uniqueIds }),
      }).then(r => r.json()).then(setProducts);
    } else {
      setProducts([]);
    }
  }, [cartProducts]);

  useEffect(() => {
    if (favorites.length > 0) {
      fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: favorites }),
      }).then(r => r.json()).then(setFavProducts);
    } else {
      setFavProducts([]);
    }
  }, [favorites]);

  let total = 0;
  for (const productId of cartProducts) {
    const p = products.find((p) => p._id === productId);
    if (p) total += p.price;
  }

  return (
    <>
      <Header />
      <Center>
        <h1 style={{ fontSize: '1.75rem', margin: '2rem 0 0', color: '#1E1E1E' }}>Carrinho</h1>
        <div className={styles.pageLayout}>
          <div>
            {!cartProducts?.length ? (
              <div className={styles.box}>
                <div className={styles.emptyCart}>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
                  </svg>
                  <h3>Seu carrinho está vazio</h3>
                  <p>Adicione produtos para começar a comprar.</p>
                </div>
              </div>
            ) : (
              <>
                <div className={styles.box}>
                  <table className={styles.table}>
                    <thead>
                      <tr>
                        <th>Produto</th>
                        <th>Qtd</th>
                        <th>Preço</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.map((product) => {
                        const quantity = cartProducts.filter((id) => id === product._id).length;
                        return (
                          <tr key={product._id}>
                            <td className={styles.productInfoCell}>
                              <div className={styles.productImageBox}>
                                {product.images?.[0] ? (
                                  <img src={product.images[0]} alt={product.title} />
                                ) : (
                                  <img src="https://via.placeholder.com/60x60?text=?" alt={product.title} />
                                )}
                              </div>
                              <span className={styles.productName}>{product.title}</span>
                            </td>
                            <td>
                              <button className={styles.qtyBtn} onClick={() => removeProduct(product._id)}>-</button>
                              <span className={styles.quantityLabel}>{quantity}</span>
                              <button className={styles.qtyBtn} onClick={() => addProduct(product._id)}>+</button>
                            </td>
                            <td style={{ fontWeight: 600 }}>
                              R$ {(product.price * quantity).toLocaleString("pt-BR")}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                  <div className={styles.totalRow}>
                    <span className={styles.totalLabel}>Total</span>
                    <span className={styles.totalValue}>R$ {total.toLocaleString("pt-BR")}</span>
                  </div>
                  <div className={styles.actionRow}>
                    <button className={styles.checkoutBtn}>Finalizar Compra</button>
                    <button className={styles.clearBtn} onClick={clearCart}>Limpar</button>
                  </div>
                </div>
                <ShippingCalculator />
              </>
            )}
          </div>
          <div>
            <div className={styles.sidebarBox}>
              <h3 className={styles.sidebarTitle}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
                </svg>
                Seus Favoritos
              </h3>
              {!favProducts.length ? (
                <div className={styles.emptySidebar}>Nenhum favorito salvo</div>
              ) : (
                favProducts.map(p => (
                  <div className={styles.favItem} key={p._id}>
                    <div className={styles.favImg}>
                      {p.images?.[0] ? <img src={p.images[0]} alt={p.title} /> : null}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div className={styles.favName}>{p.title}</div>
                      <div className={styles.favPrice}>R$ {p.price.toLocaleString("pt-BR")}</div>
                    </div>
                    <button className={styles.favAddBtn} onClick={() => addProduct(p._id)} title="Adicionar ao carrinho">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                        <path fillRule="evenodd" d="M12 3.75a.75.75 0 01.75.75v6.75h6.75a.75.75 0 010 1.5h-6.75v6.75a.75.75 0 01-1.5 0v-6.75H4.5a.75.75 0 010-1.5h6.75V4.5a.75.75 0 01.75-.75z" clipRule="evenodd" />
                      </svg>
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </Center>
      <Footer />
    </>
  );
}
