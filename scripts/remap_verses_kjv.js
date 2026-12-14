#!/usr/bin/env node
/*
 * Pipeline DE DOMÍNIO PÚBLICO (KJV) — NÃO executa sozinho, NÃO sobrescreve fonte, NÃO fabrica.
 * Requer internet + bible-api.com. KJV = Public Domain (translation_note:"Public Domain").
 * Saída: data/biblioteca_biblica.kjv.draft.json + remap_report.json (verified:false). REVISÃO TEOLÓGICA obrigatória.
 *
 * Uso (quando você decidir + tiver revisão): node scripts/remap_verses_kjv.js
 */
const fs = require('fs');
const path = require('path');

const SRC = path.join(__dirname, '..', 'data', 'biblioteca_biblica.json');
const OUT = path.join(__dirname, '..', 'data', 'biblioteca_biblica.kjv.draft.json');
const REPORT = path.join(__dirname, '..', 'data', 'remap_report.json');

// Mapa de livros PT -> EN (subset; completar). Chave normalizada.
const BOOK_MAP = {
  'genesis': 'Genesis', 'gênesis': 'Genesis', 'exodo': 'Exodus', 'êxodo': 'Exodus', 'levitico': 'Leviticus',
  'numeros': 'Numbers', 'deuteronomio': 'Deuteronomy', 'josue': 'Joshua', 'juizes': 'Judges', 'rute': 'Ruth',
  '1 samuel': '1 Samuel', '2 samuel': '2 Samuel', '1 reis': '1 Kings', '2 reis': '2 Kings',
  '1 cronicas': '1 Chronicles', '2 cronicas': '2 Chronicles', 'esdras': 'Ezra', 'neemias': 'Nehemiah', 'ester': 'Esther',
  'jo': 'Job', 'salmos': 'Psalms', 'salmo': 'Psalms', 'proverbios': 'Proverbs', 'eclesiastes': 'Ecclesiastes',
  'cantares': 'Song of Solomon', 'cantico de salomao': 'Song of Solomon', 'isaias': 'Isaiah', 'jeremias': 'Jeremiah',
  'lamentacoes': 'Lamentations', 'ezequiel': 'Ezekiel', 'daniel': 'Daniel', 'oseias': 'Hosea', 'joel': 'Joel',
  'amos': 'Amos', 'obadias': 'Obadiah', 'jonas': 'Jonah', 'miqueias': 'Micah', 'naum': 'Nahum', 'habacuque': 'Habakkuk',
  'sofonias': 'Zephaniah', 'ageu': 'Haggai', 'zacarias': 'Zechariah', 'malaquias': 'Malachi',
  'mateus': 'Matthew', 'marcos': 'Mark', 'lucas': 'Luke', 'joao': 'John', 'atos': 'Acts', 'romanos': 'Romans',
  '1 corintios': '1 Corinthians', '2 corintios': '2 Corinthians', 'galatas': 'Galatians', 'efesios': 'Ephesians',
  'filipenses': 'Philippians', 'colossenses': 'Colossians', '1 tessalonicenses': '1 Thessalonians',
  '2 tessalonicenses': '2 Thessalonians', '1 timoteo': '1 Timothy', '2 timoteo': '2 Timothy', 'tito': 'Titus',
  'filemom': 'Philemon', 'hebreus': 'Hebrews', 'tiago': 'James', '1 pedro': '1 Peter', '2 pedro': '2 Peter',
  '1 joao': '1 John', '2 joao': '2 John', '3 joao': '3 John', 'judas': 'Jude', 'apocalipse': 'Revelation'
};

function strip(s) { return (s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim(); }

function ptRefToEn(ref) {
  // "Gênesis 1:1", "1 Samuel 17", "Salmos 28:7", "Filipenses 2:3-5"
  const m = (ref || '').trim().match(/^(.+?)\s+(\d+)(?::(\d+)(?:-(\d+))?)?/);
  if (!m) return null;
  let bookKey = strip(m[1]);
  // suportar "1 Samuel" etc.
  const numPrefix = bookKey.match(/^(\d)\s*(.*)$/);
  if (numPrefix) bookKey = numPrefix[1] + ' ' + numPrefix[2];
  const enBook = BOOK_MAP[bookKey] || BOOK_MAP[strip(m[1])];
  if (!enBook) return { error: 'book not mapped: ' + m[1] };
  const chapter = m[2]; const v1 = m[3]; const v2 = m[4];
  let passage = `${enBook} ${chapter}` + (v1 ? `:${v1}` + (v2 ? `-${v2}` : '') : '');
  return { passage: passage.replace(/\s+/g, '+') };
}

async function fetchKjv(passage) {
  const url = `https://bible-api.com/${passage}?translation=kjv`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('HTTP ' + res.status);
  const j = await res.json();
  return j;
}

async function main() {
  const data = JSON.parse(fs.readFileSync(SRC, 'utf8'));
  const draft = []; const report = [];
  for (const h of data) {
    const v = h.versiculo || {};
    const ref = v.ref || h.referencia || '';
    const conv = ptRefToEn(ref);
    const entry = { ...h };
    if (!conv || conv.error) {
      report.push({ id: h.id, ref, status: 'skipped', reason: conv ? conv.error : 'unparsed ref' });
      draft.push(entry); continue;
    }
    try {
      const j = await fetchKjv(conv.passage);
      const text = (j.text || '').trim();
      // NÃO sobrescrever automaticamente: guardar proposta separada
      entry.versiculo_kjv_draft = { ref_original: ref, passage_en: conv.passage, text_kjv: text, translation: 'kjv', translation_note: j.translation_note || 'Public Domain', verified: false };
      report.push({ id: h.id, ref, passage_en: conv.passage, kjv_len: text.length, status: 'fetched_unverified' });
    } catch (e) {
      report.push({ id: h.id, ref, status: 'error', reason: String(e.message || e) });
    }
    draft.push(entry);
  }
  fs.writeFileSync(OUT, JSON.stringify(draft, null, 2), 'utf8');
  fs.writeFileSync(REPORT, JSON.stringify({ generated: new Date().toISOString(), note: 'KJV Public Domain; verified:false; NEEDS TEOLOGICAL REVIEW; NOT applied to source', counts: report.reduce((a, r) => { a[r.status] = (a[r.status] || 0) + 1; return a; }, {}), items: report }, null, 2), 'utf8');
  console.log('Wrote', OUT, 'and', REPORT, '— NOT applied; review required.');
}

if (require.main === module) main().catch(e => { console.error(e); process.exit(1); });
module.exports = { ptRefToEn, BOOK_MAP };
