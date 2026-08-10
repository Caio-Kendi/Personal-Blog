# Portfólio - Nakashima, Caio

Portfólio/currículo de desenvolvedor. HTML, CSS e JavaScript puro - sem build, sem
dependências, sem `npm install`. Abra o `index.html` no navegador e funciona.

Fundo preto, letras brancas, cinza para o resto. Tema único: não existe modo claro.

---

## Rodando

Duplo clique em `index.html` já funciona. Para um servidor local (recomendado, porque
a página de projeto usa `?p=slug` na URL):

```powershell
# Python
python -m http.server 5173

# ou Node
npx serve .
```

Depois abra <http://localhost:5173>.

---

## Onde editar o quê

| O que você quer mudar | Arquivo |
| --- | --- |
| Nome, bio, projetos, stack, trajetória, contato, fotos | `assets/js/data.js` |
| Rótulos da interface (menu, títulos de seção, botões) em PT e EN | `assets/js/i18n.js` |
| Cores, tipografia, espaçamento, layout | `assets/css/style.css` (bloco `:root`) |
| Estrutura das seções da home | `index.html` |
| Estrutura do estudo de caso | `project.html` + `assets/js/project.js` |
| Título da aba, descrição, imagem de compartilhamento | `<head>` de `index.html` |

**99% do que você precisa está em `data.js`.** Todo placeholder está entre
`[colchetes]` - use Ctrl+F por `[` para achar tudo que falta preencher.

### Campos bilíngues

Qualquer campo escrito como `{ pt: "...", en: "..." }` tem versão nos dois idiomas.
Campos simples (nome, e-mail, tecnologias) são iguais nos dois.

```js
tagline: { pt: "Desenvolvedor · IA Aplicada", en: "Developer · Applied AI" },
```

### As partes da home

| Onde aparece | Campo em `data.js` |
| --- | --- |
| Nome gigante (uma linha por item do array) | `SITE.headline` |
| Linha abaixo do nome | `SITE.tagline` |
| "Para contato profissional…" | `SITE.email` |
| Bloco "Apresentação" da coluna direita | `SITE.intro` |
| Localização / Experiência / Foco / Status | `SITE.city`, `SITE.experience`, `SITE.focus`, `SITE.available` |
| Frase grande da seção Sobre mim | `SITE.about.lede` |
| Parágrafos da seção Sobre mim | `SITE.about.paragraphs` |
| Grade de dados no fim de Sobre mim | `SITE.about.facts` |
| Trajetória profissional | `EXPERIENCE` |
| Bloco "Extra profissional", no fim da Trajetória | `EXTRA` |
| Seção Notas | `NOTAS` |

### Como as seções se dividem

A separação existe para nenhuma informação aparecer duas vezes:

- **`PROJECTS`** — tudo que você construiu, inclusive as empresas próprias. Um projeto
  marcado com `estudo: true` sai do índice numerado e cai no bloco "Em estudo" logo
  abaixo, mas continua tendo página de estudo de caso normalmente.
- **`EXPERIENCE`** — só vínculo formal e formação. As empresas próprias **não** entram
  aqui: elas já têm estudo de caso em `PROJECTS`, e repetir fazia o currículo dizer a
  mesma coisa duas vezes.
- **`EXTRA`** — o que é seu e não é trabalho.
- **`NOTAS`** — parágrafo único por item, sem página de post e sem data. Servem para
  mostrar critério, então prefira decisão a tutorial: o que estava em jogo, o que você
  escolheu e por quê.

`SITE.experience` já vem com a unidade escrita (`"1+ ano com IA"`) em vez de um número
solto: concatenar número e palavra quebrava no singular.

O nome é limitado a duas linhas curtas por causa do tamanho da fonte. Se o seu nome
for muito mais longo que "NAKASHIMA, CAIO", reduza o `clamp()` de `.hero__title` no
CSS - as linhas têm `overflow: hidden` por causa da animação e o excesso seria cortado.

