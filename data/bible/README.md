# data/bible — Bíblia completa (somente Almeida 1911, domínio público)

**Só `almeida1911`.** (Bíblia Livre removida; **Bíblia Livre = CC-BY-3.0-BR, não CC0.**)

## Conteúdo
- `translations.json` (só `almeida1911`, `default=single=almeida1911`, `applied=true`, `verified=false`, `needs_review`). 
- **`almeida1911.json`: João Ferreira de Almeida 1911, 66 livros + 31.102 versículos**, convertida de **`BibliaJFAAL/JFAAL original/1911-JFAAtualizada.json`** (PD base; projeto MIT + JFAAL atualizado CC-BY + atribuição; `translation` "Almeida Atualizada"; não `atualizada/`). 

## Estado
- `applied` (Bíblia + versículo renderizado) = true; `translation.applied`(110)=false; `verified_against_source=false`; `needs_review=true`. 
- `getVerseText` + `lookupVerse` + fallback; `story-verse` + `atual-versiculo`. 
- Cache offline no service worker. bump `content_version`. 
- Ver `NOTICE.md`, `REVISAO_BIBLICA_AUTO.md`, `REVISAO_TEOLOGICA.md`, `TRANSLATIONS.md`.
