#!/usr/bin/env node
// Welke pagina's en afbeeldingen moet je nalopen na een wijziging in de hoofdrepository?
//
//   npm run paginakaart -- --controle [--hoofdrepo ../GovChat-NL]
//   npm run paginakaart -- --bestanden docs/vertaler.md overlay/src/apps/start/start.js
//   npm run paginakaart -- --pr 270 [--pr 384]
//   npm run paginakaart -- --sinds 2026-12-17T12:00:00Z [--base dev]
//
// Zonder GITHUB_TOKEN werkt --pr en --sinds ook, maar met een lagere limiet.

import { readFileSync, readdirSync, statSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { controleerKaart, rapport, teControleren, verweesdeBronnen } from './paginakaart-lib.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const REPO = process.env.GOVCHAT_REPO || 'GovChat-NL/GovChat-NL';
const kaart = JSON.parse(readFileSync(path.join(ROOT, 'src/data/paginakaart.json'), 'utf8'));

function bestandenOnder(map, filter) {
  const uit = [];
  const loop = (dir) => {
    for (const naam of readdirSync(path.join(ROOT, dir))) {
      const rel = `${dir}/${naam}`;
      if (statSync(path.join(ROOT, rel)).isDirectory()) loop(rel);
      else if (filter(rel)) uit.push(rel);
    }
  };
  loop(map);
  return uit.sort();
}

export function websitePaginas() {
  return [...bestandenOnder('docs', (f) => /\.mdx?$/.test(f)), 'src/pages/index.tsx'];
}

export function websiteAfbeeldingen() {
  return bestandenOnder('static/img', () => true);
}

async function api(pad) {
  const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'govchat-website-paginakaart' };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const res = await fetch(`https://api.github.com/${pad}`, { headers });
  if (res.ok) return res.json();
  // Geweigerd of over de limiet: probeer de GitHub CLI, als die is ingelogd.
  try {
    return JSON.parse(execFileSync('gh', ['api', pad], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }));
  } catch {
    throw new Error(`GitHub API ${pad}: ${res.status}`);
  }
}

async function prBestanden(nummer) {
  const bestanden = [];
  for (let page = 1; page <= 30; page += 1) {
    const deel = await api(`repos/${REPO}/pulls/${nummer}/files?per_page=100&page=${page}`);
    bestanden.push(...deel.map((f) => f.filename));
    if (deel.length < 100) break;
  }
  return bestanden;
}

async function pr(nummer) {
  const info = await api(`repos/${REPO}/pulls/${nummer}`);
  return { nummer, titel: info.title, base: info.base.ref, bestanden: await prBestanden(nummer) };
}

async function gemergedSinds(sinds, bases) {
  const uit = [];
  for (const base of bases) {
    for (let page = 1; page <= 10; page += 1) {
      const lijst = await api(
        `repos/${REPO}/pulls?state=closed&base=${base}&sort=updated&direction=desc&per_page=100&page=${page}`,
      );
      for (const p of lijst) {
        if (p.merged_at && p.merged_at >= sinds) uit.push(p.number);
      }
      if (lijst.length < 100 || lijst.every((p) => p.updated_at < sinds)) break;
    }
  }
  const prs = [];
  for (const n of [...new Set(uit)].sort((a, b) => a - b)) prs.push(await pr(n));
  return prs;
}

function args() {
  const a = process.argv.slice(2);
  const uit = { bestanden: [], prs: [], bases: [] };
  for (let i = 0; i < a.length; i += 1) {
    const k = a[i];
    if (k === '--controle') uit.controle = true;
    else if (k === '--hoofdrepo') uit.hoofdrepo = a[++i];
    else if (k === '--pr') uit.prs.push(Number(a[++i]));
    else if (k === '--sinds') uit.sinds = a[++i];
    else if (k === '--base') uit.bases.push(a[++i]);
    else if (k === '--bestanden') {
      while (a[i + 1] && !a[i + 1].startsWith('--')) uit.bestanden.push(a[++i]);
    } else {
      console.error(`Onbekende optie: ${k}`);
      process.exit(2);
    }
  }
  return uit;
}

async function main() {
  const opt = args();
  if (opt.controle) {
    const fouten = controleerKaart(kaart, { paginas: websitePaginas(), afbeeldingen: websiteAfbeeldingen() });
    if (opt.hoofdrepo) {
      const lijst = execFileSync('git', ['-C', opt.hoofdrepo, 'ls-files'], { encoding: 'utf8' })
        .split('\n')
        .filter(Boolean);
      for (const { waar, patroon } of verweesdeBronnen(kaart, lijst)) {
        // Een bron die (nog) niet bestaat is geen fout, maar wel het nalopen waard.
        console.log(`::warning::Bron ${patroon} bij ${waar} vindt niets in de hoofdrepository.`);
      }
    }
    if (fouten.length) {
      for (const f of fouten) console.error(f);
      process.exit(1);
    }
    console.log('Paginakaart is in orde.');
    return;
  }
  const wijzigingen = [];
  if (opt.bestanden.length) wijzigingen.push({ bestanden: opt.bestanden });
  for (const n of opt.prs) wijzigingen.push(await pr(n));
  if (opt.sinds) wijzigingen.push(...(await gemergedSinds(opt.sinds, opt.bases.length ? opt.bases : ['dev', 'main'])));
  if (!wijzigingen.length) {
    console.error('Geef --controle, --bestanden, --pr of --sinds.');
    process.exit(2);
  }
  process.stdout.write(rapport(teControleren(kaart, wijzigingen), kaart));
}

main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
