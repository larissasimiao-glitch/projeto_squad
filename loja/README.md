# CompraFácil Marketplace

Marketplace completo com frontend estático em HTML/CSS/JS e backend em Node.js + Express + SQLite.

## Estrutura

- `backend/` - API e banco
- `database/` - banco SQLite
- `frontend/` - site público e painel administrativo

## Como iniciar

1. Instale as dependências:
   ```bash
   npm install
   ```
2. Gere o banco e os dados iniciais:
   ```bash
   npm run seed
   ```
3. Inicie a aplicação:
   ```bash
   npm run dev
   ```
4. Acesse:
   - http://localhost:3000/
   - http://localhost:3000/admin.html
   - http://localhost:3000/login.html

## Usuário administrador

- Email: admin@comprafacil.com
- Senha: admin123

## Funcionalidades

- Catálogo com busca, filtros e paginação
- Carrinho e checkout
- Detalhes do produto
- Login e perfil do cliente
- Painel administrativo para criar e remover produtos
- API REST com SQLite
- Seed com 1000 produtos de exemplo
