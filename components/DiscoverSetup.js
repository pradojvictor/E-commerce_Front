import { useState } from "react";
import styles from "./DiscoverSetup.module.css";

const setups = [
  {
    name: "Setup Apple Pro",
    products: [
      { title: "MacBook Pro" },
      { title: "AirPods Pro" },
      { title: "Apple Watch" },
      { title: "iPad Air" },
      { title: "MagSafe" },
    ],
  },
  {
    name: "Setup Samsung",
    products: [
      { title: "Galaxy S24 Ultra" },
      { title: "Galaxy Tab S9" },
      { title: "Galaxy Watch 6" },
      { title: "JBL Tune" },
      { title: "AirTag" },
    ],
  },
];

export default function DiscoverSetup({ allProducts, onProductClick }) {
  const [collapsed, setCollapsed] = useState(false);
  const [liked, setLiked] = useState(false);
  const [setupIndex, setSetupIndex] = useState(0);

  if (!allProducts?.length) return null;

  const setup = setups[setupIndex];
  const matchedProducts = setup.products.map(sp => {
    const found = allProducts.find(p =>
      p.title.toLowerCase().includes(sp.title.toLowerCase().split(" ")[0].toLowerCase())
    );
    return found || null;
  }).filter(Boolean);

  const displayProducts = matchedProducts.slice(0, 5);

  return (
    <div className={`${styles.floatingBar} ${collapsed ? styles.floatingBarCollapsed : ''}`}>
      <button className={`${styles.toggleBtn} ${collapsed ? styles.toggleBtnCollapsed : ''}`} onClick={() => setCollapsed(prev => !prev)}>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
          {collapsed ? (
            <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
          ) : (
            <path fillRule="evenodd" d="M5.47 5.47a.75.75 0 011.06 0L12 10.94l5.47-5.47a.75.75 0 111.06 1.06L13.06 12l5.47 5.47a.75.75 0 11-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 01-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 010-1.06z" clipRule="evenodd" />
          )}
        </svg>
      </button>
      {collapsed && (
        <span className={styles.collapsedLabel}>Sugestões para você</span>
      )}
      <div className={`${styles.content} ${collapsed ? styles.contentCollapsed : ''}`}>
        <div className={styles.topRow}>
          {displayProducts.map((product, i) => (
            <div key={i} className={styles.thumb} onClick={() => onProductClick?.(product)}>
              {product.images?.[0] ? (
                <img src={product.images[0]} alt={product.title} />
              ) : (
                <div style={{ fontSize: '0.6rem', color: '#888', textAlign: 'center', padding: '0.25rem' }}>
                  {product.title}
                </div>
              )}
            </div>
          ))}
          <button className={`${styles.favButton} ${liked ? styles.favButtonLiked : ''}`} onClick={() => setLiked(!liked)}>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
            </svg>
          </button>
        </div>
        <div className={styles.bottomRow}>
          <button className={styles.actionButton} onClick={() => { if (displayProducts[0]) onProductClick?.(displayProducts[0]); }}>
            Sugestões para você
          </button>
          <button className={styles.actionButton} onClick={() => setSetupIndex((prev) => (prev + 1) % setups.length)}>
            Outras sugestões
          </button>
        </div>
      </div>
    </div>
  );
}
