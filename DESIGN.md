# DESIGN.md — WebSimples Technology

> Design system do site `websimples-site`. Lê isto antes de alterar qualquer
> componente. Formato Google Stitch (9 secções).

## 1. Visual Theme & Atmosphere

**"Engenharia clara, com peso editorial."** Uma abertura full-bleed de
arquitectura quente — pedra, colunas, luz lateral e sombra profunda — dá
passagem a secções de alabastro com tinta carvão e acento azul.

- **Mood:** institucional moderno, preciso, confiante. Sem glow, sem
  gradientes de marketing, sem cartões decorativos sem função.
- **Filosofia:** a fotografia só aparece no herói. Abaixo dela, a linguagem
  visual é tipografia, regras finas, índices e micro-interfaces.
- **Ritmo:** escuro (herói) → escuro (dor) → claro (serviços) → claro-médio
  (produtos) → claro (processo) → escuro (contacto) → escuro (rodapé).
- **Identidade:** o mesmo traço de circuito do logótipo em branco no topo e
  em alabastro no rodapé, sempre como máscara CSS com cor de token.
- **Idiomas:** PT em `/`, EN em `/en`. Alternador com links reais, `hrefLang`
  e `aria-current`.

## 2. Color Palette & Roles

Fonte única: `@theme` em `src/app/globals.css`.

| Token Tailwind | Hex | Papel |
|---|---|---|
| `paper` | `#f4f2ec` | Alabastro quente. Fundo principal. |
| `paper-2` | `#eae6dc` | Warm stone. Superfícies secundárias. |
| `paper-3` | `#ded9cc` | Placeholder e estados vazios. |
| `ink` | `#161616` | Carvão. Texto, marca e botão discreto. |
| `ink-soft` | `#45423d` | Corpo secundário. |
| `muted` | `#6e6a62` | Etiquetas e notas. |
| `signal` | `#3155d6` | Azul: índices, nós, gráficos e destaques. |
| `signal-ink` | `#2442ad` | Variante escura do azul sobre papel. |
| `signal-on-night` | `#a9b9ff` | Variante clara do azul sobre carvão. |
| `live` | `#1e8e5a` | Estado "disponível". |
| `wa` / `wa-hover` | `#1e8e5a` / `#18754a` | **Só** CTA de conversão dentro das secções. |
| `night` / `night-2` | `#161616` / `#1f1f1f` | Bandas escuras. |
| `on-night` | `#f4f2ec` | Texto sobre carvão. |

**Regras de cor**
- Nunca `#000`, `#FFF` em fundos, navy (`#121647`, `#10144a`) ou resíduos azuis.
- O navbar sobre o herói é transparente com texto `paper`; ao passar o
  herói, passa a `bg-paper/95` com texto `ink`.
- O CTA do navbar é um pill de vidro escuro `rgba(22,22,22,.65)` com
  `backdrop-blur-md` — nunca verde.
- Esmeralda apenas no herói, InsightZone e contacto. O botão flutuante é
  carvão com ponto esmeralda.
- Sem glow radial nas secções escuras.

## 3. Typography Rules

| Papel | Família | Tamanho | Peso |
|---|---|---|---|
| H1 (herói) | Bricolage Grotesque | `clamp(2.5rem,5vw,4.25rem)` | 600 |
| H2 (secção) | Bricolage Grotesque | `clamp(1.85rem,1.25rem+2.1vw,2.9rem)` | 700 |
| H3 (item) | Bricolage Grotesque | `clamp(1.2rem,1.05rem+0.5vw,1.45rem)` | 700 |
| Corpo | Instrument Sans | `clamp(1rem,0.96rem+0.18vw,1.075rem)` | 400 |
| Lead | Instrument Sans | `clamp(1rem,0.96rem+0.45vw,1.2rem)` | 400 |
| Etiqueta / índice | IBM Plex Mono | `0.55rem – 0.78rem` | 400/500 |

- H1 do herói: `leading-[1.08]`, `tracking-tight`, branco puro, `text-balance`.
- Ícones utilitários vêm do Lucide; só o nó de circuito é desenho próprio.
- Títulos com `text-balance`; `44ch`–`62ch` de linha no corpo.
- Mono só em etiquetas, índices e dados de interface — nunca em contactos.
- Nunca Inter, Roboto ou Arial.

## 4. Component Stylings

**Herói full-bleed** — `min-h-[92svh]` em telemóvel, `min-h-[100svh]` a
partir de 768 px. Fotografia de arquitectura com `object-cover`, gradiente
`180deg` `rgba(22,22,22,.45 → .15 → .82)` e bloco ancorado em baixo à
esquerda (`pb-14`, `md:pb-20`, `max-w-3xl`). Sem caixa atrás do texto.

