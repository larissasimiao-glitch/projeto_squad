import { useStore } from '../context/StoreContext'
import ProductCard from '../components/ProductCard'

function FavoritesPage() {
  const { productsList, favorites } = useStore()
  const items = productsList.filter((product) => favorites.includes(product.id))

  return (
    <div className="container page-shell">
      <header className="page-header">
        <h1>Favoritos</h1>
      </header>
      <div className="product-grid">
        {items.length === 0 ? <p className="muted">Você ainda não salvou nenhum favorito.</p> : items.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
    </div>
  )
}

export default FavoritesPage
