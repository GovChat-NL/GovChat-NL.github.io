// Een organisatie staat alleen op de pagina "Wie gebruikt GovChat-NL" als ze daar
// zelf om heeft gevraagd. Deze test bewaakt dat elke regel een verwijzing naar dat
// verzoek heeft en geen gegevens over personen bevat.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const gebruikers = JSON.parse(readFileSync('src/data/gebruikers.json', 'utf8'));
const VELDEN = ['organisatie', 'soort', 'rol', 'sinds', 'gebruik', 'url', 'toestemming'];
const VERPLICHT = ['organisatie', 'soort', 'rol', 'toestemming'];
const governance = readFileSync('docs/visie/governance.md', 'utf8');
const stuurgroep = governance.split('## Samenstelling Stuurgroep')[1].split('\n## ')[0];
const SOORTEN = ['Gemeente', 'Provincie', 'Waterschap', 'Rijksoverheid', 'Gemeenschappelijke regeling', 'Semioverheid'];

test('de lijst is een array', () => {
  assert.ok(Array.isArray(gebruikers));
});

for (const g of gebruikers) {
  test(`${g.organisatie ?? '(zonder naam)'} heeft alleen toegestane velden`, () => {
    for (const veld of Object.keys(g)) assert.ok(VELDEN.includes(veld), `onbekend veld ${veld}`);
    for (const veld of VERPLICHT) assert.ok(String(g[veld] ?? '').trim(), `${veld} ontbreekt`);
  });

  test(`${g.organisatie} heeft toestemming gegeven`, () => {
    if (g.toestemming === 'stuurgroep') {
      assert.equal(g.rol, 'Stuurgroep');
      assert.ok(stuurgroep.includes(`| ${g.organisatie} |`), 'staat niet in de samenstelling van de stuurgroep op de governancepagina');
      return;
    }
    assert.equal(g.rol, 'Gebruiker', 'een stuurgroeplid heeft toestemming "stuurgroep"');
    assert.match(
      g.toestemming,
      /^(https:\/\/github\.com\/GovChat-NL\/GovChat-NL\.github\.io\/issues\/\d+|opgegeven door de stuurgroep op \d{4}-\d{2}-\d{2})$/i,
      'toestemming is de link naar het aanmeldissue, "stuurgroep" of "opgegeven door de stuurgroep op JJJJ-MM-DD"',
    );
  });

  test(`${g.organisatie} heeft een geldige soort en datum`, () => {
    assert.ok(SOORTEN.includes(g.soort), `soort moet een van ${SOORTEN.join(', ')} zijn`);
    if (g.sinds) assert.match(g.sinds, /^\d{4}(-\d{2})?$/, 'sinds is een jaar of jaar-maand, zoals 2026-11');
    if (g.url) assert.match(g.url, /^https:\/\//);
    assert.doesNotMatch(JSON.stringify(g), /@[a-z0-9-]+\.[a-z]{2,}/i, 'geen e-mailadressen');
  });
}

test('geen organisatie staat er twee keer in', () => {
  const namen = gebruikers.map((g) => g.organisatie.toLowerCase());
  assert.equal(new Set(namen).size, namen.length);
});

test('elk stuurgroeplid staat op de gebruikerspagina', () => {
  const namen = new Set(gebruikers.map((g) => g.organisatie));
  const leden = [...stuurgroep.matchAll(/^\| ((?:Provincie|Gemeente|Waterschap|Hoogheemraadschap)[^|]+?) \|/gm)].map((m) => m[1]);
  assert.ok(leden.length > 0);
  for (const lid of leden) assert.ok(namen.has(lid), `${lid} ontbreekt in src/data/gebruikers.json`);
});
