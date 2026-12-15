#!/usr/bin/env node
// Leest de roadmap uit het GitHub Project en schrijft src/data/roadmap.json.
//
// Instellingen (omgevingsvariabelen):
//   ROADMAP_TOKEN            token met leesrecht op het Project (verplicht om te verversen)
//   ROADMAP_ORG              organisatie van het Project
//   ROADMAP_PROJECT_NUMBER   nummer van het Project
//
// Zonder token of projectgegevens blijft de bestaande momentopname staan en
// eindigt het script zonder fout, zodat de website gewoon gebouwd kan worden.

import {readFile, writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {PROJECT_QUERY, mapItems, zelfdeItems} from './roadmap-lib.mjs';

const doel = fileURLToPath(new URL('../src/data/roadmap.json', import.meta.url));
const token = process.env.ROADMAP_TOKEN;
const org = process.env.ROADMAP_ORG;
const nummer = Number.parseInt(process.env.ROADMAP_PROJECT_NUMBER ?? '', 10);

async function haalPagina(cursor) {
  const antwoord = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      authorization: `Bearer ${token}`,
      'content-type': 'application/json',
      'user-agent': 'roadmap-sync',
    },
    body: JSON.stringify({
      query: PROJECT_QUERY,
      variables: {org, number: nummer, cursor},
    }),
  });
  if (!antwoord.ok) {
    throw new Error(`GitHub antwoordde met status ${antwoord.status}`);
  }
  const data = await antwoord.json();
  if (data.errors?.length) {
    throw new Error(data.errors.map((e) => e.message).join('; '));
  }
  const project = data.data?.organization?.projectV2;
  if (!project) {
    throw new Error('Project niet gevonden of niet leesbaar met dit token');
  }
  return project.items;
}

async function main() {
  if (!token || !org || !Number.isInteger(nummer)) {
    console.log(
      'Roadmap niet ververst: ROADMAP_TOKEN, ROADMAP_ORG of ROADMAP_PROJECT_NUMBER ontbreekt. De bestaande momentopname blijft staan.',
    );
    return;
  }

  const nodes = [];
  let cursor = null;
  do {
    const pagina = await haalPagina(cursor);
    nodes.push(...pagina.nodes);
    cursor = pagina.pageInfo.hasNextPage ? pagina.pageInfo.endCursor : null;
  } while (cursor);

  const {items, overgeslagen} = mapItems(nodes);
  if (items.length === 0) {
    throw new Error('Het Project leverde geen publiceerbare items op; de momentopname blijft staan.');
  }

  let huidig = {};
  try {
    huidig = JSON.parse(await readFile(doel, 'utf8'));
  } catch {
    // Nog geen momentopname.
  }
  const gewijzigd = !zelfdeItems(huidig.items, items);
  const uitvoer = {bijgewerkt: new Date().toISOString(), items};
  await writeFile(doel, `${JSON.stringify(uitvoer, null, 2)}\n`);
  console.log(
    `Roadmap ververst: ${items.length} items, ${overgeslagen.length} overgeslagen, ${gewijzigd ? 'inhoud gewijzigd' : 'inhoud ongewijzigd'}.`,
  );
  const perReden = {};
  for (const o of overgeslagen) perReden[o.reden] = (perReden[o.reden] ?? 0) + 1;
  for (const [reden, aantal] of Object.entries(perReden)) {
    console.log(`  overgeslagen (${reden}): ${aantal}`);
  }
}

main().catch((fout) => {
  console.error(`Roadmap verversen mislukt: ${fout.message}`);
  process.exitCode = 1;
});
