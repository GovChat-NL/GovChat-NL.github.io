// Deelkaarten: de afbeelding die Teams, WhatsApp, LinkedIn en andere apps tonen
// als iemand een link naar deze website deelt. Per pagina een kaart van
// 1200 × 630 met de paginatitel, de omschrijving en het onderdeel van de site.
//
// Dit bestand bevat de losse stappen, zodat ze zonder build te testen zijn.
import {join} from 'node:path';

export const BREEDTE = 1200;
export const HOOGTE = 630;
export const MAP = 'img/deelkaarten';
const ACHTERGROND = '#154273';
const ACCENT = '#ffb27a';

// Eerste deel van het pad → naam van het onderdeel op de kaart.
const ONDERDELEN = [
  ['docs/visie', 'Visie'],
  ['docs/functies', 'Functies'],
  ['docs/apps', 'Apps'],
  ['docs/architectuur', 'Architectuur'],
  ['docs/handleidingen', 'Handleidingen'],
  ['docs/beheer', 'Beheer'],
  ['docs/implementaties', 'Implementaties'],
  ['docs/community', 'Community'],
  ['docs/ai-geletterdheid', 'AI-geletterdheid'],
  ['nieuws', 'Nieuws'],
];

function decodeer(waarde) {
  return waarde
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
    .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
}

// Waarde met dubbele, enkele of geen aanhalingstekens: de build verkleint de HTML.
const WAARDE = String.raw`(?:"([^"]*)"|'([^']*)'|([^\s"'=<>\x60]+))`;

function attribuut(tag, naam) {
  const match = new RegExp(String.raw`\s${naam}\s*=\s*${WAARDE}`, 'i').exec(tag);
  return match ? (match[1] ?? match[2] ?? match[3]) : null;
}

/** De meta-tag met deze name of property, of null. */
export function metaTag(html, sleutel) {
  for (const match of html.matchAll(/<meta\b[^>]*>/gi)) {
    const tag = match[0];
    if (attribuut(tag, 'property') === sleutel || attribuut(tag, 'name') === sleutel) return tag;
  }
  return null;
}

export function metaWaarde(html, sleutel) {
  const tag = metaTag(html, sleutel);
  const waarde = tag ? attribuut(tag, 'content') : null;
  return waarde === null ? null : decodeer(waarde);
}

/** Titel zonder het achtervoegsel " | GovChat-NL" en de omschrijving van een pagina. */
export function leesPagina(html, siteNaam = 'GovChat-NL') {
  const ruw = metaWaarde(html, 'og:title') || '';
  const titel = ruw.endsWith(` | ${siteNaam}`) ? ruw.slice(0, -(siteNaam.length + 3)) : ruw;
  const omschrijving = metaWaarde(html, 'og:description') || metaWaarde(html, 'description') || '';
  return {titel: titel.trim(), omschrijving: omschrijving.trim()};
}

/** Pad van een HTML-bestand in de build (met /) → onderdeel op de kaart. */
export function onderdeel(pad) {
  const route = pad.replace(/(^|\/)index\.html$/, '').replace(/\.html$/, '');
  const gevonden = ONDERDELEN.find(([prefix]) => route === prefix || route.startsWith(prefix + '/'));
  return gevonden ? gevonden[1] : '';
}

/** Pad van een HTML-bestand → bestandsnaam van de kaart. */
export function kaartNaam(pad) {
  const route = pad.replace(/(^|\/)index\.html$/, '').replace(/\.html$/, '');
  const naam = route.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  return `${naam || 'home'}.png`;
}

