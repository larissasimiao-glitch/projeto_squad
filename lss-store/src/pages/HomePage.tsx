import { ArrowRight, Flame, Star, Zap } from 'lucide-react'
import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { categories, products } from '../data/products'
import { useStore } from '../context/StoreContext'

function HomePage() {
  const { productsList } = useStore()

  return (
    <>
      <section className="hero">
        <div className="container hero-shell">
          <div className="hero-card">
            <span className="hero-kicker">LSS STORE</span>
            <h1>Encontre tudo em um só lugar.</h1>
            <p>Eletrônicos, periféricos, gamer, casa e muito mais em uma experiência premium e prática.</p>
            <div className="hero-actions">
              <Link to="/ofertas" className="button button--primary" style={{ padding: '14px 22px', display: 'inline-flex', alignItems: 'center', gap: 8 }}>Comprar agora <ArrowRight size={18} /></Link>
              <Link to="/categorias" className="button button--ghost" style={{ padding: '14px 22px', display: 'inline-flex', alignItems: 'center', gap: 8 }}>Explorar ofertas</Link>
            </div>
          </div>

          <div className="hero-mini">
            <div className="panel">
              <h3>Ofertas do dia</h3>
              <div className="flash-list">
                <div className="flash-item">
                  <div className="icon-box"><Flame size={18} /></div>
                  <div><strong>Até 30% OFF</strong><div className="muted">em periféricos premium</div></div>
                </div>
                <div className="flash-item">
                  <div className="icon-box"><Zap size={18} /></div>
                  <div><strong>Frete grátis</strong><div className="muted">acima de R$ 299</div></div>
                </div>
              </div>
            </div>
            <div className="panel">
              <h3>Cliente favorito</h3>
              <div className="flash-list">
                <div className="flash-item">
                  <div className="icon-box"><Star size={18} /></div>
                  <div><strong>4.9/5</strong><div className="muted">na avaliação dos clientes</div></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Ofertas do dia</h2>
            <Link to="/ofertas" className="muted">Ver tudo</Link>
          </div>
          <div className="product-grid">
            {productsList.slice(0, 5).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Categorias</h2>
            <Link to="/categorias" className="muted">Explorar</Link>
          </div>
          <div className="category-grid">
            {categories.map((category) => (
              <div key={category.title} className="category-card">
                <div className="category-icon">{category.icon}</div>
                <div>
                  <strong>{category.title}</strong>
                </div>
                <ArrowRight size={16} color="#243b6b" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="deal-banner">
            <div>
              <div className="badge badge--accent">LSS PICK</div>
              <h2 style={{ margin: '12px 0 0' }}>Coleção premium para quem quer mais desempenho.</h2>
            </div>
            <Link to="/ofertas" className="button button--primary" style={{ padding: '14px 20px' }}>Ver ofertas</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Mais vendidos</h2>
            <Link to="/categorias" className="muted">Ver ranking</Link>
          </div>
          <div className="product-grid">
            {productsList.slice(1, 6).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="newsletter">
            <div>
              <div className="badge badge--accent" style={{ background: 'rgba(255,255,255,0.12)', color: 'white' }}>Newsletter</div>
              <h2 style={{ margin: '12px 0 0' }}>Receba ofertas e novidades.</h2>
            </div>
            <div style={{ display: 'flex', gap: 12, width: '100%', maxWidth: 440 }}>
              <input aria-label="Seu melhor e-mail" placeholder="Seu melhor e-mail" />
              <button className="button button--primary" type="button">QUERO RECEBER</button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default HomePage