### Fundo animado do hero

Quatro clipes se revezam atrás do nome, um por vez, definidos em `SITE.heroMotion`:

```js
heroMotion: {
  clips: ["Videos/Hero/video.mp4", "Videos/Hero/video 2.mp4", ...],
  poster: "Videos/Hero/poster.jpg",
  intro: 800,      // ms do fade só na primeira aparição, saindo do poster
  shuffle: true,   // false = toca sempre na ordem da lista
},
```

Como funciona e por quê:

- **Todo clipe termina no mesmo quadro em que começa.** É isso que permite a ordem
  sorteada (só não repete o clipe que acabou de tocar) e é isso que torna a emenda
  invisível.
- **A troca é um corte seco**, sem transição nenhuma: no evento `ended` de um clipe, o
  outro entra no mesmo instante. Medido em execução real, o intervalo entre o fim de um
  e o início do outro fica em **0 a 1 ms**. Um fade aqui só embaçaria uma emenda que já
  não aparece.
- **A camada de trás fica carregada e parada no quadro 0** - que é exatamente o quadro
  em que a da frente vai terminar. Então, mesmo que o `play()` demore alguns
  milissegundos, o que está na tela é a mesma imagem: não há salto nem piscada.
- **A imagem nunca para.** Se o próximo clipe ainda não estiver pronto na virada, o
  atual recomeça do zero - como o fim é igual ao começo, reiniciar também não aparece.
  Uma rede de segurança ainda devolve o `play()` se o navegador pausar o vídeo (volta de
  aba em segundo plano, política de autoplay, troca de rede).
- **Só um clipe baixa por vez.** O próximo é pedido depois que o atual começou, nunca
  junto com a página. São ~12,5 MB por arquivo, 50 MB no total.
- **O poster aparece antes do primeiro clipe chegar** e é o que fica para quem tem
  `prefers-reduced-motion` ligado ou está no modo de economia de dados - nesses casos
  nenhum vídeo é baixado.

Para trocar os clipes, jogue os arquivos em `Videos/Hero/` e atualize a lista. Não é
preciso informar a duração - o próprio vídeo diz. Para desligar tudo e ficar só no
poster, deixe `clips: []`.

> O corte seco depende de os clipes realmente terminarem onde começam. Se um clipe novo
> não fechar o ciclo, a emenda dele vai aparecer - e só a dele.

Os quatro clipes atuais estão em 1936×1080, 5,04 s cada.

**Ajuste fino do visual** - tudo no `style.css`:

| Seletor | O que controla |
| --- | --- |
| `.hero__clip` | `brightness`/`contrast` do vídeo e o enquadramento (`object-position`). O `transition: none` aqui é proposital - é o que mantém o corte seco |
| `.hero__media::after` | o scrim que segura a legibilidade do texto por cima do vídeo |
| `.hero__media` (`mask-image`) | o fade nas quatro bordas |
| `.hero__media` (`left`/`right`) | o sangramento de borda a borda da janela |

Dois detalhes que não são decorativos:

- `height: 110%` com `top: -3%` existe para cortar as **tarjas de legenda** que os
  clipes trazem no topo e no rodapé do quadro, além da moldura preta fina.
- O bloco de contenção de um elemento absoluto é a *padding box* do ancestral, que já
  começa depois da barra lateral - por isso o `--gutter` não entra na conta do
  sangramento. E `--sbw` (largura da barra de rolagem, medida no JS) desconta o que o
  `100vw` conta a mais, senão sobra vídeo para fora da janela em telas largas.

### Barra lateral

A barra da esquerda não tem fundo: o vídeo do hero passa por baixo dela. A legibilidade
vem de `text-shadow` no `.side` e `drop-shadow` nos ícones, não de uma tarja. No mobile
ela vira uma faixa no topo com `backdrop-filter: blur()`, porque ali ela fica por cima
do conteúdo que rola.

