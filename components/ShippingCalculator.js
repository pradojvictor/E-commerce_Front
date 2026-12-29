import { styled } from "styled-components";
import { useState } from "react";

const Card = styled.div`
  background: #fff;
  border-radius: 0.75rem;
  padding: 1.25rem;
  box-shadow: 0 1px 4px rgba(0,0,0,0.06);
  margin-top: 1rem;
`;

const Title = styled.h4`
  font-size: 0.9rem;
  margin: 0 0 0.75rem;
  color: #1E1E1E;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  svg { width: 1rem; height: 1rem; color: #B88A3B; }
`;

const Row = styled.div`
  display: flex;
  gap: 0.5rem;
`;

const Input = styled.input`
  flex: 1;
  padding: 0.5rem 0.75rem;
  border: 1px solid #ddd;
  border-radius: 0.5rem;
  font-size: 0.85rem;
  outline: none;
  transition: border-color 0.2s;
  &:focus { border-color: #B88A3B; }
  &::placeholder { color: #bbb; }
`;

const CalcBtn = styled.button`
  padding: 0.5rem 1rem;
  background: #B88A3B;
  color: #fff;
  border: none;
  border-radius: 0.5rem;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
  white-space: nowrap;
  &:hover { background: #4432d6; }
`;

const Results = styled.div`
  margin-top: 0.75rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const Option = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.625rem 0.75rem;
  border-radius: 0.5rem;
  background: ${props => props.$selected ? 'rgba(85, 66, 246, 0.06)' : '#f8f8f8'};
  border: 1px solid ${props => props.$selected ? 'rgba(85, 66, 246, 0.3)' : 'transparent'};
  cursor: pointer;
  transition: all 0.2s;
  &:hover { background: rgba(85, 66, 246, 0.06); }
`;

const OptionInfo = styled.div``;

const OptionName = styled.div`
  font-size: 0.8rem;
  font-weight: 600;
  color: #1E1E1E;
`;

const OptionDays = styled.div`
  font-size: 0.7rem;
  color: #66615A;
  margin-top: 0.125rem;
`;

const OptionPrice = styled.div`
  font-size: 0.85rem;
  font-weight: 700;
  color: ${props => props.$free ? '#22c55e' : '#111'};
`;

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
    <Card>
      <Title>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
          <path d="M3.375 4.5C2.339 4.5 1.5 5.34 1.5 6.375V13.5h1.218c.26-1.691 1.724-3 3.532-3 1.808 0 3.271 1.309 3.532 3h4.436c.26-1.691 1.724-3 3.532-3 1.808 0 3.271 1.309 3.532 3H22.5V9.832a3.375 3.375 0 00-.988-2.386l-1.46-1.46a3.375 3.375 0 00-2.386-.988H16.5V4.5h-13.125zM6.25 15.5a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5zm11.5 0a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5z" />
        </svg>
        Calcular Frete
      </Title>
      <form onSubmit={handleCalc}>
        <Row>
          <Input
            placeholder="Digite seu CEP"
            value={cep}
            onChange={e => setCep(e.target.value.replace(/\D/g, '').slice(0, 8))}
            maxLength={9}
          />
          <CalcBtn type="submit">Calcular</CalcBtn>
        </Row>
      </form>
      {showResults && (
        <Results>
          {shippingOptions.map((opt, i) => (
            <Option key={i} $selected={selected === i} onClick={() => setSelected(i)}>
              <OptionInfo>
                <OptionName>{opt.name}</OptionName>
                <OptionDays>{opt.days}</OptionDays>
              </OptionInfo>
              <OptionPrice $free={opt.free}>{opt.price}</OptionPrice>
            </Option>
          ))}
        </Results>
      )}
    </Card>
  );
}
