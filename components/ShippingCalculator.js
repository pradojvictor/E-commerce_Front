import { useState } from "react";
import styles from "./ShippingCalculator.module.css";

const shippingOptions = [
  { name: "Sedex", days: "2-3 dias úteis", price: "R$ 24,90" },
  { name: "PAC", days: "5-8 dias úteis", price: "R$ 15,90" },
  { name: "Frete Grátis", days: "10-15 dias úteis", price: "Grátis", free: true },
];

export default function ShippingCalculator() {
  const [cep, setCep] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [selected, setSelected] = useState(2);

  function handleCalc(e) {
    e.preventDefault();
    if (cep.length >= 5) setShowResults(true);
  }

  return (
    <div className={styles.card}>
      <h4 className={styles.title}>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
          <path d="M3.375 4.5C2.339 4.5 1.5 5.34 1.5 6.375V13.5h1.218c.26-1.691 1.724-3 3.532-3 1.808 0 3.271 1.309 3.532 3h4.436c.26-1.691 1.724-3 3.532-3 1.808 0 3.271 1.309 3.532 3H22.5V9.832a3.375 3.375 0 00-.988-2.386l-1.46-1.46a3.375 3.375 0 00-2.386-.988H16.5V4.5h-13.125zM6.25 15.5a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5zm11.5 0a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5z" />
        </svg>
        Calcular Frete
      </h4>
      <form onSubmit={handleCalc}>
        <div className={styles.row}>
          <input
            className={styles.input}
            placeholder="Digite seu CEP"
            value={cep}
            onChange={e => setCep(e.target.value.replace(/\D/g, '').slice(0, 8))}
            maxLength={9}
          />
          <button className={styles.calcBtn} type="submit">Calcular</button>
        </div>
      </form>
      {showResults && (
        <div className={styles.results}>
          {shippingOptions.map((opt, i) => (
            <div key={i} className={`${styles.option} ${selected === i ? styles.optionSelected : ''}`} onClick={() => setSelected(i)}>
              <div>
                <div className={styles.optionName}>{opt.name}</div>
                <div className={styles.optionDays}>{opt.days}</div>
              </div>
              <div className={`${styles.optionPrice} ${opt.free ? styles.optionPriceFree : ''}`}>{opt.price}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
