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

A licença comercial deste projeto **não** recobre automaticamente `assets/images/`,
`assets/images_nao_usadas/`, `assets/images.zip`, `assets/images/NOVAS IMAGENS/`
nem `assets/biblekids_logo.ico`. Procedência encontrada:

- `PROMPTS_BING_10_HISTORIAS.md` indica que imagens foram geradas com
  **Bing Image Creator** (Microsoft) a partir de prompts incluídos no repo.
  Direitos sobre imagens geradas por IA dependem dos **termos do serviço** de
  geração vigentes na data de criação; confirme se concedem uso comercial.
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
