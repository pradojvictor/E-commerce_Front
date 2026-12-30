import Header from "@/components/Header";
import Center from "@/components/Center";
import Footer from "@/components/Footer";
import { useState } from "react";
import styles from "./account.module.css";

export default function AccountPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [loggedIn, setLoggedIn] = useState(false);

  function handleLogin(e) {
    e.preventDefault();
    setLoggedIn(true);
  }

  if (loggedIn) {
    return (
      <div className={styles.pageWrapper}>
        <Header />
        <Center>
          <h1 className={styles.title}>Minha Conta</h1>
          <div className={styles.accountGrid}>
            <div className={styles.loggedInCard}>
              <div className={styles.avatar}>JP</div>
              <h2 className={styles.userName}>João Prado</h2>
              <p className={styles.userEmail}>joao.prado@email.com</p>
              <button className={styles.logoutBtn} onClick={() => setLoggedIn(false)}>Sair da conta</button>
            </div>
            <div className={styles.card}>
              <h2 className={styles.cardTitle}>Meus Pedidos</h2>
              <p className={styles.cardSubtitle}>Você ainda não tem pedidos.</p>
              <div style={{ color: '#aaa', fontSize: '0.9rem', textAlign: 'center', padding: '2rem 0' }}>
                Seus pedidos aparecerão aqui.
              </div>
            </div>
          </div>
        </Center>
        <Footer />
      </div>
    );
  }

  return (
    <div className={styles.pageWrapper}>
      <Header />
      <Center>
        <h1 className={styles.title}>Minha Conta</h1>
        <div className={styles.accountGrid}>
          <div className={styles.welcomeCard}>
            <h2 className={styles.welcomeTitle}>{isLogin ? 'Bem-vindo de volta!' : 'Crie sua conta'}</h2>
            <p className={styles.welcomeText}>
              {isLogin
                ? 'Faça login para acessar seus pedidos, lista de desejos e configurações da sua conta.'
                : 'Cadastre-se para aproveitar ofertas exclusivas, acompanhar seus pedidos e muito mais.'}
            </p>
            <ul className={styles.featureList}>
              {['Acompanhe seus pedidos em tempo real', 'Ofertas exclusivas para membros', 'Lista de desejos personalizada', 'Frete grátis no primeiro pedido'].map((text, i) => (
                <li key={i} className={styles.featureItem}>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  {text}
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.card}>
            <h2 className={styles.cardTitle}>{isLogin ? 'Entrar' : 'Criar conta'}</h2>
            <p className={styles.cardSubtitle}>{isLogin ? 'Entre com suas credenciais' : 'Preencha os dados abaixo'}</p>

            <div className={styles.demoHint}>Dados de demonstração preenchidos — clique em &quot;Entrar&quot;</div>

            <button className={styles.googleButton} onClick={handleLogin}>
              <svg width="20" height="20" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Continuar com Google
            </button>

            <div className={styles.divider}>ou</div>

            <form onSubmit={handleLogin}>
              {!isLogin && (
                <div className={styles.formGroup}>
                  <label className={styles.label}>Nome completo</label>
                  <input className={styles.input} type="text" defaultValue="João Prado" />
                </div>
              )}
              <div className={styles.formGroup}>
                <label className={styles.label}>E-mail</label>
                <input className={styles.input} type="email" defaultValue="joao.prado@email.com" />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>Senha</label>
                <input className={styles.input} type="password" defaultValue="demo123456" />
              </div>
              <button className={styles.submitButton} type="submit">{isLogin ? 'Entrar' : 'Criar conta'}</button>
            </form>

            <p style={{ textAlign: 'center', marginTop: '1.5rem', color: '#666', fontSize: '0.9rem' }}>
              {isLogin ? 'Não tem uma conta? ' : 'Já tem uma conta? '}
              <span className={styles.switchLink} onClick={() => setIsLogin(!isLogin)}>
                {isLogin ? 'Cadastre-se' : 'Faça login'}
              </span>
            </p>
          </div>
        </div>
      </Center>
      <Footer />
    </div>
  );
}
