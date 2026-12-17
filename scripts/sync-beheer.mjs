#!/usr/bin/env node
// Haalt de bronnen voor de beheerdocumentatie uit de hoofdrepository en
// schrijft src/data/beheer.json en docs/beheer/beheerpaneel.md.
//
// Instellingen (omgevingsvariabelen):
//   GOVCHAT_REF    branch of tag van GovChat-NL (standaard: dev)
//   GOVCHAT_BRON   pad naar een lokale checkout in plaats van GitHub, om een
//                  wijziging te bekijken voordat die is gemerged
//
// Lukt het ophalen niet, dan eindigt het script met een fout en blijven de
// bestanden in de repository staan. De deploy-workflow gaat dan door met die
// momentopname.

import {readFile, readdir, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {VOORBEELDEN, bouwGegevens, paginaBeheerpaneel} from './beheer-lib.mjs';

const ref = process.env.GOVCHAT_REF || 'dev';
const lokaal = process.env.GOVCHAT_BRON;
const data = fileURLToPath(new URL('../src/data/beheer.json', import.meta.url));
const pagina = fileURLToPath(new URL('../docs/beheer/beheerpaneel.md', import.meta.url));

async function lees(pad) {
  if (lokaal) return readFile(join(lokaal, pad), 'utf8');
  const url = `https://raw.githubusercontent.com/GovChat-NL/GovChat-NL/${encodeURIComponent(ref)}/${pad}`;
  const antwoord = await fetch(url, {headers: {'user-agent': 'govchat-website-sync'}});
  if (!antwoord.ok) throw new Error(`${pad}: status ${antwoord.status}`);
  return antwoord.text();
}

async function main() {
  const catalogus = JSON.parse(await lees('docs/beheerpaneel-instellingen.json'));
  const voorbeelden = [];
  for (const {bestand} of VOORBEELDEN) {
    voorbeelden.push({bestand, tekst: await lees(bestand)});
  }
  const gegevens = bouwGegevens({voorbeelden, catalogus, ref});
  if (gegevens.variabelen.length < 100 || !gegevens.catalogus.schermen?.length) {
    throw new Error('onverwacht weinig gegevens; de momentopname blijft staan');
  }
  await writeFile(data, JSON.stringify(gegevens, null, 2) + '\n');
  const map = fileURLToPath(new URL('../static/img/beheer/', import.meta.url));
  const afbeeldingen = new Set((await readdir(map)).filter((f) => f.endsWith('.png')).map((f) => f.slice(0, -4)));
  const zonder = catalogus.schermen.filter((s) => !afbeeldingen.has(s.pagina)).map((s) => s.pagina);
  if (zonder.length) console.log(`::warning::Geen schermafbeelding voor: ${zonder.join(', ')}. Maak ze met scripts/beheerpaneel-schermafbeeldingen.js in de hoofdrepository.`);
  await writeFile(pagina, paginaBeheerpaneel({...gegevens, afbeeldingen}) + '\n');
  console.log(`Beheerdocumentatie bijgewerkt uit ${lokaal ? lokaal : `GovChat-NL@${ref}`}: ${gegevens.variabelen.length} variabelen, ${catalogus.schermen.length} schermen.`);
}

main().catch((fout) => {
  console.error(`Beheerdocumentatie niet bijgewerkt: ${fout.message}`);
  process.exitCode = 1;
});
