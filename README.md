
# Fiados - Gestão de Contas a Receber (Fullstack Scaffold)

Este repositório é um scaffold **full-stack** para um sistema de gestão de fiados:
- Frontend: React + TypeScript + Vite + Tailwind
- Backend: Node.js + TypeScript + Express + Prisma (SQLite por padrão para desenvolvimento)
- ORM: Prisma (schema incluso)
- Auth: JWT (endpoints de login/register)
- DB: SQLite em `backend/prisma/dev.db` para dev; pode trocar para Postgres em produção.

## Como rodar localmente (modo rápido)
Requer Node >= 18, npm.

### Backend
```bash
cd backend
npm install
npx prisma generate
npx prisma migrate deploy   # ou `npx prisma migrate dev --name init` durante desenvolvimento
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Alternativa com Docker (opcional)
Um `docker-compose.yml` está incluído para referência — ele não gera automaticamente o banco migrations.

## Observações
- Prisma usa SQLite por padrão aqui para facilitar testes rápidos. Para produção recomendo Postgres: atualize `DATABASE_URL` e o `provider` no `backend/prisma/schema.prisma`.
- O scaffold contém endpoints básicos: auth, clients, sales, payments e reports.
- Você pode customizar identidade visual (logo, cores) na pasta `frontend/src`.

Se quiser, eu já gero uma versão com Postgres no docker-compose e config pronta para deploy (Heroku/Railway/Vercel).