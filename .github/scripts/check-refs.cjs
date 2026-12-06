#!/usr/bin/env node
// Statik site referans denetimi: ic capa (#id) hedefleri ve yerel dosya yollari.
// Harici (http/https/mailto) referanslar kapsam disi - ag bagimliligi CI'i kirilgan yapar.

const fs = require('fs');
const path = require('path');

const ROOT = process.cwd();
const PAGES = ['index.html', 'infografik.html'];
let failures = 0;

for (const page of PAGES) {
  const file = path.join(ROOT, page);
  if (!fs.existsSync(file)) {
    console.error(`EKSIK SAYFA: ${page}`);
    failures++;
    continue;
  }
  const html = fs.readFileSync(file, 'utf8');

  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));

  const anchors = new Set(
    [...html.matchAll(/\shref="#([^"]*)"/g)].map((m) => m[1]).filter(Boolean)
  );
  for (const anchor of anchors) {
    if (!ids.has(anchor)) {
      console.error(`KIRIK CAPA: ${page} -> #${anchor}`);
      failures++;
    }
  }

  const refs = [
    ...html.matchAll(/\s(?:href|src)="([^"]+)"/g),
  ].map((m) => m[1]);

  for (const ref of refs) {
    if (/^(?:https?:)?\/\//.test(ref) || /^(?:mailto|data|tel|javascript):/.test(ref)) continue;
    if (ref.startsWith('#')) continue;
    const clean = ref.split(/[?#]/)[0];
    if (!clean) continue;
    const target = path.join(ROOT, clean);
    if (!fs.existsSync(target)) {
      console.error(`KIRIK DOSYA: ${page} -> ${clean}`);
      failures++;
    }
  }

  console.log(`${page}: ${anchors.size} capa, ${refs.length} referans kontrol edildi`);
}

if (failures > 0) {
  console.error(`\n${failures} kirik referans bulundu.`);
  process.exit(1);
}
console.log('\nTum ic ve yerel referanslar gecerli.');
