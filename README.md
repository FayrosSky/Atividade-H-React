# produtos-web

Implementação do exemplo da documentação oficial do React,
[Thinking in React](https://react.dev/learn/thinking-in-react): uma tabela de
produtos filtrável por texto e por disponibilidade em estoque.

**Stack:** Vite · React · TypeScript · CSS Modules · Vitest + Testing Library

- Aplicação (deploy): _cole aqui o link da Vercel/Netlify_
- Código: _cole aqui o link do GitHub_

## Rodando localmente

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # testes do comportamento (filtro por texto e por estoque)
npm run build    # checagem de tipos + build de produção em dist/
```

## Os 5 passos do "Thinking in React" no código

| Passo | O que foi feito | Onde |
| --- | --- | --- |
| 1. Hierarquia de componentes | `FilterableProductTable` → `SearchBar`, `ProductTable` → `ProductCategoryRow`, `ProductRow` | `src/components/` |
| 2. Versão estática | Só props, sem state; dados vêm de `PRODUCTS` | `src/data/products.ts` |
| 3. Estado mínimo | Só `filterText` e `inStockOnly` são state. A lista filtrada é **calculada** a cada render | `FilterableProductTable.tsx` |
| 4. Onde o state mora | No ancestral comum de `SearchBar` e `ProductTable`: `FilterableProductTable` | `FilterableProductTable.tsx` |
| 5. Fluxo de dados inverso | Os setters descem como props (`onFilterTextChange`, `onInStockOnlyChange`) e o `SearchBar` os chama em `onChange` | `SearchBar.tsx` |

O histórico do Git segue essa ordem (`git log --oneline`).

## Estrutura

```
src/
├── components/   # um arquivo .tsx + um .module.css por componente
├── data/         # PRODUCTS (simula a resposta da API JSON)
├── types/        # interface Product
├── App.tsx
└── App.test.tsx
```

## Deploy

### Vercel
1. Suba o repositório no GitHub.
2. Em vercel.com → **Add New… → Project** → importe o repositório.
3. A Vercel detecta Vite sozinha (Build: `npm run build`, Output: `dist`). Clique em **Deploy**.

### Netlify
1. Em app.netlify.com → **Add new site → Import an existing project** → escolha o repositório.
2. Build command: `npm run build` · Publish directory: `dist` → **Deploy**.
