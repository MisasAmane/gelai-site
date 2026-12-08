# Site Gelaí

Site institucional e informativo da Gelaí: copos de gelo saborizados, Pinhais (PR).
É um site estático (HTML, CSS e JS), sem servidor e sem banco de dados, feito para o GitHub Pages.

## Páginas

- `index.html`: início
- `sobre.html`: quem somos
- `produtos.html`: produtos
- `especificacoes.html`: informações técnicas

## Onde editar

| O quê | Arquivo |
|---|---|
| Número do WhatsApp, mensagem pronta, Instagram | `assets/js/main.js` (objeto `GELAI`, no topo) |
| Fichas técnicas (ingredientes, tabela nutricional, EAN) | `assets/js/specs.js` (lista `PRODUTOS`) |
| Cores, fontes, layout | `assets/css/style.css` |
| Imagens | `assets/img/` |

Morango e Laranja estão com `pendente: true` em `specs.js`. Quando chegarem os dados do rótulo, preencha os campos copiando o formato dos outros sabores e apague o `pendente`.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub (por exemplo, `gelai-site`).
2. Envie **somente** estes itens: `index.html`, `sobre.html`, `produtos.html`, `especificacoes.html`, a pasta `assets/` e este `README.md`.
   Não envie `_trabalho/` (arquivos de trabalho e originais) nem `.claude/`.
3. No repositório, abra **Settings → Pages**, em *Source* escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`, e salve.
4. Em alguns minutos, o site fica em `https://SEU-USUARIO.github.io/gelai-site/`.

Para usar um domínio próprio depois, configure em **Settings → Pages → Custom domain**.

## Imagens ilustrativas

Os copos montados digitalmente usam a classe CSS `ilustrativa`, que coloca a marca d'água discreta "imagem ilustrativa". Use a mesma classe em qualquer nova montagem.
