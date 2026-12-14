# NOTICE — Componentes de terceiros e procedência de conteúdo

Este projeto (**BibleKids**) é distribuído sob uma **licença comercial
proprietária de uso único (venda única)** — ver `LICENSE` — para o **código e
conteúdo original** de Fabio Alves. O comprador adquire uma licença para **uso
pessoal e comercial**, **não podendo revender, redistribuir ou sublicenciar** a
Aplicação nem seu código-fonte.

Porém, esta licença comercial **não cobre** componentes de terceiros nem
materiais de procedência externa; estes **não** são relicenciados e mantêm seus
próprios termos. Revise cada item abaixo antes de vender ou redistribuir o
projeto comercialmente.

> Isto não é parecer jurídico. Para uso comercial sério, confirme cada item
> abaixo com as fontes originais (e, se necessário, com um advogado).

---

## 1. Bibliotecas de terceiros embutidas (vendored)

| Componente | Onde | Licença original |
|---|---|---|
| **html2pdf.js** | `assets/html2pdf.bundle.min.js` | MIT (Copyright © Erik Koopmans). O próprio bundle aponta para `html2pdf.bundle.min.js.LICENSE.txt`, que foi **restaurado** em `assets/`. |
| **html2canvas** | dentro do bundle html2pdf | MIT (Copyright © Niklas von Hertzen) |
| **jsPDF** | dentro do bundle html2pdf | MIT |
| **DOMPurify** | dentro do bundle html2pdf | Apache-2.0 **ou** MPL-2.0 (dual, à escolha) |
| **core-js** / `@babel/runtime-corejs3` | dentro do bundle html2pdf | MIT |
| **canvg**, **pako**, **fflate**, **fast-png**, **iobuffer**, **stackblur-canvas**, **svg-pathdata**, **rgbcolor**, **raf**, **performance-now** | dentro do bundle html2pdf | MIT / Zlib (ver `assets/html2pdf.bundle.min.js.LICENSE.txt`) |
| **docx.js** (`docx`) | `assets/docx.umd.js` | MIT |

O arquivo `assets/html2pdf.bundle.min.js.LICENSE.txt` contém os avisos de
copyright e licença exigidos. **Mantenha-o junto do bundle.** O bundle também
referencia `html2pdf.bundle.min.js.map` (source map), que não está incluído no
repositório; isso não afeta o uso, apenas depuração no navegador.

## 2. Dependências carregadas via CDN (em tempo de execução)

`index.html` carrega estes recursos da internet; eles **não** são copiados para
este repositório, mas são redistribuídos ao usuário final em tempo de execução:

| Recurso | Origem | Licença |
|---|---|---|
| **Tailwind CSS** | `https://cdn.tailwindcss.com` | MIT |
| **Lucide Icons** | `https://unpkg.com/lucide@latest` | ISC |
| **Google Fonts — Poppins** | `fonts.googleapis.com` / `fonts.gstatic.com` | SIL Open Font License 1.1 |
| **Google Fonts — Inter** | `fonts.googleapis.com` / `fonts.gstatic.com` | SIL Open Font License 1.1 |

Observações para uso comercial:
- Requer **acesso à internet** para carregar CSS/JS/fontes. Para um produto
  comercial robusto/offline, considere **self-hospedar** Tailwind, Lucide e as
  fontes (Poppins/Inter são OFL e podem ser embarcadas, mantendo o aviso de
  licença da fonte).
- `lucide@latest` sem versão fixa pode mudar; fixe uma versão em produção.

## 3. Textos bíblicos (versículos) — VERIFICAR ANTES DE USO COMERCIAL

O projeto exibe e incorpora **textos bíblicos** (versículos, histórias e
citações) nos 4 idiomas (pt, en, es, fr), em `index.html`, `data/` e nos
arquivos gerados (PDF/DOCX).

**A licença comercial deste projeto NÃO cobre os textos bíblicos.** Traduções bíblicas
podem ser:
- **Domínio público** (uso comercial livre), ou
- **Protegidas por direitos autorais** pela sociedade bíblica/editora
  (muitas traduções modernas restringem reprodução comercial).

**Achados neste repositório:** não há, no código, um nome explícito de tradução
nem aviso de licença da tradução usada. Os versículos em português **parecem**
a *Almeida* clássica, mas isso **não foi confirmado**; o app não declara as
versões usadas em inglês, espanhol e francês.

**NVI:** `webfetch` confirmou que **NVI** existe (**NVI-PT** Português, **NVI-ES** Espanhol, **NIV** English; **não há NVI-FR**; Francês→BDS/LSG/NEG1979/SG21), mas é **protegida** (*"NVI® © 1999, 2015, 2022 por **Biblica, Inc.**… Usado con permiso… **All rights reserved worldwide**"* + **Editora Vida**). **Venda comercial exige licença** da editora + atribuição; **não** raspar BibleGateway; **não** há dados NVI no app. O app **não usa NVI** + tradução **não identificada** + versículos **truncados**. 

**Correções seguras aplicadas:** removido fallback inventado `versiculo`="O Senhor é bom em todo o tempo."; `gerarAulaDinamica`/Pollinations removidos; `Filipenses 4:13` hardcoded removido; `aplicacao_pratica`→texto. **Não** fabricamos NVI. 

**Auditoria automática:** `REVISAO_BIBLICA.md` — **6 truncados** + **13** livro-diferente (revisar; muitos temáticos OK) + `atividades`=`TEMAS_PADRAO.davi` em toda história. **Revisão teológica** + licença ainda necessárias. 