### Fotos

```js
photos: {
  hero:   null,                    // marca d'água atrás do nome - desligada
  about:  "fotos/Profile 2.png",   // retrato da seção Sobre mim
  avatar: "fotos/Profile.png",     // círculo pequeno no topo da barra lateral
},
```

`hero` está em `null` porque os GIFs assumiram o fundo - os dois juntos embolavam. Para
ter a silhueta por cima da animação, aponte de volta para `"fotos/Profile.png"`.

Elas usam o mesmo truque: os PNGs têm **fundo preto sólido**, e o CSS aplica
`mix-blend-mode: screen`, que apaga o preto e deixa só o círculo. Não precisa recortar
nada no editor de imagem. Imagem com fundo transparente também funciona.

Como a paleta é monocromática, o CSS dessatura as fotos e levanta o brilho para o azul
do círculo virar cinza. Se trocar as imagens e o resultado ficar escuro ou claro demais,
ajuste os `filter` no `style.css`:

| Seletor | O que controla |
| --- | --- |
| `.hero__photo` | marca d'água: `opacity`, `brightness`, posição e tamanho |
| `.about__portrait` | retrato: `brightness(4.4)` é o que ilumina o círculo |
| `.side__avatar` | avatar da lateral |

### Adicionando um projeto

Adicione um objeto ao array `PROJECTS` em `data.js`. A linha no índice da home **e** a
página de estudo de caso são geradas automaticamente - não precisa criar HTML novo.

```js
{
  slug: "meu-projeto",          // vira project.html?p=meu-projeto - sem espaço/acento
  title: { pt: "Meu Projeto", en: "My Project" },
  year: "2026",                 // aceita { pt: "Em curso", en: "Ongoing" } também
  tags: ["React", "Node"],      // aparecem na linha do índice, iguais nos dois idiomas
  role: { pt: "Full-stack", en: "Full-stack" },
  client: { pt: "Pessoal", en: "Personal" },
  summary: { pt: "Uma linha.", en: "One line." },
  stack: ["React", "Node.js"],  // lista completa na página do projeto
  links: { live: "https://...", repo: "https://github.com/..." },
  img: "assets/img/meu-projeto.jpg",  // ou null para usar a placa cinza
  gallery: 3,                   // blocos de imagem na página do projeto
  body: {
    pt: [{ h: "O problema", p: "..." }, { h: "O que eu fiz", p: "..." }],
    en: [{ h: "The problem", p: "..." }, { h: "What I did", p: "..." }],
  },
}
```

A ordem do array é a ordem no site. O número (`01`, `02`…) vem da posição.

### Redes sociais

O campo `icon` define qual ícone aparece na barra lateral. Valores aceitos:
`linkedin`, `instagram`, `github`, `mail`, `x`. Sem `icon`, o link aparece só na seção
Contato. Para adicionar um ícone novo, inclua o `path` do SVG no objeto `ICONS` em
`main.js` **e** em `project.js`.

### Imagens de projeto

Crie `assets/img/` e coloque os arquivos lá. Onde `img` for `null`, o site desenha uma
placa cinza texturizada no lugar - então **funciona bem sem nenhuma imagem de projeto**.

Formato sugerido: capa 1600×1200 (4:3), OG 1200×630.

---

## Recursos que já estão prontos

- **PT/EN** no interruptor do canto superior direito, preferência salva no
  `localStorage` e detecção automática pelo idioma do navegador.
- **Currículo em PDF**: o botão "Salvar como PDF" chama a impressão do navegador, e
  existe um `@media print` completo no CSS que inverte a página para fundo branco e
  texto preto. Sai em **2 páginas**, que é a norma de currículo. Para caber, a impressão
  esconde o que é leitura de tela: os parágrafos longos do Sobre, a seção Notas e o
  rodapé do índice de projetos. Se acrescentar conteúdo, confira a contagem de páginas
  antes de mandar.
