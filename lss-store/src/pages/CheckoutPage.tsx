import { useStore } from '../context/StoreContext'

function CheckoutPage() {
  const { subtotal } = useStore()
  const shipping = subtotal > 299 ? 0 : 29
  const total = subtotal + shipping

  return (
    <div className="container page-shell">
      <header className="page-header">
        <h1>Checkout</h1>
      </header>

      <div className="checkout-grid">
        <div className="summary-box">
          <h3>Identificação</h3>
          <div className="form-grid">
            <div className="field"><label>Nome</label><input defaultValue="Maria Souza" /></div>
            <div className="field"><label>E-mail</label><input defaultValue="maria@email.com" /></div>
            <div className="field field--full"><label>Endereço</label><input defaultValue="Rua das Flores, 120" /></div>
            <div className="field"><label>Cidade</label><input defaultValue="São Paulo" /></div>
            <div className="field"><label>CEP</label><input defaultValue="01000-000" /></div>
            <div className="field field--full"><label>Forma de pagamento</label>
              <select defaultValue="pix">
                <option value="pix">PIX</option>
                <option value="credit">Cartão</option>
                <option value="boleto">Boleto</option>
              </select>
            </div>
          </div>
        </div>

        <aside className="summary-box">
          <h3>Resumo do pedido</h3>
          <div className="line-total"><span>Subtotal</span><strong>R$ {subtotal.toLocaleString('pt-BR')}</strong></div>
          <div className="line-total"><span>Frete</span><strong>{shipping === 0 ? 'Grátis' : `R$ ${shipping.toLocaleString('pt-BR')}`}</strong></div>
          <div className="line-total"><span>Total</span><strong>R$ {total.toLocaleString('pt-BR')}</strong></div>
          <button className="button button--primary" style={{ width: '100%', marginTop: 16 }}>Confirmar pedido</button>
        </aside>
      </div>
    </div>
  )
}

export default CheckoutPage
