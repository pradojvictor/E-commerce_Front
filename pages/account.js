import Header from "@/components/Header";
import Center from "@/components/Center";
import Footer from "@/components/Footer";
import { styled } from "styled-components";
import { useState } from "react";

const PageWrapper = styled.div`
  min-height: 100vh;
  background: #fafafa;
`;

const AccountGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  margin-top: 2rem;
  padding-bottom: 3rem;
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.div`
  background: #fff;
  border-radius: 12px;
  padding: 2.5rem;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
`;

const CardTitle = styled.h2`
  font-size: 1.5rem;
  margin: 0 0 0.5rem 0;
  color: #1E1E1E;
`;

const CardSubtitle = styled.p`
  color: #66615A;
  font-size: 0.9rem;
  margin: 0 0 1.5rem 0;
`;

const FormGroup = styled.div`
  margin-bottom: 1rem;
`;

const Label = styled.label`
  display: block;
  font-size: 0.85rem;
  color: #66615A;
  margin-bottom: 0.375rem;
  font-weight: 500;
`;

const Input = styled.input`
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 0.95rem;
  outline: none;
  box-sizing: border-box;
  transition: border-color 0.2s;
  &:focus {
    border-color: #B88A3B;
  }
`;

const SubmitButton = styled.button`
  width: 100%;
  padding: 0.875rem;
  background: #B88A3B;
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  margin-top: 0.5rem;
  transition: background 0.2s;
  &:hover {
    background: #4432d6;
  }
`;

const GoogleButton = styled.button`
  width: 100%;
  padding: 0.875rem;
  background: #fff;
  color: #1E1E1E;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 0.95rem;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
  transition: background 0.2s, box-shadow 0.2s;
  &:hover {
    background: #f8f8f8;
    box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  }
`;

const Divider = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
  color: #aaa;
  font-size: 0.85rem;
  &::before, &::after {
    content: '';
    flex: 1;
    height: 1px;
    background: #eee;
  }
`;

const SwitchLink = styled.span`
  color: #B88A3B;
  cursor: pointer;
  font-weight: 500;
  &:hover {
    text-decoration: underline;
  }
`;

const Title = styled.h1`
  font-size: 1.75rem;
  margin: 2rem 0 0 0;
