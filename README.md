# FitCatalog — Catálogo de Exercícios

Aplicação front-end em **React** desenvolvida para o MVP de Desenvolvimento Front-end Avançado. Permite explorar exercícios por grupo muscular, nível de dificuldade e busca textual, consultar instruções de execução, salvar favoritos no navegador (`localStorage`) e utilizar um cronômetro de descanso integrado.

## Requisitos atendidos

- **Páginas (3 principais + 404):** Início (`/`), Catálogo (`/catalogo`), Detalhes do Exercício (`/exercicio/:id`) e página de erro (`*`).
- **Componentes reutilizáveis (6):** `Header`, `Button`, `Tooltip`, `FeedbackAlert`, `SearchBar` e `ExerciseCard`.
- **Hooks e roteamento (React Router v6):** `useState`, `useEffect`, `useCallback`, `useNavigate`, `useParams` e `useLocation`.
- **Dados simulados:** leitura assíncrona simulada de `src/data/exercises.json` com indicador de carregamento.
- **Usabilidade:** alertas de feedback (sucesso, aviso, erro e informação), tooltips explicativas, mensagens condicionais e layout responsivo para desktop, tablet e celular.

## Estrutura de pastas

```text
fit-catalog-mvp/
├── docker-compose.yml
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── index.css
    ├── data/
    │   └── exercises.json
    ├── components/
    │   ├── Button.jsx
    │   ├── ExerciseCard.jsx
    │   ├── FeedbackAlert.jsx
    │   ├── Header.jsx
    │   ├── SearchBar.jsx
    │   └── Tooltip.jsx
    └── pages/
        ├── Catalog.jsx
        ├── ExerciseDetail.jsx
        ├── Home.jsx
        └── NotFound.jsx
```

## Dependências principais

- `react` e `react-dom` (`^18.3.1`)
- `react-router-dom` (`^6.28.0`)
- `vite` (`^5.4.11`) e `@vitejs/plugin-react` (`^4.3.4`)

## Como instalar e executar

### Opção 1: Com Docker (recomendado)

1. Clone o repositório e entre na pasta do projeto:
   ```bash
   git clone [https://github.com/fabinhoseabra-dot/fit-catalog-mvp.git](https://github.com/fabinhoseabra-dot/fit-catalog-mvp.git)
   cd fit-catalog-mvp
   ```
2. Suba o ambiente com Docker Compose:
   ```bash
   docker compose up
   ```
3. Acesse no navegador: `http://localhost:5173`

### Opção 2: Com Node.js local

1. Instale o Node.js (versão 18 ou superior).
2. Instale as dependências e inicie o servidor de desenvolvimento:
   ```bash
   npm install
   npm run dev
   ```
3. Acesse no navegador: `http://localhost:5173`

### Build de produção

```bash
npm run build
npm run preview
```