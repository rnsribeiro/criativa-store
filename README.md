# Criativa Store

Catálogo virtual de moda feminina com `Next.js`, `TypeScript`, `Tailwind CSS`, `MySQL` e painel administrativo para controle de estoque. O checkout gera uma mensagem pronta para o WhatsApp com os produtos escolhidos.

## O que já está pronto

- Vitrine responsiva inspirada na identidade visual da loja.
- Filtros por categoria e busca por nome/descrição.
- Carrinho persistido no navegador.
- Fechamento do pedido via WhatsApp com resumo automático.
- Painel admin com login por variáveis de ambiente.
- Cadastro, edição, ocultação e remoção de produtos.
- Upload local de imagens no painel administrativo.
- Controle de estoque, preço, destaque, tamanhos e visibilidade.
- Banco MySQL e phpMyAdmin via Docker Compose.
- Seed com categorias e produtos iniciais.

## Stack

- `Next.js 16`
- `React 19`
- `TypeScript`
- `Tailwind CSS 4`
- `Prisma ORM`
- `MySQL 8`
- `phpMyAdmin`

## Ambiente local

O projeto já possui `.env` configurado para desenvolvimento local.

### Credenciais padrão

- Painel admin:
  `admin / criativa123`
- MySQL:
  `criativa / criativa123`
- Root MySQL:
  `root / root123`
- phpMyAdmin:
  [http://localhost:8080](http://localhost:8080)

## Como rodar

1. Suba os containers:

```bash
npm run db:up
```

2. Aplique as migrations:

```bash
npm run db:migrate -- --name init
```

3. Popule o banco com dados iniciais:

```bash
npm run db:seed
```

4. Rode o projeto:

```bash
npm run dev
```

5. Acesse:

- Loja: [http://localhost:3000](http://localhost:3000)
- Admin: [http://localhost:3000/admin/login](http://localhost:3000/admin/login)
- phpMyAdmin: [http://localhost:8080](http://localhost:8080)

## Scripts úteis

```bash
npm run dev
npm run build
npm run lint
npm run db:up
npm run db:down
npm run db:migrate -- --name nome-da-migration
npm run db:push
npm run db:seed
```

## Estrutura principal

- `src/app/page.tsx`: vitrine pública da loja
- `src/app/admin/page.tsx`: dashboard administrativo
- `src/app/admin/login/page.tsx`: autenticação do painel
- `src/app/api/checkout/route.ts`: geração do pedido para WhatsApp
- `prisma/schema.prisma`: models do banco
- `docker-compose.yml`: MySQL + phpMyAdmin

## Observações

- O número do WhatsApp está em `NEXT_PUBLIC_WHATSAPP_PHONE` no `.env`.
- O painel usa autenticação simples por cookie e credenciais do `.env`.
- O MySQL recebe permissões extras para permitir `Prisma Migrate` em ambiente local.
- As imagens dos produtos podem ser cadastradas por URL ou upload local no painel.
- Uploads do admin ficam em `public/uploads`.
