import { useStore } from '../context/StoreContext'

function ComparePage() {
  const { productsList, compare } = useStore()
  const selected = productsList.filter((product) => compare.includes(product.id))

  return (
    <div className="container page-shell">
      <header className="page-header">
        <h1>Comparar produtos</h1>
      </header>
      <div className="product-grid">
        {selected.map((product) => (
          <div key={product.id} className="summary-box">
            <div style={{ fontSize: 44 }}>{product.image}</div>
            <h3>{product.name}</h3>
            <p className="muted">{product.brand}</p>
            <p>Preço: R$ {product.price.toLocaleString('pt-BR')}</p>
            <p>Avaliação: {product.rating}/5</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ComparePage
