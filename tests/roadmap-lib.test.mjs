import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {
  HORIZONS,
  STATUSSEN,
  THEMAS,
  mapItems,
  zelfdeItems,
} from '../scripts/roadmap-lib.mjs';

function node({titel, thema, horizon, status, extra = {}, velden = []}) {
  const keuze = (naam, waarde) =>
    waarde && {
      __typename: 'ProjectV2ItemFieldSingleSelectValue',
      name: waarde,
      field: {name: naam},
    };
  return {
    isArchived: false,
    content: {__typename: 'DraftIssue', title: titel},
    fieldValues: {
      nodes: [
        keuze('Thema', thema),
        keuze('Horizon', horizon),
        keuze('Status', status),
        ...velden,
      ].filter(Boolean),
    },
    ...extra,
  };
}

test('neemt alleen titel, thema, horizon en status over', () => {
  const {items} = mapItems([
    node({
      titel: 'Vertaler: teksten vertalen',
      thema: 'Apps',
      horizon: 'Nu',
      status: 'In ontwikkeling',
      velden: [
        {__typename: 'ProjectV2ItemFieldTextValue', text: 'Een organisatie', field: {name: 'Trekker'}},
      ],
    }),
  ]);
  assert.deepEqual(items, [
    {titel: 'Vertaler: teksten vertalen', thema: 'Apps', horizon: 'Nu', status: 'In ontwikkeling'},
  ]);
});

test('slaat items zonder thema, horizon of status over', () => {
  const {items, overgeslagen} = mapItems([
    node({titel: 'Zonder horizon', thema: 'Apps', status: 'Idee'}),
    node({titel: 'Zonder thema', horizon: 'Later', status: 'Idee'}),
    node({titel: 'Zonder status', thema: 'Apps', horizon: 'Later'}),
  ]);
  assert.equal(items.length, 0);
  assert.equal(overgeslagen.length, 3);
});

test('slaat gearchiveerde en onleesbare items over', () => {
  const gearchiveerd = node({titel: 'Oud', thema: 'Apps', horizon: 'Nu', status: 'Gereed', extra: {isArchived: true}});
  const onleesbaar = {isArchived: false, content: null, fieldValues: {nodes: []}};
  const {items, overgeslagen} = mapItems([gearchiveerd, onleesbaar]);
  assert.equal(items.length, 0);
  assert.deepEqual(overgeslagen.map((o) => o.reden), ['gearchiveerd', 'geen leesbare inhoud']);
});

test('geeft alleen een link mee bij een issue in een openbare repository', () => {
  const basis = {titel: 'Epic', thema: 'Platform', horizon: 'Nu', status: 'Gepland'};
  const openbaar = node(basis);
  openbaar.content = {__typename: 'Issue', title: 'Epic', url: 'https://example.org/issues/1', repository: {isPrivate: false}};
  const prive = node(basis);
  prive.content = {__typename: 'Issue', title: 'Epic', url: 'https://example.org/issues/2', repository: {isPrivate: true}};
  const {items} = mapItems([openbaar, prive]);
  assert.equal(items[0].url, 'https://example.org/issues/1');
  assert.equal('url' in items[1], false);
});

test('zelfdeItems let niet op de datum', () => {
  const a = [{titel: 'A', thema: 'Apps', horizon: 'Nu', status: 'Idee'}];
  assert.equal(zelfdeItems(a, structuredClone(a)), true);
  assert.equal(zelfdeItems(a, []), false);
});

test('de momentopname in de repository is geldig', async () => {
  const data = JSON.parse(
    await readFile(new URL('../src/data/roadmap.json', import.meta.url), 'utf8'),
  );
  assert.ok(!Number.isNaN(Date.parse(data.bijgewerkt)));
  assert.ok(data.items.length > 0);
  for (const item of data.items) {
    assert.deepEqual(
      Object.keys(item).filter((k) => k !== 'url').sort(),
      ['horizon', 'status', 'thema', 'titel'],
      `onverwachte velden bij "${item.titel}"`,
    );
    assert.ok(HORIZONS.includes(item.horizon), `onbekende horizon bij "${item.titel}"`);
    assert.ok(THEMAS.includes(item.thema), `onbekend thema bij "${item.titel}"`);
    assert.ok(STATUSSEN.includes(item.status), `onbekende status bij "${item.titel}"`);
  }
});
