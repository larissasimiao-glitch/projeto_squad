import { useStore } from '../context/StoreContext'
import { brands } from '../data/products'

function BrandsPage() {
  const { productsList } = useStore()

  return (
    <div className="container page-shell">
      <header className="page-header">
        <h1>Marcas</h1>
      </header>
      <div className="brands-grid">
        {brands.map((brand) => (
          <div key={brand} className="brand-card">
            <div className="brand-logo">{brand.slice(0, 2).toUpperCase()}</div>
            <h3>{brand}</h3>
            <p className="muted">{productsList.filter((product) => product.brand === brand).length} produtos</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default BrandsPage
