import { Heart, MapPin, Menu, Search, ShoppingCart, User, Package2, Percent } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import type { ReactNode } from 'react'

function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <div className="topbar">
        <div className="container">
          <span>Frete grátis em compras acima de R$ 299</span>
          <span>Atendimento de segunda a sábado</span>
        </div>
      </div>

      <header className="header">
        <div className="container header-inner">
          <Link to="/" aria-label="LSS STORE Home" className="logo">LSS <span>STORE</span></Link>

          <div className="search-wrap">
            <input aria-label="Buscar produtos" placeholder="Buscar produtos, marcas e categorias..." />
            <Search size={18} />
          </div>

          <div className="header-actions">
            <div className="action-pill"><span className="action-icon"><MapPin size={18} /></span>Localização</div>
            <Link to="/pedidos" className="action-pill"><span className="action-icon"><Package2 size={18} /></span>Pedidos</Link>
            <Link to="/favoritos" className="action-pill"><span className="action-icon"><Heart size={18} /></span>Favoritos</Link>
            <Link to="/carrinho" className="action-pill"><span className="action-icon"><ShoppingCart size={18} /></span>Carrinho</Link>
            <Link to="/login" className="action-pill"><span className="action-icon"><User size={18} /></span>Conta</Link>
          </div>
        </div>
      </header>

      <nav className="navbar" aria-label="Menu principal">
        <div className="container nav-inner">
          <ul className="nav-links">
            <li><NavLink className="nav-link nav-link--dropdown" to="/categorias">Categorias</NavLink></li>
            <li><NavLink className="nav-link" to="/ofertas">Ofertas</NavLink></li>
            <li><NavLink className="nav-link" to="/">Mais vendidos</NavLink></li>
            <li><NavLink className="nav-link" to="/">Novidades</NavLink></li>
            <li><NavLink className="nav-link" to="/marcas">Marcas</NavLink></li>
            <li><NavLink className="nav-link" to="/">Cupons</NavLink></li>
          </ul>
          <div className="action-pill"><span className="action-icon"><Percent size={18} /></span>Ofertas exclusivas</div>
          <button className="icon-button" aria-label="Menu mobile"><Menu size={20} /></button>
        </div>
      </nav>

      <main>{children}</main>

      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <h4>LSS STORE</h4>
            <p>Marketplace moderno com tecnologia, variedade e experiência premium para toda a família.</p>
          </div>
          <div>
            <h4>Sobre nós</h4>
            <ul>
              <li><Link to="/">Quem somos</Link></li>
              <li><Link to="/">Trabalhe conosco</Link></li>
              <li><Link to="/">Nossas lojas</Link></li>
            </ul>
          </div>
          <div>
            <h4>Atendimento</h4>
            <ul>
              <li><Link to="/">Central de ajuda</Link></li>
              <li><Link to="/">Contato</Link></li>
              <li><Link to="/">Trocas e devoluções</Link></li>
            </ul>
          </div>
          <div>
            <h4>Políticas</h4>
            <ul>
              <li><Link to="/">Privacidade</Link></li>
              <li><Link to="/">Termos</Link></li>
              <li><Link to="/">Segurança</Link></li>
            </ul>
          </div>
          <div>
            <h4>Newsletter</h4>
            <ul>
              <li><input aria-label="E-mail para receber ofertas" placeholder="Seu melhor e-mail" /></li>
              <li><button className="button button--primary" type="button">QUERO RECEBER</button></li>
            </ul>
          </div>
        </div>
        <div className="container footer-bottom">© 2026 LSS STORE. Todos os direitos reservados.</div>
      </footer>
    </>
  )
}

export default Layout