**Domínio público (escolha implementada como metadado/pipeline, NÃO aplicado ao texto):** `data/version.json.translation` (`current:unknown`, `target:public-domain`, `applied:false`, por idioma: PT só Almeida 1911, EN KJV✅/WEB, ES RV1909, FR Segond1910, `attribution_required`, `needs_review`, `verified_against_source:false`). `TRANSLATIONS.md`. Pipeline `scripts/remap_verses_kjv.js` (KJV Public Domain via bible-api; grava **draft** + relatório `verified:false`, **não** sobrescreve; **não executado**; mapa PT→EN incompleto; revisão teológica obrigatória). **Não afirma que 110 já são domínio público.** 

**Bíblia inteira agora (PD):** `data/bible/almeida1911.json` — **66 livros + 31.102 versículos** de **João Ferreira de Almeida 1911**, convertido de **`original/1911-JFAAtualizada.json`** do repo **`BibliaJFAAL/JFAAL`** (`https://github.com/BibliaJFAAL/JFAAL`, domínio público base-1911; `translation` interna **"Almeida Atualizada"**; `abbreviation almeida`; typo "Ferreeira"). **Projeto repo: MIT** + **texto JFAAL atualizado: CC-BY-3.0-BR © Marcos Cristiano Alves Ferreira + atribuição** — **mas usamos `original/` (1911 PD), NÃO `atualizada/JFAAL`**. `applied` (Bíblia inteira + versículo)=true; `verified_against_source=false`; `needs_review=true`; **110 histórias não remapeadas**; **não verificado canonicidade**; **não revisão teológica**. **Somente `almeida1911`; Bíblia Livre removida; **NÃO é CC0** — **CC-BY-3.0-BR** (`blivre/BibliaLivre` `LICENCA.md`); não usada.** **Padrão `almeida1911`.** **Atribuição conforme fonte.** 

**Ação recomendada para uso comercial:** verifique a procedência e a licença de
**cada** tradução usada. Se precisar de base livre, prefira traduções de
domínio público, por exemplo:
- Português: **Bíblia Livre** (CC0 / domínio público) ou **Almeida 1819**;
- Inglês: **King James Version (KJV)** ou **World English Bible (WEB)**;
- Espanhol: **Reina-Valera 1909** ou **RV1960 com autorização**;
- Francês: **Louis Segond 1910** (domínio público).

Adicione ao `NOTICE`/cartela de impressão a **atribuição exigida** pela
tradução escolhida. Os **enunciados pedagógicos, narrativas e quizzes** escritos
por Fabio Alves são conteúdo original e seguem a licença comercial deste
projeto; o **texto literal dos versículos** segue a licença da tradução.

## 4. Imagens e arte — VERIFICAR PROCEDÊNCIA ANTES DE USO COMERCIAL

### Geração desativada
A aplicação **não gera histórias** nem **gera imagens**. `gerarAulaDinamica` e o
serviço externo **Pollinations.AI** (`image.pollinations.ai`) foram **removidos**;
**não há chamadas de API de imagem** nem chave. Sem correspondência no catálogo
curado, o app **avisa** em vez de inventar. As histórias vêm de catálogo fixo
(`data/`, 100 + 10 = 110; `data/version.json` p/ atualização). 
**182 imagens referenciadas estão ausentes** (`MISSING_IMAGES.md`); usa **fallback
local** `assets/images/creation_pixar.jpg` até você adicionar as imagens pré-geradas.
(App é **PWA**: `manifest.webmanifest` + `sw.js`; cacheia app+conteúdo; **CDN**
externo só se online — self-hospedar p/ offline total.)

A licença comercial deste projeto **não** recobre automaticamente `assets/images/`,
`assets/images_nao_usadas/`, `assets/images.zip`, `assets/images/NOVAS IMAGENS/`
nem `assets/biblekids_logo.ico`. Procedência encontrada:

- `PROMPTS_BING_10_HISTORIAS.md` indica que imagens foram geradas com
  **Bing Image Creator** (Microsoft) a partir de prompts incluídos no repo, e o
  autor confirma que **as imagens foram criadas no Bing**.
  Direitos sobre imagens geradas por IA dependem dos **termos atuais do
  Bing Image Creator/Microsoft** para **uso comercial** e redistribuição na
  data de criação; confirme que concedem **uso comercial** e que não há
  conteúdo protegido (personagens/marcas/texto) embutido.
- Várias imagens geradas com estilo **"Disney Pixar-style" / "Pixar"** e nomes
  `storybird_*`. **Marcas:** citar "Disney/Pixar/Storybird" como estilo não é
  endosso; para uso comercial, considere renomear o estilo (ex.: "3D infantil
  estilo animação") e garantir que as imagens não contenham personagens
  protegidos.
- Há conteúdo de **domínio público** documentado no histórico (ex.: obra
  histórica de **Carl Bloch**, que faleceu em 1890; arte `carl_bloch_bethesda`
  listada em `imagens_nao_usadas.txt`, não usada no app).
- A pasta `assets/images_nao_usadas/` (88 arquivos) e `assets/images.zip`
  contêm material não usado pelo app; **não** precisa ser redistribuído em um
  produto comercial.

**Ação recomendada:** confirme, imagem a imagem, que você detém os direitos ou
que a origem (IA/domínio público/própria) permite uso comercial; guarde os
comprovantes.

## 5. Documentos (.docx)

`Manual_Aulas_Escola_Biblica_Infantil.docx` e
`Projeto_Gerador_Aulas_Biblicas_Antigravity.docx` são manuais produzidos no
projeto; trate-os como conteúdo original sujeito à licença comercial deste
projeto, salvo menção contrária dentro dos arquivos.

## 6. Nome e marca

A licença comercial de código não concede direito sobre o nome **"BibleKids"**, logotipo
ou marcas de terceiros citadas. Verifique registros antes de uso comercial de
marca.
