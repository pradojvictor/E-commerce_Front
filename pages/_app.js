import '../style/global.css'
import { CartContextProvider } from "@/components/CartContext";
import { FavoritesContextProvider } from "@/components/FavoritesContext";

export default function App({ Component, pageProps }) {
  return (
    <CartContextProvider>
      <FavoritesContextProvider>
        <Component {...pageProps} />
      </FavoritesContextProvider>
    </CartContextProvider>
  )
}
