# VassCommerce Web

Painel de produtos em React (Vite) que consome a VassCommerce API (Spring Boot): lista, filtra, cadastra, edita e exclui produtos.

## Pré-requisitos
- Node.js LTS (22 ou 24) e npm
- JDK 17 ou mais novo (só para rodar a API)
- O arquivo `vasscommerce-api.jar` (fornecido pelo professor)

## Como rodar
1. **API** (terminal 1, na pasta onde está o `.jar`):
   ```
   java -jar vasscommerce-api.jar
   ```
   Espere aparecer `Started VassCommerceApiApplication`. A API fica em http://localhost:8080 e a documentação (Swagger) em http://localhost:8080/swagger-ui.html. Os dados ficam em memória: ao reiniciar a API, voltam aos dados de exemplo.
2. **Front-end** (terminal 2, na pasta do projeto):
   ```
   npm install
   npm run dev
   ```
   Abra http://localhost:5173. O Vite repassa tudo que começa com `/api` para a porta 8080 (proxy), então não há problema de CORS.
3. **Versão de produção (opcional)**:
   ```
   npm run lint
   npm run build
   npm run preview
   ```
   Abre em http://localhost:4173 (a API precisa estar rodando).

## Telas
- **Vitrine:** cartões de produto com preço promocional riscado e aviso "Esgotado". Filtro por categoria (faz nova requisição à API) e busca por nome (filtra o que já chegou, sem requisição). Cada cartão tem os botões Editar e Excluir (com confirmação).
- **Formulário de produto:** o mesmo formulário cadastra e edita. Erros de validação da API aparecem sob cada campo (HTTP 400) e erros de regra de negócio aparecem no topo (HTTP 422).

## Organização das pastas
```
src/
  App.jsx                  controla a tela atual e o aviso
  main.jsx                 liga o React ao index.html
  index.css                variáveis de cor e estilos globais
  shared/                  o que qualquer feature pode usar
    api/http.js            request(): a única função que chama fetch
    components/            Aviso, Cabecalho, Campo
    utils/formatarMoeda.js brl()
  features/
    catalogo/              tudo sobre produtos e categorias
      services/            chamadas HTTP, uma função por endpoint
      hooks/               useProdutos, useProduto, useCategorias
      components/          ProdutoCard, ListaProdutos, FiltroProdutos, ProdutoForm
      pages/               CatalogoPage, ProdutoFormPage
      utils/               conversão formulário <-> DTO e validação mínima
```

A página orquestra, o componente desenha, o hook busca dados, o serviço fala HTTP e `request()` é o único `fetch` do projeto.

## Autoria
Rafaela Barbosa Da Silva — Laboratório de Programação FullStack, Univassouras.