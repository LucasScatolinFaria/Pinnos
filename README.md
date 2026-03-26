# Pinno's Bar Boliche

Site institucional e cardapio digital do Pinno's Bar Boliche, feito com React, TypeScript e Vite.

O projeto foi organizado para facilitar manutencao futura, com seções separadas em componentes e estrutura pronta para evoluir o cardapio, a sacola e a experiencia visual do site.

## Sobre o site

O site foi pensado para apresentar:

- a identidade visual do Pinno's Bar Boliche
- o cardapio de hamburgueres, porcoes, drinks, sushi e pista
- a experiencia da casa com galeria e feedbacks
- a sacola de pedido com resumo e envio por WhatsApp

Hoje o projeto tem foco em:

- navegacao simples
- visual escuro com destaque para o boliche
- organizacao de componentes para manutencao
- base em TypeScript para reduzir erros

## Tecnologias usadas

- React 19
- TypeScript
- Vite
- CSS puro
- Lucide React

## Requisitos

Antes de rodar o projeto, tenha instalado:

- Node.js 18 ou superior
- npm

Para verificar:

```bash
node -v
npm -v
```

## Como rodar o projeto

### 1. Abrir a pasta do projeto

No terminal:

```bash
cd d:\Projeto_Base\Nexor
```

### 2. Instalar as dependencias

Se for a primeira vez rodando o projeto:

```bash
npm install
```

### 3. Rodar em desenvolvimento

```bash
npm run dev
```

Depois disso, o Vite vai mostrar no terminal um endereco parecido com:

```bash
http://localhost:5173
```

Abra esse endereco no navegador.

## Como gerar a build de producao

```bash
npm run build
```

Os arquivos finais vao ser gerados na pasta:

```bash
dist
```

## Como revisar a build localmente

Depois de gerar a build:

```bash
npm run preview
```

Isso abre uma versao local da build de producao.

## Estrutura do projeto

```text
src/
  assets/
    media.ts
  components/
    cart/
      CheckoutPanel.tsx
      QuickOrderBar.tsx
    home/
      FeedbackSection.tsx
      GallerySection.tsx
      HeroSection.tsx
      HighlightsSection.tsx
      MenuSection.tsx
    LoadingScreen.tsx
    MenuCard.tsx
    StoreHeader.tsx
  data/
    menuItems.ts
  types/
    store.ts
  App.tsx
  App.css
  index.css
  main.tsx
```

## O que cada parte faz

### `src/App.tsx`

Arquivo principal que controla:

- estado da sacola
- busca
- pagina atual
- subtotal e total
- integracao entre header, home e checkout

### `src/components/home`

Contem as seções da pagina inicial:

- hero principal
- destaques
- galeria
- menu
- feedback

### `src/components/cart`

Contem as partes ligadas ao pedido:

- painel da sacola
- barra rapida de finalizar pedido

### `src/data/menuItems.ts`

Contem os itens do cardapio.

Se quiser alterar nomes, descricoes, preco ou categorias dos produtos, esse e um dos primeiros arquivos para mexer.

### `src/assets/media.ts`

Centraliza as imagens usadas no projeto.

Isso evita caminhos espalhados pelo codigo.

### `src/types/store.ts`

Contem os tipos TypeScript do projeto, como:

- `MenuItem`
- `CartItem`
- `CustomerData`
- `PaymentMethod`

## Como editar o cardapio

Abra:

```bash
src/data/menuItems.ts
```

Cada item segue uma estrutura parecida com esta:

```ts
{
  id: 1,
  title: "Spare Melt",
  category: "Hamburgueres",
  price: 39.9,
  oldPrice: 45.9,
  rating: "4.9",
  description: "Descricao do item",
  image: media.spareMelt,
}
```

Voce pode alterar:

- nome
- categoria
- preco
- descricao
- imagem
- tempo de preparo
- destaque visual

## Como trocar imagens

### 1. Coloque a imagem em:

```bash
src/assets
```

### 2. Importe a imagem em:

```bash
src/assets/media.ts
```

### 3. Use a imagem em:

```bash
src/data/menuItems.ts
```

ou em algum componente da home.

## Como funciona a sacola

A sacola atual permite:

- adicionar item
- alterar quantidade
- remover item
- limpar tudo
- preencher dados do cliente
- escolher pagamento
- montar uma mensagem final para WhatsApp

## Ponto importante antes de publicar

Hoje o link do WhatsApp ainda usa um numero placeholder no projeto.

Se quiser trocar isso, revise o arquivo:

```bash
src/App.tsx
```

e procure pelo link `wa.me`.

## Comandos uteis

Rodar em desenvolvimento:

```bash
npm run dev
```

Gerar build:

```bash
npm run build
```

Visualizar build:

```bash
npm run preview
```

## Observacoes

- O projeto usa TypeScript.
- O CSS ainda esta concentrado principalmente em `App.css`, mas os componentes ja foram separados para facilitar futuras manutencoes.
- A organizacao atual foi feita para que outra pessoa consiga localizar e editar cada area com mais facilidade.

## Proximos passos sugeridos

- separar o CSS por seções
- conectar o WhatsApp oficial da empresa
- criar pagina de produto mais completa
- adicionar backend ou painel administrativo no futuro
# Pinnos
# Pinnos
