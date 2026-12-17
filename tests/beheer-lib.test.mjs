import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {bouwGegevens, leesVoorbeeld, onderdeel, paginaBeheerpaneel, voegSamen, zelfdeFamilie} from '../scripts/beheer-lib.mjs';

const VOORBEELD = `# Vertaler-app. Wat een beheerder opslaat gaat voor.
VERTALER_ENABLED=''                    # true
# LiteLLM-alias van het model.
VERTALER_MODEL=''                      # govchat-default
VERTALER_MAX_CHARS=''                  # 100000
APP_TITLE='Verzonnen titel'
# Leeg valt terug op de gedeelde sleutel.
VERTALER_LITELLM_URL=''
VERTALER_LITELLM_API_KEY=''

# --- Vaste lijst van Compose-bestanden ---
# Alle Compose-bestanden van deze server.
# COMPOSE_FILE=docker-compose.yml:docker-compose.local.yml
GOVCHAT_ANNOUNCEMENT_DISMISSIBLE=''    # true: gebruikers mogen wegklikken
`;

test('leest naam, standaard, ingebouwde standaard en uitleg', () => {
  const lijst = leesVoorbeeld(VOORBEELD, '.env.example');
  const per = Object.fromEntries(lijst.map((v) => [v.naam, v]));
  assert.equal(per.VERTALER_ENABLED.ingebouwd, 'true');
  assert.equal(per.VERTALER_ENABLED.uitleg, 'Vertaler-app. Wat een beheerder opslaat gaat voor.');
  assert.equal(per.VERTALER_MODEL.uitleg, 'LiteLLM-alias van het model.');
  assert.equal(per.APP_TITLE.standaard, 'Verzonnen titel');
  assert.equal(per.GOVCHAT_ANNOUNCEMENT_DISMISSIBLE.uitleg, 'true: gebruikers mogen wegklikken');
  assert.equal(per.GOVCHAT_ANNOUNCEMENT_DISMISSIBLE.ingebouwd, '');
});

test('een uitleg geldt niet voor een volgende variabele uit een andere familie', () => {
  const per = Object.fromEntries(leesVoorbeeld(VOORBEELD, '.env.example').map((v) => [v.naam, v]));
  assert.equal(per.VERTALER_MAX_CHARS.uitleg, '');
  assert.equal(per.APP_TITLE.uitleg, '');
  assert.equal(per.VERTALER_LITELLM_API_KEY.uitleg, 'Leeg valt terug op de gedeelde sleutel.');
  assert.ok(zelfdeFamilie('VERTALER_LITELLM_URL', 'VERTALER_LITELLM_API_KEY'));
  assert.ok(!zelfdeFamilie('VERTALER_MODEL', 'VERTALER_MAX_CHARS'));
});

test('een uitgecommentarieerde variabele is optioneel en hoort bij de kop', () => {
  const per = Object.fromEntries(leesVoorbeeld(VOORBEELD, '.env.example').map((v) => [v.naam, v]));
  assert.equal(per.COMPOSE_FILE.optioneel, true);
  assert.equal(per.COMPOSE_FILE.groep, 'Vaste lijst van Compose-bestanden');
  assert.equal(per.COMPOSE_FILE.uitleg, 'Alle Compose-bestanden van deze server.');
});

test('samenvoegen: een actieve vermelding gaat voor een optionele', () => {
  const lijst = voegSamen([
    [{naam: 'A_B', standaard: '', uitleg: '', optioneel: true, bestand: '.env.example'}],
    [{naam: 'A_B', standaard: '1', uitleg: 'uitleg', optioneel: false, bestand: '.env.extra.example'}],
  ]);
  assert.equal(lijst.length, 1);
  assert.equal(lijst[0].standaard, '1');
  assert.equal(lijst[0].optioneel, false);
  assert.equal(lijst[0].uitleg, 'uitleg');
});

const CATALOGUS = {
  datamap: '${GOVCHAT_DATA_ROOT}/overlay/data',
  container: 'govchat-overlay-admin',
  schermen: [{
    pagina: 'vertaler-editor', naam: 'Vertaler', groep: 'Toepassingen', wat: 'Talen <en> {limieten}.',
    documenten: ['docs/vertaler.md'], bestanden: ['private/vertaler-settings.json'],
    omgevingsvariabelen: ['VERTALER_ENABLED', 'VERTALER_MODEL'],
    alleenEnv: [{variabelen: ['VERTALER_LITELLM_API_KEY'], reden: 'Sleutels staan nooit in het paneel.'}],
    terug: 'Alles terug naar de serverinstellingen', direct: 'Direct na opslaan.',
  }],
};

test('koppelt variabelen aan het scherm en herkent geheimen', () => {
  const {variabelen} = bouwGegevens({voorbeelden: [{bestand: '.env.example', tekst: VOORBEELD}], catalogus: CATALOGUS, ref: 'dev'});
  const per = Object.fromEntries(variabelen.map((v) => [v.naam, v]));
  assert.equal(per.VERTALER_ENABLED.scherm, 'Vertaler');
  assert.equal(per.APP_TITLE.scherm, '');
  assert.equal(per.VERTALER_LITELLM_API_KEY.geheim, true);
  assert.equal(per.VERTALER_LITELLM_API_KEY.alleenEnvReden, 'Sleutels staan nooit in het paneel.');
  assert.equal(onderdeel('VERTALER_MODEL'), 'Vertaler');
  assert.equal(onderdeel('IETS_VERZONNENS'), 'Overig');
});

test('de pagina van het beheerpaneel toont beide smaken en ontsnapt MDX-tekens', () => {
  const gegevens = bouwGegevens({voorbeelden: [{bestand: '.env.example', tekst: VOORBEELD}], catalogus: CATALOGUS, ref: 'dev'});
  const pagina = paginaBeheerpaneel(gegevens);
  assert.match(pagina, /\| GovChat Admin → Vertaler \| `VERTALER_ENABLED` \| leeg, ingebouwd: `true` \|/);
  assert.match(pagina, /!\[Het scherm Vertaler in GovChat Admin\]\(\/img\/beheer\/vertaler-editor\.png\)/);
  assert.match(pagina, /Talen \\<en\\> \\\{limieten\\\}\./);
  assert.match(pagina, /\*\*Alleen in `\.env`:\*\* `VERTALER_LITELLM_API_KEY`/);
  assert.match(pagina, /blob\/dev\/docs\/vertaler\.md/);
});

test('de momentopname in de repository is volledig en de pagina is ermee in lijn', () => {
  const gegevens = JSON.parse(readFileSync('src/data/beheer.json', 'utf8'));
  assert.ok(gegevens.variabelen.length > 300);
  for (const scherm of gegevens.catalogus.schermen) {
    readFileSync(`static/img/beheer/${scherm.pagina}.png`);
  }
  const pagina = readFileSync('docs/beheer/beheerpaneel.md', 'utf8').trimEnd();
  assert.equal(pagina, paginaBeheerpaneel(gegevens).trimEnd(), 'Draai npm run beheer:sync opnieuw');
});

test('een scherm zonder schermafbeelding breekt de pagina niet', () => {
  const gegevens = bouwGegevens({voorbeelden: [{bestand: '.env.example', tekst: VOORBEELD}], catalogus: CATALOGUS, ref: 'dev'});
  const pagina = paginaBeheerpaneel({...gegevens, afbeeldingen: new Set()});
  assert.doesNotMatch(pagina, /\/img\/beheer\/vertaler-editor\.png/);
  assert.match(pagina, /Een schermafbeelding van dit scherm volgt\./);
});