`;

const WelcomeCard = styled.div`
  background: linear-gradient(135deg, #B88A3B 0%, #9C722B 100%);
  border-radius: 12px;
  padding: 2.5rem;
  color: #fff;
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

const WelcomeTitle = styled.h2`
  font-size: 2rem;
  margin: 0 0 1rem 0;
`;

const WelcomeText = styled.p`
  font-size: 1rem;
  line-height: 1.6;
  opacity: 0.9;
  margin: 0 0 1.5rem 0;
`;

const FeatureList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const FeatureItem = styled.li`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem 0;
  font-size: 0.95rem;
  opacity: 0.9;
  svg {
    width: 1.25rem;
    height: 1.25rem;
    flex-shrink: 0;
  }
`;

const LoggedInCard = styled.div`
  background: #fff;
  border-radius: 12px;
  padding: 2.5rem;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
  text-align: center;
`;

const Avatar = styled.div`
  width: 5rem;
  height: 5rem;
  border-radius: 50%;
  background: linear-gradient(135deg, #B88A3B, #9C722B);
  color: #fff;
  font-size: 2rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1rem;
`;

const UserName = styled.h2`
  margin: 0 0 0.25rem;
  color: #1E1E1E;
`;

const UserEmail = styled.p`
  color: #66615A;
  font-size: 0.9rem;
  margin: 0 0 2rem;
`;

const LogoutBtn = styled.button`
  padding: 0.75rem 2rem;
  background: #fff;
  color: #66615A;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.2s;
  &:hover {
    border-color: #ff4b6e;
    color: #ff4b6e;
  }
`;

const DemoHint = styled.div`
  background: rgba(85, 66, 246, 0.06);
  border: 1px solid rgba(85, 66, 246, 0.15);
  border-radius: 8px;
  padding: 0.75rem 1rem;
  margin-bottom: 1rem;
  font-size: 0.8rem;
  color: #B88A3B;
  text-align: center;
`;

export default function AccountPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [loggedIn, setLoggedIn] = useState(false);

  function handleLogin(e) {
    e.preventDefault();
    setLoggedIn(true);
  }

  if (loggedIn) {
    return (
      <PageWrapper>
        <Header />
        <Center>
          <Title>Minha Conta</Title>
          <AccountGrid>
            <LoggedInCard>
              <Avatar>JP</Avatar>
              <UserName>João Prado</UserName>
              <UserEmail>joao.prado@email.com</UserEmail>
              <LogoutBtn onClick={() => setLoggedIn(false)}>Sair da conta</LogoutBtn>
            </LoggedInCard>
            <Card>
              <CardTitle>Meus Pedidos</CardTitle>
              <CardSubtitle>Você ainda não tem pedidos.</CardSubtitle>
              <div style={{ color: '#aaa', fontSize: '0.9rem', textAlign: 'center', padding: '2rem 0' }}>
                Seus pedidos aparecerão aqui.
              </div>
            </Card>
          </AccountGrid>
        </Center>
        <Footer />
      </PageWrapper>
    );
  }

  return (
    <PageWrapper>
      <Header />
      <Center>
        <Title>Minha Conta</Title>
        <AccountGrid>
          <WelcomeCard>
            <WelcomeTitle>{isLogin ? 'Bem-vindo de volta!' : 'Crie sua conta'}</WelcomeTitle>
            <WelcomeText>
              {isLogin
                ? 'Faça login para acessar seus pedidos, lista de desejos e configurações da sua conta.'
                : 'Cadastre-se para aproveitar ofertas exclusivas, acompanhar seus pedidos e muito mais.'}
            </WelcomeText>
            <FeatureList>
              <FeatureItem>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
                Acompanhe seus pedidos em tempo real
              </FeatureItem>
              <FeatureItem>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
                Ofertas exclusivas para membros
              </FeatureItem>
              <FeatureItem>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
                Lista de desejos personalizada
              </FeatureItem>
              <FeatureItem>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
                Frete grátis no primeiro pedido
              </FeatureItem>
            </FeatureList>
          </WelcomeCard>

          <Card>
            <CardTitle>{isLogin ? 'Entrar' : 'Criar conta'}</CardTitle>
            <CardSubtitle>
              {isLogin ? 'Entre com suas credenciais' : 'Preencha os dados abaixo'}
            </CardSubtitle>

            <DemoHint>Dados de demonstração preenchidos — clique em "Entrar"</DemoHint>

            <GoogleButton onClick={handleLogin}>
              <svg width="20" height="20" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Continuar com Google
            </GoogleButton>

            <Divider>ou</Divider>

            <form onSubmit={handleLogin}>
              {!isLogin && (
                <FormGroup>
                  <Label>Nome completo</Label>
                  <Input type="text" defaultValue="João Prado" />
                </FormGroup>
              )}
              <FormGroup>
                <Label>E-mail</Label>
                <Input type="email" defaultValue="joao.prado@email.com" />
              </FormGroup>
              <FormGroup>
                <Label>Senha</Label>
                <Input type="password" defaultValue="demo123456" />
              </FormGroup>

              <SubmitButton type="submit">{isLogin ? 'Entrar' : 'Criar conta'}</SubmitButton>
            </form>

            <p style={{ textAlign: 'center', marginTop: '1.5rem', color: '#666', fontSize: '0.9rem' }}>
              {isLogin ? 'Não tem uma conta? ' : 'Já tem uma conta? '}
              <SwitchLink onClick={() => setIsLogin(!isLogin)}>
                {isLogin ? 'Cadastre-se' : 'Faça login'}
              </SwitchLink>
            </p>
          </Card>
        </AccountGrid>
      </Center>
      <Footer />
    </PageWrapper>
  );
}
