import { Heart, ShoppingCart, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import type { Product } from '../data/products'

function ProductCard({ product }: { product: Product }) {
  const { addToCart, favorites, toggleFavorite } = useStore()

  return (
    <article className="product-card" aria-label={product.name}>
      <div className="product-image">
        <div className="product-badges">
          {product.isOffer && <span className="badge badge--accent">Oferta</span>}
          {product.featured && <span className="badge badge--primary">Destaque</span>}
          {product.isNew && <span className="badge badge--success">Novo</span>}
        </div>
        <span>{product.image}</span>
      </div>
      <div className="product-body">
        <div className="product-brand">{product.brand}</div>
        <Link to={`/produto/${product.id}`} className="product-name">{product.name}</Link>
        <div className="product-meta">
          <Star size={14} fill="currentColor" />
          <span>{product.rating}</span>
          <span className="muted">({product.reviews})</span>
        </div>
        <div className="price-line">
          <span className="price-current">R$ {product.price.toLocaleString('pt-BR')}</span>
          {product.oldPrice ? <div className="price-old">R$ {product.oldPrice.toLocaleString('pt-BR')}</div> : null}
        </div>
        <div className="muted">12x de R$ {(product.price / 12).toFixed(2).replace('.', ',')} sem juros</div>
        <div className="product-footer">
          <button className="button button--primary" onClick={() => addToCart(product)}>Comprar</button>
          <button className="button button--secondary" onClick={() => addToCart(product)}>Carrinho</button>
          <button className="icon-button" aria-label="Favoritar produto" onClick={() => toggleFavorite(product.id)}>
            <Heart size={18} fill={favorites.includes(product.id) ? 'currentColor' : 'none'} />
          </button>
        </div>
      </div>
    </article>
  )
}

export default ProductCard
