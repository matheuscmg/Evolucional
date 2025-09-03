# Evolu — Gestão Escolar (React + TypeScript)

Aplicação front-end em **React 19 + TypeScript** com **styled-components**, **Axios** e **Recharts**.
Dois servidores compartilham o **mesmo `db.json`** na raiz:
- **json-server** (porta **3001**): API REST para `students`, `degrees`, `classes`, etc.
- **Servidor custom (Node + lowdb)** (porta **3000**): rota **POST `/students/generate`** cria 300 alunos e salva no `db.json`.

---

## Requisitos
- **Node 18+**
- **Yarn** (ou npm/pnpm)

---

## Como rodar
```bash
# 1) Instalar dependências
yarn        # ou: npm i

# 2) Subir os servidores de dados (json-server + custom)
yarn server

# 3) Iniciar o front-end (Vite)
yarn dev    # http://localhost:5173
```

**Gerar alunos** (opcional):
- Pelo botão “Gerar 300 Alunos” na UI, ou
```bash
curl -X POST http://localhost:3000/students/generate
```

---

## Scripts
```bash
yarn dev                 # Vite (desenvolvimento)
yarn build               # Build de produção
yarn preview             # Preview do build
yarn lint                # ESLint
yarn server:json-server  # Só json-server (3001)
yarn server:custom       # Só custom server (3000)
yarn server              # Ambos em paralelo
```

---

## Endpoints

### json-server (3001)
- `GET /students`
- `GET /degrees`
- `GET /classes`
- `GET /teachers`
- `GET /matters`
- `GET /relationships`
- `PATCH /students/:id`
- `DELETE /students/:id`

Dica:
```
GET /students?degreeId=2&_page=1&_limit=20
```

### Custom server (3000)
- `POST /students/generate` → cria 300 alunos aleatórios e persiste no `db.json`.

---

## Estrutura (resumo)
```
/
├─ db.json                 # Base de dados (compartilhada)
├─ server.js               # Servidor custom (lowdb) — /students/generate
├─ src/
│  ├─ components/          # Card, List, Filter, Dashboards, etc.
│  ├─ services/api.ts      # Axios: api(3001) e apiG(3000)
│  ├─ main.tsx / App.tsx
│  └─ index.css            # Variáveis de tema (CSS variables)
└─ package.json
```

---

## Tecnologias
React 19 • TypeScript • Vite 7 • styled-components 6 • Recharts 3 • Axios •
json-server 0.17 • lowdb 7 • React Router DOM 7 (opcional) • ESLint • concurrently

---

## Estilos & Tema
- Tokens em `src/index.css` (ex.: `--background`, `--text-color`, `--red-500`, `--neutral-*`).
- Componentes usam `styled-components` consumindo essas variáveis.

---

## Build
```bash
yarn build
yarn preview
```

---

## Problemas comuns
- **Porta em uso (EADDRINUSE)**: finalize o processo na 3000/3001/5173 ou mude a porta (`yarn dev --port 5174`).
- **Lista não atualiza após gerar alunos**: refaça o `GET /students`; se preciso, use `Cache-Control: no-cache`.
- **lowdb: missing default data**: garanta `defaultData` no `server.js` e que `db.json` existe na raiz.

---

## Licença
MIT (ajuste conforme necessidade).
