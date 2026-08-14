import { ShieldCheck, ShoppingCart, Star, Truck } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { useStore } from '../context/StoreContext'

function ProductPage() {
  const { id } = useParams()
  const { productsList, addToCart } = useStore()
  const product = productsList.find((item) => item.id === id) ?? productsList[0]

  return (
    <div className="container page-shell">
      <div className="product-detail">
        <div className="gallery">
          <div className="thumb-list">
            <div className="thumb">{product.image}</div>
            <div className="thumb">{product.image}</div>
            <div className="thumb">{product.image}</div>
          </div>
          <div className="main-image">{product.image}</div>
        </div>

        <div className="detail-card">
          <div className="badge badge--primary">{product.brand}</div>
          <h1 style={{ margin: '16px 0 10px', color: '#243b6b' }}>{product.name}</h1>
          <div className="rating-row">
            <Star size={18} fill="currentColor" color="#f59e0b" />
            <strong>{product.rating}</strong>
            <span className="muted">({product.reviews} avaliações)</span>
          </div>
          <div className="price-main">R$ {product.price.toLocaleString('pt-BR')}</div>
          <div className="muted">12x de R$ {(product.price / 12).toFixed(2).replace('.', ',')} sem juros</div>

          <div className="cta-row">
            <button className="button button--primary" onClick={() => addToCart(product)}>Comprar agora</button>
            <button className="button button--secondary" onClick={() => addToCart(product)}><ShoppingCart size={18} /></button>
          </div>

          <div style={{ display: 'grid', gap: 12, marginTop: 18 }}>
            <div className="muted"><Truck size={16} /> Entrega em 2 a 4 dias úteis</div>
            <div className="muted"><ShieldCheck size={16} /> Compra segura e suporte especializado</div>
          </div>

          <div style={{ marginTop: 20 }}>
            <h3>Descrição</h3>
            <p>{product.description}</p>
            <ul>
              {product.specifications.map((item) => (
                <li key={item.label}><strong>{item.label}:</strong> {item.value}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="section">
        <div className="section-header">
          <h2>Você também pode gostar</h2>
          <Link to="/categorias" className="muted">Ver mais</Link>
        </div>
      </div>
    </div>
  )
}

export default ProductPage