function escapeAttribuut(waarde) {
  return String(waarde).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/**
 * Zet de kaart in de metadata van de pagina: og:image en twitter:image wijzen
 * naar de kaart, met formaat, type en alternatieve tekst erbij.
 */
export function zetKaart(html, url, alt) {
  const ogImage = metaTag(html, 'og:image');
  if (!ogImage) return html;
  const extra = [];
  const zet = (tag, waarde) => tag.replace(new RegExp(String.raw`\scontent\s*=\s*${WAARDE}`, 'i'), () => ` content="${escapeAttribuut(waarde)}"`);
  let uit = html.replace(ogImage, () => zet(ogImage, url));
  const twitter = metaTag(uit, 'twitter:image');
  if (twitter) uit = uit.replace(twitter, () => zet(twitter, url));
  for (const [sleutel, waarde, soort] of [
    ['og:image:width', String(BREEDTE), 'property'],
    ['og:image:height', String(HOOGTE), 'property'],
    ['og:image:type', 'image/png', 'property'],
    ['og:image:alt', alt, 'property'],
    ['twitter:image:alt', alt, 'name'],
  ]) {
    const bestaand = metaTag(uit, sleutel);
    if (bestaand) uit = uit.replace(bestaand, () => zet(bestaand, waarde));
    else extra.push(`<meta data-rh="true" ${soort}="${sleutel}" content="${escapeAttribuut(waarde)}">`);
  }
  const nieuw = metaTag(uit, 'og:image');
  return uit.replace(nieuw, () => nieuw + extra.join(''));
}

function markup(waarde) {
  return String(waarde).replace(/[&<>]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;'})[c]);
}

async function tekst(sharp, {tekst: inhoud, vet, grootte, kleur, breedte, fontDir, regelafstand}) {
  const {data, info} = await sharp({text: {
    text: `<span foreground="${kleur}">${markup(inhoud)}</span>`,
    font: `Inter ${vet ? 'Bold' : 'Regular'} ${grootte}`,
    fontfile: join(fontDir, vet ? 'Inter-Bold.ttf' : 'Inter-Regular.ttf'),
    width: breedte, rgba: true, wrap: 'word', dpi: 72, spacing: regelafstand,
  }}).png().toBuffer({resolveWithObject: true});
  return {data, hoogte: info.height};
}

// Tekst in hooguit zoveel regels; anders vallen woorden aan het eind weg, met "…".
async function pasIn(sharp, opties, regels) {
  const een = await tekst(sharp, {...opties, tekst: 'Ág'});
  const twee = await tekst(sharp, {...opties, tekst: 'Ág\nÁg'});
  const grens = een.hoogte + (twee.hoogte - een.hoogte) * (regels - 1) + 2;
  let woorden = String(opties.tekst).trim().split(/\s+/);
  let inhoud = woorden.join(' ');
  for (let poging = 0; poging < 80; poging += 1) {
    const beeld = await tekst(sharp, {...opties, tekst: inhoud});
    if (beeld.hoogte <= grens || woorden.length <= 1) return {...beeld, ingekort: poging > 0, regels: Math.round((beeld.hoogte - een.hoogte) / (twee.hoogte - een.hoogte)) + 1};
    woorden = woorden.slice(0, -1);
    inhoud = woorden.join(' ').replace(/[\s,.;:—–-]+$/, '') + '…';
  }
  return {...await tekst(sharp, {...opties, tekst: inhoud}), ingekort: true, regels};
}

/** Maak de kaart. `sharp` wordt meegegeven, zodat de tests een eigen kopie kunnen gebruiken. */
export async function maakKaart({sharp, titel, omschrijving = '', onderdeel: sectie = '', logo, fontDir, site = 'govchat-nl.github.io'}) {
  if (!process.env.FONTCONFIG_FILE) process.env.FONTCONFIG_FILE = join(fontDir, 'fonts.conf');
  const links = 88;
  const breedte = BREEDTE - links * 2;
  const basis = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${BREEDTE}" height="${HOOGTE}">
  <rect width="${BREEDTE}" height="${HOOGTE}" fill="${ACHTERGROND}"/>
  <circle cx="1130" cy="-40" r="360" fill="#ffffff" fill-opacity="0.07"/>
  <circle cx="1210" cy="620" r="250" fill="#ffffff" fill-opacity="0.06"/>
  <rect x="${links}" y="${HOOGTE - 96}" width="72" height="6" rx="3" fill="${ACCENT}"/>
</svg>`);
  const lagen = [];
  // Kop: logo en sitenaam.
  const tegel = 84;
  lagen.push({input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${tegel}" height="${tegel}"><rect width="${tegel}" height="${tegel}" rx="20" fill="#ffffff"/></svg>`), left: links, top: 64});
  lagen.push({input: await sharp(logo).resize(tegel - 20, tegel - 20, {fit: 'contain', background: {r: 0, g: 0, b: 0, alpha: 0}}).png().toBuffer(), left: links + 10, top: 74});
  const naam = await tekst(sharp, {tekst: 'GovChat-NL', vet: true, grootte: 34, kleur: '#ffffff', breedte: 600, fontDir, regelafstand: 0});
  lagen.push({input: naam.data, left: links + tegel + 24, top: 64 + Math.round((tegel - naam.hoogte) / 2)});
  // Midden: onderdeel, titel en omschrijving, verticaal gecentreerd tussen kop en voet.
  const kop = sectie ? await tekst(sharp, {tekst: sectie.toUpperCase(), vet: true, grootte: 24, kleur: ACCENT, breedte, fontDir, regelafstand: 0}) : null;
  // Een lange titel krijgt een kleinere letter en een regel meer, en past dan meestal helemaal.
  let groot = await pasIn(sharp, {tekst: titel || 'GovChat-NL', vet: true, grootte: 62, kleur: '#ffffff', breedte, fontDir, regelafstand: 6}, 2);
  if (groot.ingekort) groot = await pasIn(sharp, {tekst: titel, vet: true, grootte: 50, kleur: '#ffffff', breedte, fontDir, regelafstand: 6}, 3);
  const regelsOver = groot.regels >= 3 ? 1 : groot.regels === 2 ? 2 : 3;
  const over = omschrijving ? await pasIn(sharp, {tekst: omschrijving, vet: false, grootte: 30, kleur: '#dbe6f3', breedte: breedte - 60, fontDir, regelafstand: 10}, regelsOver) : null;
  const blok = (kop ? kop.hoogte + 16 : 0) + groot.hoogte + (over ? 20 + over.hoogte : 0);
  const ruimteBoven = 64 + tegel + 30;
  const ruimteOnder = HOOGTE - 120;
  let top = Math.max(ruimteBoven, Math.round(ruimteBoven + (ruimteOnder - ruimteBoven - blok) / 2));
  if (kop) { lagen.push({input: kop.data, left: links, top}); top += kop.hoogte + 16; }
  lagen.push({input: groot.data, left: links, top});
  top += groot.hoogte + 20;
  if (over) lagen.push({input: over.data, left: links, top});
  // Voet: adres van de site.
  const adres = await tekst(sharp, {tekst: site, vet: true, grootte: 26, kleur: '#ffffff', breedte: 900, fontDir, regelafstand: 0});
  lagen.push({input: adres.data, left: links + 96, top: HOOGTE - 93 - Math.round(adres.hoogte / 2)});
  return sharp(basis).composite(lagen).png({compressionLevel: 9}).toBuffer();
}
