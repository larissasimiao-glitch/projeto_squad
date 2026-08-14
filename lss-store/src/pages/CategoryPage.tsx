import { useStore } from '../context/StoreContext'
import ProductCard from '../components/ProductCard'

function CategoryPage() {
  const { productsList } = useStore()

  return (
    <div className="container page-shell">
      <header className="page-header">
        <h1>Categorias</h1>
        <p className="muted">Explore tudo em tecnologia, gamer, periféricos e muito mais.</p>
      </header>

      <div className="filter-box">
        <span className="filter-pill">Mouse</span>
        <span className="filter-pill">Teclado</span>
        <span className="filter-pill">Monitor</span>
        <span className="filter-pill">Notebook</span>
      </div>

      <div className="product-grid">
        {productsList.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}

export default CategoryPage
