import styles from "./BrandsMarquee.module.css";

const brands = [
  "Apple", "Samsung", "Sony", "Dell", "Xiaomi", "JBL",
  "Bose", "LG", "Lenovo", "Microsoft", "Google", "Asus",
];

export default function BrandsMarquee() {
  const doubled = [...brands, ...brands];
  return (
    <div className={styles.marqueeWrapper}>
      <div className={styles.marqueeTrack}>
        {doubled.map((brand, i) => (
          <div key={i} className={styles.brandItem}>{brand}</div>
        ))}
      </div>
    </div>
  );
}
