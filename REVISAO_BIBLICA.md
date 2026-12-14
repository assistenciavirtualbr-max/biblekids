# REVISÃO BÍBLICA (automática) — verificar + revisão teológica

> **Tradução NÃO identificada**; **não é NVI**; versículos podem estar **incompletos**. Requer **revisão teológica** + licença da tradução (NVI→**Biblica/Editora Vida** ou domínio público). Não é parecer jurídico.

## Achados automáticos

- **Truncados (contêm `...`):** 6
- **Livro do versículo ≠ livro da história (muitos temáticos OK, mas revisar):** 13

## Correções já aplicadas (seguras, sem fabricar)
- Removido fallback inventado `versiculo`="O Senhor é bom em todo o tempo."; sem texto→""; sem ref→referência da história.
- `gerarAulaDinamica`/Pollinations removidos; `Filipenses 4:13` (hardcoded) removido.

## Pendente NVI
NVI protegida (**Biblica** + **Editora Vida**); **comercial exige licença**; **NVI-PT/NVI-ES/NIV** existem, **NVI-FR não**; app não tem dados NVI; tradução atual não identificada. Reapontar exige fonte licenciada + mapear 110 + revisão teológica + atribuição.

## Truncados
- `msg_008_jaco_escada` (Gênesis 28:15): Eis que estou contigo, e te guardarei por onde quer que fores... não te deixarei.
- `msg_020_rute_noemi` (Rute 1:16): Disse, porém, Rute: Não me instes para que te abandone... porque aonde quer que tu fores irei eu, e onde quer que pousares, ali pousarei eu; o teu povo é o meu povo, o teu Deus é o meu Deus.
- `msg_057_grande_comissao` (Mateus 28:19–20): Portanto ide, fazei discípulos de todas as nações... E eis que eu estou convosco todos os dias, até a consumação dos séculos.
- `msg_061_bom_samaritano` (Lucas 10:27): Amarás ao Senhor teu Deus de todo o teu coração... e ao teu próximo como a ti mesmo.
- `msg_079_maior_mandamento` (Mateus 22:37–39): Amarás o Senhor teu Deus de todo o teu coração... E o segundo, semelhante a este, é: Amarás o teu próximo como a ti mesmo.
- `msg_096_importancia_de_compartilhar` (Atos 20:35): Tenho-vos mostrado em tudo que... deveis socorrer os necessitados, e recordar as palavras do próprio Senhor Jesus: Mais bem-aventurado é dar do que receber.

## Livro diferente (revisar)
- `msg_004_torre_babel` hist=`Gênesis 11:1–9` verso=`Provérbios 16:18`
- `msg_009_jose_tunica` hist=`Gênesis 37` verso=`Jeremias 29:11`
- `msg_011_nascimento_moises` hist=`Êxodo 2:1–10` verso=`Salmos 121:7`
- `msg_015_deus_envia_mana` hist=`Êxodo 16` verso=`Mateus 6:11`
- `msg_016_dez_mandamentos` hist=`Êxodo 20:1–17; 31:18` verso=`Salmos 119:105`
- `msg_017_queda_jerico` hist=`Josué 6` verso=`Hebreus 11:30`
- `msg_018_gideao_300` hist=`Juízes 6–7` verso=`Zacarias 4:6`
- `msg_019_sansao_forca` hist=`Juízes 13–16` verso=`Filipenses 4:13`
- `msg_023_davi_jonatas` hist=`1 Samuel 18–20` verso=`Provérbios 17:17`
- `msg_025_salomao_sabedoria` hist=`1 Reis 3:3–28` verso=`Tiago 1:5`
- `msg_029_fornalha_ardente` hist=`Daniel 3` verso=`Isaías 43:2`
- `msg_090_ser_bondoso` hist=`Efésios 4:32` verso=`Provérbios 3:3`
- `msg_099_usar_bem_as_palavras` hist=`Provérbios 15:1; Efésios 4:29` verso=`Efésios 4:29`

## Outros
- `atividades` = `TEMAS_PADRAO.davi.atividades` em **toda** história (não é conteúdo da história); ajustar exige mapear `atividades_pedagogicas`→`{tit,desc}`.
- `renderizarAtividades` usa `tit`/`desc`; `aplicacao_pratica` objeto já convertido p/ texto.
- `referencia` (história) ≠ `versiculo_ref` (versículo) — não são necessariamente erro.
