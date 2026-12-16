// Docusaurus met `future.v4` herkent alleen de titel tussen haken (`:::warning[Titel]`).
// De oude schrijfwijze met een spatie (`:::warning Titel`) komt dan als losse tekst
// op de pagina. Deze test voorkomt dat die schrijfwijze terugkomt.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readdirSync, readFileSync, statSync} from 'node:fs';
import {join} from 'node:path';

function markdownBestanden(map) {
  return readdirSync(map).flatMap((naam) => {
    const pad = join(map, naam);
    if (statSync(pad).isDirectory()) return markdownBestanden(pad);
    return /\.mdx?$/.test(naam) ? [pad] : [];
  });
}

test('admonities gebruiken de titel tussen haken', () => {
  const fouten = [];
  for (const bestand of [...markdownBestanden('docs'), ...markdownBestanden('src/pages')]) {
    readFileSync(bestand, 'utf8')
      .split('\n')
      .forEach((regel, i) => {
        if (/^:::[a-z]+ +\S/.test(regel)) fouten.push(`${bestand}:${i + 1}: ${regel}`);
      });
  }
  assert.deepEqual(fouten, [], 'Schrijf :::soort[Titel] in plaats van :::soort Titel');
});
