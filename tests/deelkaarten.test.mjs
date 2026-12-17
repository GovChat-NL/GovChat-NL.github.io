// De deelkaarten: per pagina een afbeelding voor gedeelde links (Teams,
// WhatsApp, LinkedIn). Deze tests lezen en schrijven de metadata zoals de
// verkleinde build die uitvoert, en maken een echte kaart.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import sharp from 'sharp';
import {BREEDTE, HOOGTE, kaartNaam, leesPagina, maakKaart, metaWaarde, onderdeel, zetKaart} from '../plugins/deelkaarten/lib.mjs';

// Zoals de build het schrijft: attributen soms zonder aanhalingstekens.
const pagina = '<html><head><meta data-rh=true name=twitter:card content=summary_large_image />' +
  '<meta data-rh=true property=og:image content=https://govchat-nl.github.io/img/deelkaart.png />' +
  '<meta data-rh=true property=og:title content="SSO &amp; OAuth | GovChat-NL"/>' +
  '<meta data-rh=true name=description content="Inloggen met je eigen account"/>' +
  '<meta data-rh=true name=twitter:image content=https://govchat-nl.github.io/img/deelkaart.png /></head></html>';

test('titel zonder sitenaam en omschrijving uit de metadata', () => {
  assert.deepEqual(leesPagina(pagina), {titel: 'SSO & OAuth', omschrijving: 'Inloggen met je eigen account'});
  assert.deepEqual(leesPagina('<meta property="og:title" content="GovChat-NL"><meta property="og:description" content="Over">'), {titel: 'GovChat-NL', omschrijving: 'Over'});
});

test('onderdeel en bestandsnaam volgen het pad', () => {
  assert.equal(onderdeel('docs/visie/roadmap/index.html'), 'Visie');
  assert.equal(onderdeel('docs/ai-geletterdheid/index.html'), 'AI-geletterdheid');
  assert.equal(onderdeel('nieuws/index.html'), 'Nieuws');
  assert.equal(onderdeel('index.html'), '');
  assert.equal(onderdeel('docs/visionair/index.html'), '');
  assert.equal(kaartNaam('index.html'), 'home.png');
  assert.equal(kaartNaam('docs/handleidingen/sso-configuratie/index.html'), 'docs-handleidingen-sso-configuratie.png');
  assert.equal(kaartNaam('privacy.html'), 'privacy.png');
});

test('og:image en twitter:image wijzen naar de kaart, met formaat en alternatieve tekst', () => {
  const uit = zetKaart(pagina, 'https://govchat-nl.github.io/img/deelkaarten/a.png', 'SSO & "OAuth" $& | GovChat-NL');
  assert.equal(metaWaarde(uit, 'og:image'), 'https://govchat-nl.github.io/img/deelkaarten/a.png');
  assert.equal(metaWaarde(uit, 'twitter:image'), 'https://govchat-nl.github.io/img/deelkaarten/a.png');
  assert.equal(metaWaarde(uit, 'og:image:width'), String(BREEDTE));
  assert.equal(metaWaarde(uit, 'og:image:height'), String(HOOGTE));
  assert.equal(metaWaarde(uit, 'og:image:type'), 'image/png');
  assert.equal(metaWaarde(uit, 'og:image:alt'), 'SSO & "OAuth" $& | GovChat-NL');
  assert.equal(metaWaarde(uit, 'twitter:image:alt'), 'SSO & "OAuth" $& | GovChat-NL');
  assert.doesNotMatch(uit, /img\/deelkaart\.png/);
  // Nog een keer zetten levert geen dubbele tags op.
  const twee = zetKaart(uit, 'https://govchat-nl.github.io/img/deelkaarten/b.png', 'B');
  assert.equal(twee.match(/og:image:width/g).length, 1);
  assert.equal(metaWaarde(twee, 'og:image:alt'), 'B');
  // Zonder og:image verandert er niets.
  assert.equal(zetKaart('<head></head>', 'x', 'y'), '<head></head>');
});

test('de kaart is een PNG van 1200 × 630, ook met een heel lange titel', async () => {
  const fontDir = new URL('../plugins/deelkaarten/fonts', import.meta.url).pathname;
  const logo = readFileSync(new URL('../plugins/deelkaarten/logo.png', import.meta.url));
  for (const titel of ['Roadmap', 'Een heel lange titel '.repeat(12)]) {
    const png = await maakKaart({sharp, titel, omschrijving: 'Omschrijving '.repeat(30), onderdeel: 'Visie', logo, fontDir});
    const {width, height, format} = await sharp(png).metadata();
    assert.deepEqual({width, height, format}, {width: BREEDTE, height: HOOGTE, format: 'png'});
  }
});
