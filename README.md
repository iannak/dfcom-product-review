# Sistema de Avaliação de Produtos

Este projeto é uma aplicação web fullstack para cadastro, listagem, avaliação e edição de produtos. Usuários podem:
- Cadastrar novos produtos com nome, descrição, categoria e preço.
- Visualizar uma lista de produtos cadastrados.
- Avaliar produtos, deixando comentários e notas.
- Editar e excluir produtos.
- Visualizar detalhes e avaliações de cada produto.

O sistema é composto por:
- **Frontend:** React + Vite + TypeScript, com Material UI para a interface.
- **Backend:** Node.js + NestJS, expõe uma API REST para manipulação dos produtos e avaliações.
- **Banco de Dados:** MongoDB, para persistência dos dados.

---

## Como rodar o projeto localmente

### Pré-requisitos

- [Docker](https://www.docker.com/) e [Docker Compose](https://docs.docker.com/compose/) instalados.

### Passos

1. **Clone o repositório:**
   ```sh
   git clone <url-do-repositorio>
   cd dfcom-product-review
   ```

2. **Suba os containers com Docker Compose:**
   ```sh
   docker compose up --build
   ```
   Isso irá:
   - Construir e iniciar o frontend (porta 5173)
   - Construir e iniciar o backend (porta 3000)
   - Subir o MongoDB (porta 27017)

3. **Acesse a aplicação:**
   - Frontend: [http://localhost:5173](http://localhost:5173)
   - Backend (API): [http://localhost:3000](http://localhost:3000)

4. **Parar os containers:**
   ```sh
   docker compose down
   ```

---

## Estrutura dos diretórios

```
dfcom-product-review/
├── backend/      # Código do backend (NestJS)
├── frontend/     # Código do frontend (React + Vite)
├── docker-compose.yml
└── README.md
```