- **Prévia no cursor** ao passar o mouse nos projetos, cursor customizado, barra de
  progresso de leitura, relógio ao vivo do seu fuso na barra lateral.
- **Acessibilidade**: link de pular para o conteúdo, foco visível, `aria-label` nos
  controles, e tudo desligado sob `prefers-reduced-motion`.

---

## Trocando a paleta ou a tipografia

Tudo vive no `:root` do CSS:

```css
:root {
  --paper: #000000;   /* fundo */
  --ink:   #ffffff;   /* texto */
  --muted: #8b8b8b;   /* texto secundário */
  --faint: #5c5c5c;   /* rótulos e metadados */
  --cement: #4a4a4a;  /* placas de imagem */
}
```

As fontes vêm do Google Fonts no `<head>` de cada HTML: **Jost** (200/300/400) para
tudo que é texto e **DM Mono** para os rótulos pequenos em caixa alta. Para trocar,
mude o `<link>` e as variáveis `--sans` e `--mono`.

A granulação de toda a página é o `.grain`: um filtro `feTurbulence` SVG embutido em
`--noise`, sem imagem externa.

---

## Deploy

Como é site estático, qualquer host serve.

**GitHub Pages** - crie o repositório, suba os arquivos e ative Pages:

```powershell
git init
git add .
git commit -m "portfolio"
git branch -M main
git remote add origin https://github.com/USUARIO/USUARIO.github.io.git
git push -u origin main
```

Em *Settings → Pages*, escolha branch `main` / pasta `/root`.

**Netlify ou Vercel**: arraste a pasta na interface, ou conecte o repositório. Não há
comando de build - deixe o campo de build vazio e a pasta de publicação como a raiz.

> A pasta se chama `fotos` com acento nenhum e sem espaço, mas o arquivo
> `Profile 2.png` **tem** espaço no nome. Funciona (o JS faz `encodeURI`), mas se
> quiser evitar dor de cabeça em algum host, renomeie para `Profile-2.png` e ajuste
> `SITE.photos` no `data.js`.

---

## Antes de publicar

O que ainda está `[entre colchetes]` em `data.js` - use Ctrl+F por `[` para achar:

- [ ] **Usuários das redes**: LinkedIn, Instagram e GitHub (`SITE.socials`)
- [ ] **Ano e stack** dos projetos 01, 02 e 03
- [ ] **Datas** da trajetória e nome das instituições
- [ ] **Números de resultado** nos estudos de caso (clientes, tempo de entrega, campanha)
- [ ] Detalhes que só você sabe: repasse aos produtores da Vault, laboratórios e
      certificações de segurança, clientes da Parallel que podem ser citados

E o resto:

- [ ] Trocar `<meta name="description">` em `project.html`
- [ ] Capas dos projetos: nenhum tem `img`, então todos mostram a placa cinza
- [ ] Stack técnica dos projetos 01 a 04 (o bloco some da página enquanto `stack: []`)
- [ ] Testar o PDF (Ctrl+P, deve dar 2 páginas) e a versão mobile

## Imagem de compartilhamento

`assets/img/og.png` está pronta em 1200×630 e referenciada no `<head>` do `index.html`.

Ela **não é uma captura do site**: é um card montado em `assets/img/og-fonte.html`, com a
mesma tipografia, a mesma silhueta e o mesmo grão. Para atualizar depois de mudar nome ou
cargo, edite o molde e gere de novo com o Chrome:

```powershell
# ajuste o caminho do chrome.exe se for diferente
$chrome = "C:\Program Files\Google\Chrome\Application\chrome.exe"
& $chrome --headless=new --disable-gpu --window-size=1200,630 `
  --default-background-color=00000000 `
  --screenshot="assets\img\og.png" "assets\img\og-fonte.html"
```

Se as fontes saírem erradas na captura, é porque o Google Fonts não terminou de carregar:
espere alguns segundos a mais ou gere com o navegador aberto.
