import { useState, useEffect, useContext } from "react";
import { useParams } from "react-router-dom";
import Header from "../components/Header";
import Center from "../components/Center";
import Footer from "../components/Footer";
import Button from "../components/Button";
import { CartContext } from "../contexts/CartContext";
import styles from "./products/productDetail.module.css";

export default function ProductDetail() {
  const { id } = useParams();
  const { addProduct } = useContext(CartContext);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/products/${id}`).then(r => r.json()).then(p => {
      setProduct(p);
      setLoading(false);
    });
  }, [id]);

  if (loading) return <div style={{ background: '#FAF8F5', minHeight: '100vh' }}><Header /></div>;

  if (!product) {
    return (
      <>
        <Header />
        <Center>
          <h1 style={{ color: '#1E1E1E' }}>Produto não encontrado</h1>
        </Center>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <Center>
        <div className={styles.colWrapper}>
          <div className={styles.whiteBox}>
            {product.images?.[0] ? (
              <img src={product.images[0]} alt={product.title} />
            ) : (
              <img src="https://via.placeholder.com/400x300?text=Sem+Foto" alt={product.title} />
            )}
          </div>
          <div>
            <h1 style={{ color: '#1E1E1E' }}>{product.title}</h1>
            <p style={{ color: '#66615A' }}>{product.description}</p>
            <div className={styles.priceRow}>
              <span className={styles.price}>R$ {product.price.toLocaleString("pt-BR")}</span>
              <Button primary={1} onClick={() => addProduct(product._id)}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                  <path d="M2.25 2.25a.75.75 0 000 1.5h1.386c.17 0 .318.114.362.278l2.558 9.592a3.752 3.752 0 00-2.806 3.63c0 .414.336.75.75.75h15.75a.75.75 0 000-1.5H5.378A2.25 2.25 0 017.5 15h11.218a.75.75 0 00.674-.421 60.358 60.358 0 002.96-7.228.75.75 0 00-.525-.965A60.864 60.864 0 005.68 4.509l-.232-.867A1.875 1.875 0 003.636 2.25H2.25zM3.75 20.25a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0zM16.5 20.25a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0z" />
                </svg>
                Adicionar
              </Button>
            </div>
          </div>
        </div>
      </Center>
      <Footer />
    </>
  );
}
