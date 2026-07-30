# Mercado Livre Clone

Este projeto é uma aplicação de loja virtual semelhante ao Mercado Livre, permitindo que usuários comprem e vendam produtos online. A aplicação é construída utilizando TypeScript e Prisma, com uma arquitetura organizada em camadas.

## Estrutura do Projeto

O projeto é organizado da seguinte forma:

- **src/**: Contém o código-fonte da aplicação.
  - **app.ts**: Ponto de entrada da aplicação.
  - **config/**: Configurações da aplicação, incluindo a conexão com o banco de dados.
  - **controllers/**: Controladores que gerenciam a lógica de negócios e as requisições.
  - **middleware/**: Middleware para autenticação e tratamento de erros.
  - **models/**: Modelos que representam as entidades do sistema.
  - **routes/**: Definição das rotas da API.
  - **services/**: Serviços que contêm a lógica de negócios.
  - **utils/**: Utilitários, como funções de validação e logging.
  - **types/**: Tipos e interfaces utilizados em toda a aplicação.
  
- **prisma/**: Contém o esquema do banco de dados utilizado pelo Prisma.
  
- **public/**: Arquivos estáticos, como imagens e estilos.
  
- **tests/**: Testes automatizados para garantir a qualidade do código.

## Instalação

1. Clone o repositório:
   ```
   git clone https://github.com/seu-usuario/mercado-livre-clone.git
   ```

2. Navegue até o diretório do projeto:
   ```
   cd mercado-livre-clone
   ```

3. Instale as dependências:
   ```
   npm install
   ```

4. Configure as variáveis de ambiente:
   - Renomeie o arquivo `.env.example` para `.env` e preencha as informações necessárias.

5. Execute as migrações do Prisma:
   ```
   npx prisma migrate dev
   ```

6. Inicie o servidor:
   ```
   npm run dev
   ```

## Uso

Após iniciar o servidor, você pode acessar a aplicação em `http://localhost:3000`. A API estará disponível para interações, permitindo que você registre usuários, adicione produtos ao carrinho, faça pedidos, entre outras funcionalidades.

## Contribuição

Contribuições são bem-vindas! Sinta-se à vontade para abrir issues ou pull requests.

## Licença

Este projeto está licenciado sob a MIT License. Veja o arquivo LICENSE para mais detalhes.