import { useContext, useState } from "react";
import { CartContext } from "../contexts/CartContext";
import styles from "./ProductModal.module.css";

export default function ProductModal({ product, onClose }) {
  const { addProduct } = useContext(CartContext);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);

  if (!product) return null;

  const productColors = {
    default: [
      { name: 'Preto', color: '#1a1a1a' },
      { name: 'Branco', color: '#f5f5f5' },
      { name: 'Prata', color: '#c0c0c0' },
    ],
    smartphone: [
      { name: 'Preto', color: '#1a1a1a' },
      { name: 'Branco', color: '#f5f5f5' },
      { name: 'Azul', color: '#2563eb' },
      { name: 'Roxo', color: '#7c3aed' },
    ],
    notebook: [
      { name: 'Cinza Espacial', color: '#4a4a4a' },
      { name: 'Prateado', color: '#c0c0c0' },
    ],
    fone: [
      { name: 'Preto', color: '#1a1a1a' },
      { name: 'Branco', color: '#f5f5f5' },
      { name: 'Azul', color: '#1d4ed8' },
    ],
  };

  const title = product.title?.toLowerCase() || '';
  let colors = productColors.default;
  if (title.includes('iphone') || title.includes('galaxy') || title.includes('pixel') || title.includes('motorola')) {
    colors = productColors.smartphone;
  } else if (title.includes('macbook') || title.includes('dell') || title.includes('lenovo')) {
    colors = productColors.notebook;
  } else if (title.includes('airpods') || title.includes('wh-') || title.includes('jbl') || title.includes('fone')) {
    colors = productColors.fone;
  }

  const installment = Math.ceil(product.price / 12);
  const isLightColor = (c) => ['#fff', '#f5f5f5', '#e0e0e0', '#c0c0c0', '#ffd700'].includes(c);

  return (
    <>
      <div className={styles.overlay} onClick={onClose} />
      <div className={styles.modalContainer}>
        <button className={styles.closeButton} onClick={onClose}>&#x2715;</button>

        <div className={styles.imageSection}>
          <div className={styles.mainImage}>
            {product.images?.[selectedImage] ? (
              <img src={product.images[selectedImage]} alt={product.title} />
            ) : (
              <img src="https://via.placeholder.com/400x300?text=Sem+Foto" alt={product.title} />
            )}
          </div>
          {product.images?.length > 1 && (
            <div className={styles.thumbnailRow}>
              {product.images.map((img, i) => (
                <div key={i} className={`${styles.thumbnail} ${i === selectedImage ? styles.thumbnailActive : ''}`} onClick={() => setSelectedImage(i)}>
                  <img src={img} alt={`${product.title} ${i + 1}`} />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className={styles.infoSection}>
          <span className={styles.badge}>Em estoque</span>
          <h1 className={styles.productTitle}>{product.title}</h1>
          <div className={styles.priceTag}>R$ {product.price.toLocaleString("pt-BR")}</div>
          <div className={styles.installment}>
            em até <strong>12x</strong> de <strong>R$ {installment.toLocaleString("pt-BR")}</strong> sem juros
          </div>

          <div className={styles.colorSelector}>
            <div className={styles.colorLabel}>Cor: <span>{colors[selectedColor]?.name}</span></div>
            <div className={styles.colorOptions}>
              {colors.map((c, i) => (
                <button
                  key={i}
                  className={`${styles.colorSwatch} ${i === selectedColor ? styles.colorSwatchSelected : ''}`}
                  style={{ background: c.color }}
                  onClick={() => setSelectedColor(i)}
                  title={c.name}
                >
                  {i === selectedColor && (
                    <span style={{
                      position: 'absolute', top: '50%', left: '50%',
                      transform: 'translate(-50%, -50%)',
                      color: isLightColor(c.color) ? '#333' : '#fff',
                      fontSize: '0.75rem', fontWeight: 'bold'
                    }}>&#10003;</span>
                  )}
                </button>
              ))}
            </div>
          </div>

          <p className={styles.description}>{product.description}</p>

          {product.properties && Object.keys(product.properties).length > 0 && (
            <>
              <h3 className={styles.specsTitle}>Especificações</h3>
              <div className={styles.specsGrid}>
                {Object.entries(product.properties).map(([key, value], i) => (
                  <div key={key} className={`${styles.specItem} ${i % 2 === 0 ? styles.specItemOdd : styles.specItemEven}`}>
                    <span className={styles.specLabel}>{key}</span>
                    <span className={styles.specValue}>{value}</span>
                  </div>
                ))}
              </div>
            </>
          )}

          <div className={styles.buttonRow}>
            <button className={styles.addToCartBtn} onClick={() => addProduct(product._id)}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" style={{width:'1.25rem',height:'1.25rem'}}>
                <path d="M2.25 2.25a.75.75 0 000 1.5h1.386c.17 0 .318.114.362.278l2.558 9.592a3.752 3.752 0 00-2.806 3.63c0 .414.336.75.75.75h15.75a.75.75 0 000-1.5H5.378A2.25 2.25 0 017.5 15h11.218a.75.75 0 00.674-.421 60.358 60.358 0 002.96-7.228.75.75 0 00-.525-.965A60.864 60.864 0 005.68 4.509l-.232-.867A1.875 1.875 0 003.636 2.25H2.25zM3.75 20.25a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0zM16.5 20.25a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0z" />
              </svg>
              Adicionar ao Carrinho
            </button>
            <button className={styles.buyNowBtn}>Comprar Agora</button>
          </div>

          <div className={styles.deliveryInfo}>
            <div className={styles.deliveryItem}>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
              </svg>
              Frete grátis para todo o Brasil
            </div>
            <div className={styles.deliveryItem}>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
              </svg>
              Garantia de 12 meses
            </div>
            <div className={styles.deliveryItem}>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182M2.985 19.644l3.181-3.183" />
              </svg>
              Troca grátis em até 30 dias
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
