import { Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import CategoryPage from './pages/CategoryPage'
import ProductPage from './pages/ProductPage'
import CartPage from './pages/CartPage'
import CheckoutPage from './pages/CheckoutPage'
import LoginPage from './pages/LoginPage'
import AccountPage from './pages/AccountPage'
import OffersPage from './pages/OffersPage'
import BrandsPage from './pages/BrandsPage'
import FavoritesPage from './pages/FavoritesPage'
import ComparePage from './pages/ComparePage'
import OrdersPage from './pages/OrdersPage'
import NotFoundPage from './pages/NotFoundPage'
import Layout from './components/Layout'
import { StoreProvider } from './context/StoreContext'

function App() {
  return (
    <StoreProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/categorias" element={<CategoryPage />} />
          <Route path="/ofertas" element={<OffersPage />} />
          <Route path="/marcas" element={<BrandsPage />} />
          <Route path="/produto/:id" element={<ProductPage />} />
          <Route path="/carrinho" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/conta" element={<AccountPage />} />
          <Route path="/favoritos" element={<FavoritesPage />} />
          <Route path="/comparar" element={<ComparePage />} />
          <Route path="/pedidos" element={<OrdersPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </StoreProvider>
  )
}

export default App