**Navbar integrada** — `fixed`, transparente sobre a fotografia, com
logótipo e links em alabastro. Depois do herói: fundo alabastro, texto
carvão, transição de 300 ms. Links: `Soluções`, `Produtos`,
`Como trabalhamos`, `Contacto`.

**Botões** — primitivo `Button` no estilo shadcn/ui (`cva` + Radix Slot +
`cn`), pill (`rounded-full`), borda `1.5px`, `font-semibold`, hover com
`-translate-y-0.5`. Variantes: `wa` (esmeralda), `escura` (carvão), `glass`
(navbar), `ghost` (`ink/20`), `claro` (`on-night/16`).

**Cartões da dor** — cada coluna tem uma fotografia CC0 `aspect-16/9` com
`grayscale-[0.3]` e véu `bg-night/30 mix-blend-multiply`, seguida de uma
micro-interface `paper` com `border-ink/10`, `rounded-[10px]`: bolha de
WhatsApp com badge azul, linha de stock com aviso, e células desalinhadas
contra um total limpo.

**Cartão de produto** — `border` + `border-l-4` azul, fundo `paper`.
Apenas InsightZone; preço `640 MT/mês` intacto; sem cartões "em
desenvolvimento".

**Fotografia** — herói (CC BY-SA 3.0, creditado com ligação e alteração
indicada) e faixas nos cartões da dor (CC0 via Openverse).

## 5. Layout Principles

- Contentor único: `max-w-[1180px]`, `padding-inline: clamp(1.25rem, 4vw, 2.75rem)`.
- Ritmo vertical: `clamp(3.5rem, 8vw, 6rem)` por secção.
- Herói: bloco de texto em `max-w-3xl`, ancorado ao fundo; sem grelha
  visível, sem bento.
- Grelhas de 3 colunas (dor, passos); produto num único cartão em 2 colunas.
- Breakpoints: `560px`, `768px`, `860px`, `981px`.
- **Rotas:** `/` (PT) e `/en` (EN), shell partilhado `RootShell`, conteúdo
  em `src/content/site.ts` (`CONTENT[locale]`).

## 6. Depth & Elevation

Sem sombras gerais. A hierarquia vem de peso, cor e espaço.

- O herói usa apenas o gradiente direcional — nenhuma sombra ou caixa.
- Bordas: `ink/10–14` (separadores), `ink/20` (contornos interactivos),
  `white/15` (pill de vidro).
- Micro-cartões: fundo `paper`, bordo `ink/10`, sem sombra.

## 7. Do's and Don'ts

**Fazer**
- Usar tokens; nunca escrever hex directamente num componente.
- Todo o texto em `src/content/site.ts`, nas duas variantes.
- Passar `locale` aos botões para a mensagem de WhatsApp correcta.
- Garantir contraste do texto branco sob o gradiente do herói.
- Marcar `data-reveal` e manter o fallback sem JS.
- Atribuir créditos de fotografia com ligação e licença.

**Não fazer**
- Adicionar navy, segundo acento ou botão verde no navbar.
- Usar `#000`, `#FFF` em fundos, glow radial ou gradientes néon.
- Usar emojis como ícones.
- Centrar o herói ou transformar serviços em grelha de cartões.
- Reintroduzir produtos "em desenvolvimento" ou clientes falsos.
- Animar propriedades de layout; usar só `transform`/`opacity`.
- Exceder 0.35 s nas revelações ou 60 ms no cascateamento.

## 8. Responsive Behavior

| Largura | Comportamento |
|---|---|
| `≥ 981px` | Navbar completa; herói 100svh; rodapé em 3 colunas. |
| `768 – 980px` | Navbar completa; herói 100svh; conteúdo em coluna. |
| `≤ 860px` | Menu hamburger; dor e passos em coluna. |
| `≤ 560px` | Herói 92svh; botões a 100%; micro-cartões empilhados. |

- Alvos de toque mínimos de 44 px.
- Sem scroll horizontal em nenhuma largura (verificado a 390 px em PT e EN).
- O botão flutuante aparece depois do herói e some ao chegar ao contacto.

## 9. Agent Prompt Guide

**Paleta em uma linha:** alabastro `#f4f2ec`, carvão `#161616`, azul
`#3155d6`, esmeralda `#1e8e5a` (só CTA), stone `#eae6dc`.

**Rotas em uma linha:** `/` = PT, `/en` = EN; conteúdo em `CONTENT[locale]`.

**Ao acrescentar uma secção:**
1. Fundo `paper` ou `night` — nunca outro.
2. `<Eyebrow>` + `<h2 className="… text-balance">`.
3. Numerar itens com `<Index>`.
4. `data-reveal` nos blocos; transição curta (0.34 s ease-out).
5. Texto escrito em `pt` e `en`; `locale` passado a qualquer botão.

**Ao acrescentar uma imagem:** Justificar o uso editorial, optimizar com
`sharp`, dar `alt` descritivo e creditar fonte/licença/alteração no rodapé.
