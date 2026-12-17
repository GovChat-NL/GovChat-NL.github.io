import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  controleerKaart,
  past,
  rapport,
  teControleren,
  verweesdeBronnen,
} from '../scripts/paginakaart-lib.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const echteKaart = JSON.parse(readFileSync(path.join(ROOT, 'src/data/paginakaart.json'), 'utf8'));

function bestandenOnder(dir, filter) {
  const uit = [];
  for (const naam of readdirSync(path.join(ROOT, dir))) {
    const rel = `${dir}/${naam}`;
    if (statSync(path.join(ROOT, rel)).isDirectory()) uit.push(...bestandenOnder(rel, filter));
    else if (filter(rel)) uit.push(rel);
  }
  return uit;
}

const kleineKaart = {
  overzichtspaginas: { paginas: ['docs/functies/overzicht.md'] },
  paginas: {
    'docs/functies/overzicht.md': { bronnen: ['README.md'] },
    'docs/apps/vertaler.md': { bronnen: ['docs/vertaler.md', 'overlay/src/apps/vertaler/**'] },
    'docs/visie/roadmap.mdx': { bronnen: [], geen_bron: 'GitHub Project' },
  },
  afbeeldingen: [
    { patroon: 'static/img/beheer/*.png', versie: 'dev', maken: 'script', bronnen: ['services/admin-overlay/admin/views/**'] },
    { patroon: 'static/img/functies/{vertaler,versimpelaar}.png', versie: 'main', maken: 'met de hand', bronnen: ['overlay/src/apps/vertaler/**'] },
  ],
};

test('patronen: *, ** en {a,b}', () => {
  assert.ok(past('docs/*.md', 'docs/vertaler.md'));
  assert.ok(!past('docs/*.md', 'docs/apps/vertaler.md'));
  assert.ok(past('overlay/src/apps/vertaler/**', 'overlay/src/apps/vertaler/page.js'));
  assert.ok(past('overlay/src/apps/vertaler/**', 'overlay/src/apps/vertaler/sub/x.css'));
  assert.ok(past('services/**/README.md', 'services/README.md'));
  assert.ok(past('static/img/functies/{vertaler,versimpelaar}.png', 'static/img/functies/versimpelaar.png'));
  assert.ok(!past('static/img/functies/{vertaler,versimpelaar}.png', 'static/img/functies/vertaler-oud.png'));
  assert.ok(past('.env*.example', '.env.projects.example'));
  assert.ok(!past('docs/a.md', 'docs/aXmd'), 'een punt is letterlijk');
});

test('een gewijzigd bestand noemt de juiste pagina en afbeeldingen', () => {
  const r = teControleren(kleineKaart, [
    { nummer: 12, titel: 'fix(vertaler): knop', base: 'dev', bestanden: ['overlay/src/apps/vertaler/page.js'] },
  ]);
  assert.deepEqual([...r.paginas.keys()], ['docs/apps/vertaler.md']);
  assert.deepEqual([...r.afbeeldingen.keys()], ['static/img/functies/{vertaler,versimpelaar}.png']);
  assert.match(r.paginas.get('docs/apps/vertaler.md')[0], /#12: overlay\/src\/apps\/vertaler\/page\.js/);
});

test('een nieuwe functie of release raakt altijd de overzichtspagina\'s', () => {
  const feat = teControleren(kleineKaart, [{ nummer: 5, titel: 'feat(orchestrator): PDOK', base: 'dev', bestanden: ['x/y.js'] }]);
  assert.ok(feat.paginas.has('docs/functies/overzicht.md'));
  const release = teControleren(kleineKaart, [{ nummer: 6, titel: 'Release 2027.1.0', base: 'main', bestanden: [] }]);
  assert.match(release.paginas.get('docs/functies/overzicht.md')[0], /release/);
  const fix = teControleren(kleineKaart, [{ nummer: 7, titel: 'fix: iets', base: 'dev', bestanden: ['x/y.js'] }]);
  assert.equal(fix.paginas.size, 0);
});

test('rapport noemt pagina\'s en hoe je een afbeelding maakt', () => {
  const r = teControleren(kleineKaart, [
    { nummer: 1, titel: 'fix', base: 'dev', bestanden: ['services/admin-overlay/admin/views/app.js'] },
  ]);
  const tekst = rapport(r, kleineKaart);
  assert.match(tekst, /Afbeeldingen om opnieuw te maken/);
  assert.match(tekst, /static\/img\/beheer\/\*\.png` \(versie dev\): script/);
  assert.equal(rapport(teControleren(kleineKaart, []), kleineKaart), "Geen pagina's of afbeeldingen om na te lopen.\n");
});

test('controle vindt ontbrekende pagina\'s, afbeeldingen en lege bronnen', () => {
  const fouten = controleerKaart(
    { ...kleineKaart, paginas: { ...kleineKaart.paginas, 'docs/leeg.md': { bronnen: [] } } },
    {
      paginas: ['docs/functies/overzicht.md', 'docs/apps/vertaler.md', 'docs/visie/roadmap.mdx', 'docs/nieuw.md', 'docs/leeg.md'],
      afbeeldingen: ['static/img/beheer/a.png', 'static/img/los.png'],
    },
  );
  assert.ok(fouten.some((f) => f.includes('docs/nieuw.md staat niet')));
  assert.ok(fouten.some((f) => f.includes('docs/leeg.md heeft geen bronnen')));
  assert.ok(fouten.some((f) => f.includes('static/img/los.png hoort bij geen groep')));
  assert.equal(fouten.length, 3);
});

test('de README van de hoofdrepository wordt genoemd en bewaakt', () => {
  const kaart = {
    ...kleineKaart,
    buiten_de_website: [
      { bestand: 'README.md', repository: 'GovChat-NL/GovChat-NL', afbeeldingen: ['static/img/functies/vertaler.png'] },
    ],
  };
  const feat = teControleren(kaart, [{ nummer: 9, titel: 'feat: iets', base: 'dev', bestanden: [] }]);
  assert.ok(feat.extern.has('GovChat-NL/GovChat-NL: README.md'));
  const app = teControleren(kaart, [{ nummer: 10, titel: 'fix', base: 'dev', bestanden: ['overlay/src/apps/vertaler/x.js'] }]);
  assert.match(app.extern.get('GovChat-NL/GovChat-NL: README.md')[0], /afbeelding/);
  assert.match(rapport(app, kaart), /Ook buiten de website nalopen/);
  const fouten = controleerKaart(kaart, {
    paginas: ['docs/functies/overzicht.md', 'docs/apps/vertaler.md', 'docs/visie/roadmap.mdx'],
    afbeeldingen: ['static/img/beheer/a.png'],
  });
  assert.ok(fouten.some((f) => f.includes('gebruikt static/img/functies/vertaler.png')));
});

test('verweesde bronnen worden gevonden', () => {
  const v = verweesdeBronnen(kleineKaart, ['README.md', 'docs/vertaler.md']);
  assert.ok(v.some((x) => x.patroon === 'overlay/src/apps/vertaler/**'));
  assert.ok(!v.some((x) => x.patroon === 'README.md'));
});

test('de echte paginakaart dekt elke pagina en elke afbeelding van de website', () => {
  const paginas = [...bestandenOnder('docs', (f) => /\.mdx?$/.test(f)), 'src/pages/index.tsx'];
  const afbeeldingen = bestandenOnder('static/img', () => true);
  assert.deepEqual(controleerKaart(echteKaart, { paginas, afbeeldingen }), []);
});
