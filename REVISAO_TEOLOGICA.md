# REVISÃO TEOLÓGICA — BibleKids (checklist p/ revisor humano)

> A IA **não** faz revisão teológica definitiva. `needs_review=true`. **Automático** vs **humano** separados. Não é parecer jurídico. 
> Automático já gerado: `REVISAO_BIBLICA.md`, `REVISAO_BIBLICA_AUTO.md`. 
> Base bíblica: **Almeida 1911 PD** `data/bible/almeida1911.json` (JFAAL `original`, ver `NOTICE.md`; `translation` "Almeida Atualizada"; `verified_against_source=false`). App renderiza `getVerseText` + fallback. App **não usa** tradução identificada nas **narrativas**.

## Dados atuais (automático — 100 histórias + 10 `novas`, 4 idiomas)
- `versiculo.ref`: **100/100 encontrada** no 1911. 
- `versiculo.texto` original **≠** canônico 1911 (**95**; app exibe canônico c/ fallback; **5 exatos**; **6 truncados** no dado). 
- referência história ≠ versículo (**89**; muitos temáticos, revisar). 
- quiz `resposta_correta` ok; `caca_palavras`=5 ok. 
- `atividades` = `TEMAS_PADRAO.davi` em toda história (revisar). `aplicacao_pratica`→texto; fallbacks teológicos. 

## Checklist do revisor (humano)
### Escritura / versículos
- [ ] Referência bíblica correta (`referencia`, `referencia_detalhada`, `versiculo.ref`). 
- [ ] **Texto fiel à tradução usada**; **qual tradução**; **domínio público** (Almeida 1911 vs `original` "Almeida Atualizada" vs **não identificada nas narrativas**); 4 idiomas; **não-NVI**. 
- [ ] `versiculo` == canônico (agora renderizado 1911; `versiculo.texto` original **não** verificado; truncados; range→1º versículo; fallback). 
- [ ] referência da história × versículo (temático OK). 
- [ ] **licença da tradução** (JFAAL MIT + CC-BY + atribuição; base 1911 PD; Bíblia Livre = CC-BY-3.0-BR (não CC0), não usada; só Almeida 1911). 

### Fidelidade histórica
- [ ] nada contradiz Escritura; nomes/eventos/ordem; não inventar; simplificação p/ criança × teologia; **3-5 / 6-8 / 9-12**. 
- [ ] história inédita removida; catálogo curado; sem `gerarAulaDinamica`. 

### Teologia/doutrina
- [ ] Deus/Jesus/Espírito; salvação/graça; moral; **nada que ensine erro**. 
- [ ] `mensagem_central`, `tema`, `narrativa`, `aplicacao_pratica`(coração/casa/escola), `oracao`, `explicacao_versiculo`, `desafio`. 
- [ ] `atividades`=Davi fallback; `atividadesDaHistoria` (própria) + `#activities-list` + `montarEstrutura`; verificar. 
- [ ] **quiz** (3, `resposta_correta`, `justificativa`, `opcoes`); gabarito; `palavras_caca` (5). 
- [ ] `atividades_pedagogicas`. 
- [ ] `aplicacao`/`aplicacao_pratica`, `versiculo` fallback **"O Senhor é bom em todo o tempo."** removido; `Filipenses 4:13` removido; `converterBibliotecaParaAula` fallbacks. 
- [ ] linguagem infantil; sensibilidade; gênero; morte/violência; denominação ecumênico; nada sectário. 
- [ ] 4 traduções fiéis. 

### Imagens (separado)
- [ ] Bíblia-arte apropriada; nada profano; sem conteúdo protegido; imagem↔história; **imagens Bing** (termos Microsoft + marca/Pixar + procedência); `MISSING_IMAGES` (182); fallback `creation_pixar`. 

## Ainda precisa
Revisão humana + canonicidade + licença + atribuição + `needs_review=false` + `content_version`. 
