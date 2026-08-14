import { Minus, Plus, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useStore } from '../context/StoreContext'

function CartPage() {
  const { cart, removeFromCart, changeQuantity, subtotal } = useStore()
  const shipping = subtotal > 299 ? 0 : 29
  const total = subtotal + shipping

  return (
    <div className="container page-shell">
      <header className="page-header">
        <h1>Carrinho</h1>
      </header>

      <div className="checkout-grid">
        <div className="summary-box">
          {cart.length === 0 ? (
            <p>Seu carrinho está vazio.</p>
          ) : (
            cart.map((item) => (
              <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '16px 0', borderBottom: '1px solid #e5e7eb' }}>
                <div style={{ width: 72, height: 72, borderRadius: 14, background: '#edf2ff', display: 'grid', placeItems: 'center', fontSize: 30 }}>{item.image}</div>
                <div style={{ flex: 1 }}>
                  <div><strong>{item.name}</strong></div>
                  <div className="muted">{item.brand}</div>
                  <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <button className="icon-button" onClick={() => changeQuantity(item.id, -1)} aria-label="Diminuir quantidade"><Minus size={16} /></button>
                    <span>{item.quantity}</span>
                    <button className="icon-button" onClick={() => changeQuantity(item.id, 1)} aria-label="Aumentar quantidade"><Plus size={16} /></button>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div><strong>R$ {(item.price * item.quantity).toLocaleString('pt-BR')}</strong></div>
                  <button className="button button--ghost" onClick={() => removeFromCart(item.id)} style={{ marginTop: 8 }}><Trash2 size={16} /></button>
                </div>
              </div>
            ))
          )}
        </div>

        <aside className="summary-box">
          <h3>Resumo</h3>
          <div className="line-total"><span>Subtotal</span><strong>R$ {subtotal.toLocaleString('pt-BR')}</strong></div>
          <div className="line-total"><span>Frete</span><strong>{shipping === 0 ? 'Grátis' : `R$ ${shipping.toLocaleString('pt-BR')}`}</strong></div>
          <div className="line-total"><span>Total</span><strong>R$ {total.toLocaleString('pt-BR')}</strong></div>
          <Link to="/checkout" className="button button--primary" style={{ width: '100%', marginTop: 16, display: 'inline-flex', justifyContent: 'center', padding: '14px 18px' }}>Ir para checkout</Link>
        </aside>
      </div>
    </div>
  )
}

export default CartPage
