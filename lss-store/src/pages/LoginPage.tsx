import { Link } from 'react-router-dom'

function LoginPage() {
  return (
    <div className="container page-shell" style={{ maxWidth: 520 }}>
      <div className="summary-box">
        <h1 style={{ color: '#243b6b' }}>Entrar</h1>
        <div className="form-grid" style={{ gridTemplateColumns: '1fr' }}>
          <div className="field"><label>E-mail</label><input type="email" placeholder="seu@email.com" /></div>
          <div className="field"><label>Senha</label><input type="password" placeholder="••••••••" /></div>
        </div>
        <button className="button button--primary" style={{ width: '100%', marginTop: 16 }}>ENTRAR</button>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12 }}>
          <Link to="/" className="muted">Criar conta</Link>
          <Link to="/" className="muted">Esqueci minha senha</Link>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
