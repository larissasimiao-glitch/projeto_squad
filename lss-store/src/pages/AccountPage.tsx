function AccountPage() {
  return (
    <div className="container page-shell">
      <header className="page-header">
        <h1>Minha conta</h1>
      </header>
      <div className="product-grid">
        <div className="summary-box"><h3>Meus pedidos</h3><p className="muted">3 pedidos ativos</p></div>
        <div className="summary-box"><h3>Favoritos</h3><p className="muted">12 itens salvos</p></div>
        <div className="summary-box"><h3>Endereços</h3><p className="muted">2 endereços cadastrados</p></div>
        <div className="summary-box"><h3>Cupons</h3><p className="muted">3 disponíveis</p></div>
      </div>
    </div>
  )
}

export default AccountPage
