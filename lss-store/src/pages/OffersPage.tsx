import { useStore } from '../context/StoreContext'
import ProductCard from '../components/ProductCard'

function OffersPage() {
  const { productsList } = useStore()

  return (
    <div className="container page-shell">
      <header className="page-header">
        <h1>Ofertas</h1>
        <p className="muted">Ofertas exclusivas da LSS STORE com preços especiais.</p>
      </header>
      <div className="product-grid">
        {productsList.filter((product) => product.isOffer).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}

export default OffersPage
