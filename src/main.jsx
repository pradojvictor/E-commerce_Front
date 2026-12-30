import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { CartContextProvider } from './contexts/CartContext';
import { FavoritesContextProvider } from './contexts/FavoritesContext';
import './styles/global.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <CartContextProvider>
      <FavoritesContextProvider>
        <App />
      </FavoritesContextProvider>
    </CartContextProvider>
  </BrowserRouter>
);
