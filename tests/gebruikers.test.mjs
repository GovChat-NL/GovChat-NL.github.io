// Een organisatie staat alleen op de pagina "Wie gebruikt GovChat-NL" als ze daar
// zelf om heeft gevraagd. Deze test bewaakt dat elke regel een verwijzing naar dat
// verzoek heeft en geen gegevens over personen bevat.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const gebruikers = JSON.parse(readFileSync('src/data/gebruikers.json', 'utf8'));
const VELDEN = ['organisatie', 'soort', 'sinds', 'gebruik', 'url', 'toestemming'];
const VERPLICHT = ['organisatie', 'soort', 'sinds', 'gebruik', 'toestemming'];
const SOORTEN = ['Gemeente', 'Provincie', 'Waterschap', 'Rijksoverheid', 'Gemeenschappelijke regeling', 'Semioverheid'];

test('de lijst is een array', () => {
  assert.ok(Array.isArray(gebruikers));
});

for (const g of gebruikers) {
  test(`${g.organisatie ?? '(zonder naam)'} heeft alleen toegestane velden`, () => {
    for (const veld of Object.keys(g)) assert.ok(VELDEN.includes(veld), `onbekend veld ${veld}`);
    for (const veld of VERPLICHT) assert.ok(String(g[veld] ?? '').trim(), `${veld} ontbreekt`);
  });

  test(`${g.organisatie} heeft zelf toestemming gegeven`, () => {
    assert.match(
      g.toestemming,
      /^https:\/\/github\.com\/GovChat-NL\/GovChat-NL\.github\.io\/issues\/\d+$/i,
      'toestemming moet verwijzen naar het aanmeldissue van de organisatie',
    );
  });

  test(`${g.organisatie} heeft een geldige soort en datum`, () => {
    assert.ok(SOORTEN.includes(g.soort), `soort moet een van ${SOORTEN.join(', ')} zijn`);
    assert.match(g.sinds, /^\d{4}(-\d{2})?$/, 'sinds is een jaar of jaar-maand, zoals 2026-11');
    if (g.url) assert.match(g.url, /^https:\/\//);
    assert.doesNotMatch(JSON.stringify(g), /@[a-z0-9-]+\.[a-z]{2,}/i, 'geen e-mailadressen');
  });
}

test('geen organisatie staat er twee keer in', () => {
  const namen = gebruikers.map((g) => g.organisatie.toLowerCase());
  assert.equal(new Set(namen).size, namen.length);
});
