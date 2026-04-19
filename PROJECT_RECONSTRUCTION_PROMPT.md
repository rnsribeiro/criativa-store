# Prompt de Reconstrução - Criativa Store

Você está retomando o projeto `Criativa Store`, um catálogo virtual de moda feminina com painel administrativo e fechamento de pedidos via WhatsApp.

## Estado atual

- Projeto criado com `Next.js 16`, `React 19`, `TypeScript` e `Tailwind CSS 4`.
- Banco de dados `MySQL 8` com `Prisma ORM`.
- `docker-compose.yml` configurado para `mysql` e `phpMyAdmin`.
- Catálogo público responsivo com busca, filtros, carrinho e checkout para WhatsApp.
- Painel administrativo com login simples via cookie e credenciais do `.env`.
- CRUD de produtos com controle de estoque, preço, destaque, tamanhos e status ativo.
- Upload local de imagem para produtos, salvando arquivos em `public/uploads`.
- Seed com categorias e produtos de demonstração.
- Imagens de exemplo já criadas em `public/products` para visualização da vitrine.

## Objetivo do projeto

Construir um catálogo elegante para a loja `Criativa Store`, otimizado para celular, com aparência inspirada no logo enviado pelo usuário e foco em:

- vitrine bonita e simples de navegar,
- controle de estoque pelo admin,
- cadastro fácil de produtos,
- carrinho com fechamento via WhatsApp,
- base preparada para evoluir depois para autenticação e upload mais robustos.

## Stack e estrutura

- `src/app/page.tsx`: vitrine pública.
- `src/app/admin/page.tsx`: dashboard administrativo.
- `src/app/admin/login/page.tsx`: tela de login do admin.
- `src/app/admin/produtos/[id]/page.tsx`: edição de produto.
- `src/app/api/checkout/route.ts`: gera pedido e link do WhatsApp.
- `src/app/actions/admin.ts`: Server Actions do admin.
- `src/app/actions/auth.ts`: login e logout do admin.
- `src/components/storefront/*`: componentes da loja pública.
- `src/components/admin/*`: componentes do painel.
- `src/lib/catalog.ts`: consultas de dados e mapeamento.
- `src/lib/auth.ts`: sessão do admin.
- `src/lib/uploads.ts`: upload local e limpeza de imagens.
- `prisma/schema.prisma`: modelos do banco.
- `prisma/seed.ts`: dados iniciais.
- `public/products/*`: imagens de exemplo.

## Como rodar localmente

1. Suba os containers:

```bash
npm run db:up
```

2. Aplique as migrations:

```bash
npm run db:migrate -- --name init
```

3. Rode o seed:

```bash
npm run db:seed
```

4. Inicie a aplicação:

```bash
npm run dev
```

## Dados de acesso local

- Admin: `admin`
- Senha: `criativa123`
- URL do admin: `/admin/login`
- phpMyAdmin: `http://localhost:8080`

## Variáveis importantes

- `DATABASE_URL`
- `ADMIN_USERNAME`
- `ADMIN_PASSWORD`
- `AUTH_SECRET`
- `NEXT_PUBLIC_STORE_NAME`
- `NEXT_PUBLIC_WHATSAPP_PHONE`

## Observações importantes

- Não versionar `.env`, `node_modules` e `.next`.
- O upload atual grava em `public/uploads`.
- O carrinho salva estado no `localStorage`.
- O checkout salva pedido no banco e abre o WhatsApp com a mensagem pronta.
- Se o projeto for para produção, o upload local deve ser trocado por armazenamento externo.

## Próximos passos sugeridos

- Trocar autenticação simples por uma solução mais forte.
- Melhorar upload de imagens para ambiente de produção.
- Adicionar imagem por produto no admin com preview mais completo.
- Criar página individual de produto.
- Integrar envio de pedido com registro e histórico mais detalhado.
