import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <div className="container page-shell" style={{ textAlign: 'center' }}>
      <h1 style={{ color: '#243b6b' }}>Ops! Essa página não foi encontrada.</h1>
      <Link to="/" className="button button--primary" style={{ display: 'inline-flex', marginTop: 12, padding: '14px 22px' }}>VOLTAR PARA HOME</Link>
    </div>
  )
}

export default NotFoundPage
