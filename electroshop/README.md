# 🛒 Loja Virtual

Projeto desenvolvido para a SA 01 de HTML.

## 📌 Sobre o projeto

O projeto consiste no desenvolvimento de uma loja virtual, com uma interface organizada para apresentar produtos, informações, imagens e recursos básicos de navegação.

## 🎯 Objetivo

Desenvolver a estrutura inicial de uma loja virtual utilizando HTML, CSS e JavaScript, seguindo as etapas definidas no planejamento do projeto.

## 📁 Estrutura do projeto

```text
projeto-loja-virtual/
│
├── README.md
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   └── script.js
│
├── img/
│   └── .gitkeep
│
└── wireframes/
    ├── home.png
    ├── produtos.png
    ├── produto.png
    └── carrinho.png
```

## 📐 Wireframes

Os wireframes representam a estrutura visual das principais páginas do projeto.

* Página inicial
* Página de produtos
* Página do produto
* Carrinho

## 📋 EAP

| Etapa | Atividade      | Descrição                                        |
| ----- | -------------- | ------------------------------------------------ |
| 1     | Planejamento   | Definição do projeto e dos requisitos            |
| 2     | Pesquisa       | Pesquisa de referências e organização das ideias |
| 3     | Wireframes     | Criação dos protótipos das páginas               |
| 4     | Estrutura HTML | Criação da estrutura das páginas                 |
| 5     | CSS            | Estilização e organização visual                 |
| 6     | JavaScript     | Implementação das funcionalidades                |
| 7     | Testes         | Verificação do funcionamento                     |
| 8     | Documentação   | Organização do README e arquivos                 |
| 9     | Entrega        | Publicação do projeto no GitHub                  |

## 📅 Cronograma

| Semana | Atividade                     | Status       |
| ------ | ----------------------------- | ------------ |
| 1      | Planejamento e requisitos     | Concluído    |
| 2      | Pesquisa e referências        | Concluído    |
| 3      | Criação dos wireframes        | Concluído    |
| 4      | Estrutura HTML                | Em andamento |
| 5      | Desenvolvimento do CSS        | Pendente     |
| 6      | Desenvolvimento do JavaScript | Pendente     |
| 7      | Testes e correções            | Pendente     |
| 8      | Documentação e entrega        | Pendente     |

## 🛠️ Tecnologias

* HTML5
* CSS3
* JavaScript
* Git
* GitHub

## 👩‍💻 Projeto

Projeto acadêmico desenvolvido para a SA 01 de HTML.


# Kanban — SA 01 HTML

## 📋 Backlog

* [ ] Revisar o README.md
* [ ] Conferir a EAP no README
* [ ] Conferir o cronograma no README
* [ ] Organizar os wireframes
* [ ] Criar/organizar a pasta `wireframes`
* [ ] Conferir o arquivo `index.html`
* [ ] Revisar a estrutura do projeto
* [ ] Fazer os últimos ajustes antes da entrega

## 🔄 Em andamento

* [ ] Organização do repositório no GitHub
* [ ] Inserção dos arquivos do projeto no repositório

## ✅ Concluído

* [x] Definição da loja virtual
* [x] Criação dos wireframes
* [x] Criação da estrutura inicial do projeto
* [x] Criação do README.md
* [x] Definição da EAP
* [x] Definição do cronograma

## 🎯 Objetivo do Kanban

Deixar o repositório da SA 01 organizado e pronto para o aceite, contendo o README.md, a EAP, o cronograma, os wireframes e a estrutura inicial do projeto.



----------------------------------------------------------------------------

# Especificações de UI/UX — Tela de Login

## 1. Conceitos de Usabilidade

### Labels vs. Placeholders

A **label** identifica o campo e permanece visível durante o preenchimento. O **placeholder** serve apenas como exemplo ou orientação e não deve substituir a label.

**Exemplo:**
- Label: `E-mail`
- Placeholder: `exemplo@email.com`

### Hierarquia Visual

O botão **Primary**, como `Entrar`, terá maior destaque por representar a ação principal.

Ações secundárias, como `Criar conta` e `Esqueci minha senha`, terão menor destaque visual.

## 2. Estados dos Campos

- **Default:** borda neutra e label visível.
- **Focus:** borda ou outline destacado.
- **Error:** borda vermelha e mensagem explicativa.
- **Success:** indicador de preenchimento correto.
- **Disabled:** aparência reduzida para indicar indisponibilidade.

## 3. Acessibilidade

A interface terá:

- Contraste adequado entre texto e fundo.
- Referência ao nível **AA da WCAG**.
- Navegação pela tecla **Tab**.
- Destaque visual no elemento em foco.
- Labels associadas aos campos para leitores de tela.

## 4. Design System

### Input

Variantes:

`Default` · `Focus` · `Error` · `Success` · `Disabled`

### Botão

Tipos:

`Primary` · `Secondary/Outline`

Estados:

`Default` · `Hover` · `Disabled`

Os componentes serão organizados utilizando **Auto Layout** no Figma.

## 5. Tela de Login

A tela deverá conter:

- Logo ou nome da aplicação;
- Campo de e-mail;
- Campo de senha;
- Mostrar/ocultar senha;
- "Lembrar de mim";
- "Esqueci minha senha";
- Botão "Entrar";
- Divisor;
- Opção de cadastro.

## 6. Protótipo

O protótipo terá interações de **Hover** nos botões e um segundo Frame demonstrando o erro de autenticação:

> **E-mail ou senha inválidos.**

## 7. Entregáveis

- Arquivo `README.md` no projeto `nova-web`;
- Link do Figma;
- Biblioteca de componentes;
- Variantes de Inputs e Botões;
- Tela de Login em alta fidelidade;
- Protótipo interativo;
- Estado de erro de autenticação.
