# Empreender sem se prender — Trilha de aprendizagem

Site estático em HTML, CSS e JavaScript, baseado nas três imagens enviadas como referência visual.

## Estrutura

- `index.html`: estrutura principal do site.
- `css/styles.css`: identidade visual, layout responsivo e componentes.
- `js/content.js`: conteúdo dos 10 módulos, subtópicos, texto introdutório e links dos vídeos.
- `js/lesson-content.js`: explicações individuais dos 61 subtópicos, exemplos práticos, atividades e fontes oficiais.
- `js/app.js`: navegação, sidebar, player do YouTube e salvamento do progresso.
- `assets/logo.webp`: logotipo exibido no cabeçalho. Para trocar a marca, substitua esse arquivo mantendo o mesmo nome.
- `assets/favicon.png`: ícone da aba do navegador, criado a partir do mesmo logotipo.

## Como abrir

Para testar localmente, abra a pasta no Visual Studio Code e execute o `index.html` com a extensão **Live Server**. Também é possível publicar os arquivos em uma hospedagem de site estático.

O player utiliza a API oficial de incorporação do YouTube e, por isso, precisa de conexão com a internet. O site não precisa de servidor próprio ou banco de dados.

## Como inserir os vídeos

1. Abra `js/content.js`.
2. Localize a aula pelo identificador, como `1.1.1` ou `4.2.2`.
3. No objeto dessa aula, substitua `videoUrl: ""` pelo link do vídeo do YouTube.

Exemplo:

```js
{ id: "1.1.1", title: "Identificar o problema real do cliente e definir o público-alvo", videoUrl: "https://www.youtube.com/watch?v=XXXXXXXXXXX" }
```

São aceitos links no formato `youtube.com/watch?v=...`, `youtu.be/...`, `youtube.com/embed/...` e links de Shorts. Cada subtópico possui seu próprio campo `videoUrl`.

Enquanto o campo `videoUrl` estiver vazio, a aula exibirá somente a mensagem “O vídeo desta aula ainda não foi disponibilizado.”, sem player ou área de vídeo vazia.

A aula é marcada automaticamente como concluída quando o estudante chega ao final do texto (incluindo exemplo, atividade e fontes) ou quando o vídeo do YouTube chega ao fim. Basta concluir uma dessas atividades; não é necessário fazer as duas. A conclusão de um módulo depende de todas as aulas daquele módulo estarem concluídas. O módulo 10 contém sete aulas, porque a seção 10.3 possui três subtópicos.

**Importante:** para que a reprodução funcione, o vídeo precisa permitir incorporação. Alguns vídeos podem ter restrições de idade, região ou incorporação definidas pelo proprietário.

## Como alterar o texto introdutório

No início de `js/content.js`, edite os campos `introTitle`, `introText` e `introButton`, dentro de `window.SITE_CONFIG`.

## Como inserir o Google Ads

O espaço publicitário está na lateral direita em telas maiores e abaixo do conteúdo em telas menores. No `index.html`, localize:

```html
<div class="ad-slot" id="google-ad-slot">
```

Substitua o conteúdo de demonstração pelo bloco de anúncio fornecido pelo Google AdSense. Caso o Google forneça um script global, coloque-o na área indicada pelo comentário `GOOGLE ADS` ou conforme as instruções geradas na sua conta AdSense. A aprovação da conta, o domínio publicado e o código do anúncio são gerenciados diretamente no Google AdSense.

## Salvamento do progresso

O site usa `localStorage` no navegador. As aulas concluídas pela leitura até o final do conteúdo ou pelo término do vídeo permanecem salvas naquele navegador e naquela origem (domínio/localhost). O progresso não é sincronizado entre dispositivos ou navegadores. Limpar os dados do site pode apagar o progresso.

O botão **Zerar meu progresso** apaga as marcações salvas após uma confirmação.

## Quantidade de aulas

A trilha contém 10 módulos e 61 aulas independentes (subtópicos). O item 11, Resumo, é uma página de acompanhamento final, sem vídeo e sem necessidade de conclusão.

## Como personalizar o texto de cada subtópico

Abra `js/lesson-content.js`. Cada aula possui uma chave com seu identificador, por exemplo `"1.1.1"`. Dentro dela, edite:

- `paragraphs`: explicação principal. Você pode adicionar ou remover parágrafos.
- `example`: exemplo aplicado à realidade de um negócio.
- `action`: uma atividade ou orientação prática para o estudante.
- `sources`: links de referência, quando aplicável.

O identificador precisa continuar igual ao da aula em `js/content.js`, pois é ele que conecta o texto à página correta. O texto de cada aula é independente: alterar `1.1.1` não modifica nenhum outro subtópico.

## Atualização e limites do conteúdo

As explicações são material educativo geral. As referências oficiais incluídas nas aulas devem ser consultadas novamente antes de decisões, porque regras tributárias, trabalhistas, municipais e regulatórias podem mudar. O conteúdo não substitui análise de contador, advogado ou órgão competente. Os limites e datas do MEI foram atualizados considerando a Lei Complementar nº 238/2026: R$ 110 mil em 2027 e R$ 140 mil a partir de 2028, além da ampliação para até dois empregados a partir de 2027, observadas as condições legais.
