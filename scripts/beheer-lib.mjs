// Zet de bronbestanden uit de hoofdrepository om in de gegevens voor de
// beheerdocumentatie: de omgevingsvariabelen uit de .env-voorbeelden en het
// overzicht van de schermen van het beheerpaneel.

export const REPO = 'https://github.com/GovChat-NL/GovChat-NL';

// De voorbeeldbestanden in de hoofdrepository, met waarvoor ze zijn.
export const VOORBEELDEN = [
  {bestand: '.env.example', voor: 'Standaardinstallatie'},
  {bestand: '.env.document-library.example', voor: 'Kennisbank (documentbibliotheek)'},
  {bestand: '.env.tika-upload.example', voor: 'Uploads via Tika'},
  {bestand: '.env.projects.example', voor: 'Projecten in LibreChat v0.8.9'},
];

// Namen die op een geheim wijzen. Die staan alleen in .env, nooit in het paneel.
const GEHEIM = /(PASSWORD|_PASS$|SECRET|TOKEN|API_KEY|_KEY$|CREDS_|CREDENTIAL)/;

const VARIABELE = /^(#\s?)?([A-Z_][A-Z0-9_]*)=(.*)$/;

function waardeZonderCommentaar(ruw) {
  let waarde = ruw.trim();
  const aanhaling = waarde[0];
  if (aanhaling === "'" || aanhaling === '"') {
    const einde = waarde.indexOf(aanhaling, 1);
    if (einde > 0) return waarde.slice(1, einde);
  }
  const hekje = waarde.search(/\s+#/);
  if (hekje >= 0) waarde = waarde.slice(0, hekje);
  return waarde.trim();
}

function regelCommentaar(ruw) {
  const waarde = ruw.trim();
  const aanhaling = waarde[0];
  let rest = waarde;
  if (aanhaling === "'" || aanhaling === '"') {
    const einde = waarde.indexOf(aanhaling, 1);
    rest = einde > 0 ? waarde.slice(einde + 1) : '';
  }
  const match = rest.match(/\s+#\s?(.*)$/);
  return match ? match[1].trim() : '';
}

/**
 * Horen twee variabelen bij dezelfde uitleg? Alleen als hun namen in de eerste
 * twee delen gelijk zijn (VERTALER_LITELLM_URL en VERTALER_LITELLM_API_KEY wel,
 * VERTALER_MODEL en VERTALER_MAX_CHARS niet). Liever een uitleg te weinig dan
 * een verkeerde.
 */
export function zelfdeFamilie(a, b) {
  const x = a.split('_');
  const y = b.split('_');
  let gelijk = 0;
  while (gelijk < Math.min(x.length, y.length) && x[gelijk] === y[gelijk]) gelijk++;
  return gelijk >= 2;
}

/**
 * Lees een .env-voorbeeld. Een commentaarblok is de uitleg van de variabele
 * eronder, en van de variabelen die daar direct op volgen met hetzelfde begin
 * van de naam (zie zelfdeFamilie). Een lege regel of een kop (`# --- … ---`)
 * begint een nieuw blok. Een variabele die als commentaar staat
 * (`# NAAM=…`), is optioneel en staat standaard niet aan.
 */
export function leesVoorbeeld(tekst, bestand) {
  const uit = [];
  let uitleg = [];
  let kop = '';
  let vorigeWasVariabele = false;
  let eersteVanBlok = '';
  for (const regel of tekst.split(/\r?\n/)) {
    const schoon = regel.trim();
    const variabele = schoon.match(VARIABELE);
    if (variabele) {
      const [, commentaar, naam, ruw] = variabele;
      if (!vorigeWasVariabele) eersteVanBlok = naam;
      else if (!zelfdeFamilie(eersteVanBlok, naam)) uitleg = [];
      const standaard = waardeZonderCommentaar(ruw);
      const opRegel = regelCommentaar(ruw);
      // `NAAM=''  # 100000`: één woord achter een lege waarde is de ingebouwde standaard.
      const ingebouwd = !standaard && opRegel && !/\s/.test(opRegel) ? opRegel : '';
      uit.push({
        naam,
        standaard,
        ingebouwd,
        uitleg: [...uitleg, ingebouwd ? '' : opRegel].filter(Boolean).join(' '),
        optioneel: Boolean(commentaar),
        groep: kop,
        bestand,
      });
      vorigeWasVariabele = true;
      continue;
    }
    if (schoon === '') {
      uitleg = [];
      vorigeWasVariabele = false;
      continue;
    }
    if (schoon.startsWith('#')) {
      const tekstregel = schoon.replace(/^#+\s?/, '');
      const kopMatch = tekstregel.match(/^-{2,}\s*(.+?)\s*-{2,}$/);
      if (kopMatch) {
        kop = kopMatch[1];
        uitleg = [];
      } else {
        if (vorigeWasVariabele) uitleg = [];
        uitleg.push(tekstregel);
      }
      vorigeWasVariabele = false;
    }
  }
  return uit;
}

/** Voeg de voorbeelden samen; de eerste vermelding van een naam wint, maar een actieve gaat voor een optionele. */
export function voegSamen(lijsten) {
  const perNaam = new Map();
  for (const item of lijsten.flat()) {
    const bestaand = perNaam.get(item.naam);
    if (!bestaand) {
      perNaam.set(item.naam, {...item});
    } else {
      if (!bestaand.uitleg && item.uitleg) bestaand.uitleg = item.uitleg;
      if (bestaand.optioneel && !item.optioneel) {
        bestaand.optioneel = false;
        bestaand.standaard = item.standaard;
      }
    }
  }
  return [...perNaam.values()].sort((a, b) => a.naam.localeCompare(b.naam));
}

/** Koppel elke variabele aan het scherm van het beheerpaneel dat haar overschrijft, of aan 'alleen .env'. */
export function koppelSchermen(variabelen, catalogus) {
  const scherm = new Map();
  const alleenEnv = new Map();
  for (const s of catalogus.schermen ?? []) {
    for (const naam of s.omgevingsvariabelen ?? []) scherm.set(naam, s.naam);
    for (const groep of s.alleenEnv ?? []) {
      for (const naam of groep.variabelen ?? []) alleenEnv.set(naam, groep.reden);
    }
  }
  return variabelen.map((v) => ({
    ...v,
    scherm: scherm.get(v.naam) ?? '',
    geheim: GEHEIM.test(v.naam),
    alleenEnvReden: alleenEnv.get(v.naam) ?? '',
  }));
}

/** Het onderdeel van GovChat-NL waar een variabele bij hoort, afgeleid uit de naam. */
export function onderdeel(naam) {
  const regels = [
    [/^(N8N_ORCHESTRATOR|GOVCHAT_MODEL)/, 'Assistent'],
    [/^(N8N_|AGENTS_)/, 'Workflows (n8n)'],
    [/^(LITELLM|AZURE|OPENAI|ANTHROPIC|MISTRAL)/, 'Taalmodellen (LiteLLM)'],
    [/^GOVCHAT_START/, 'Startscherm'],
    [/^GOVCHAT_ANNOUNCEMENT/, 'Mededeling'],
    [/^GOVCHAT_TOUR/, 'Rondleiding'],
    [/^GOVCHAT_OFFICE/, 'Office-documenten'],
    [/^GOVCHAT_APP_ACCESS/, 'Toegang tot apps'],
    [/^GOVCHAT_MANUAL/, 'Handleiding'],
    [/^GOVCHAT_SETTINGS_/, 'Zichtbaarheid van instellingen'],
    [/^VERSIMPELAAR/, 'Versimpelaar'],
    [/^VERTALER/, 'Vertaler'],
    [/^TRANSCRIPTIE/, 'Transcriptie'],
    [/^ANONIMISEREN/, 'Anonimiseren'],
    [/^(IMAGE_JOBS|IMAGEGEN)/, 'Afbeeldingen maken'],
    [/^BELEIDSKOMPAS/, 'Beleidskompas'],
    [/^(DOCUMENT_LIBRARY|CRAWLER)/, 'Kennisbank en crawler'],
    [/^(OBV_|OPENBESLUITVORMING)/, 'OpenBesluitvorming'],
    [/^TOPDESK/, 'TOPdesk'],
    [/^(OPENID|ADMIN_SSO|ALLOW_|SSO)/, 'Aanmelden (SSO)'],
    [/^ADMIN_PANEL/, 'Beheerportaal van LibreChat'],
    [/^(GOVCHAT_ADMIN|GOVCHAT_OVERLAY)/, 'GovChat Admin'],
    [/^(MONGO|MEILI|REDIS|POSTGRES|PGADMIN|QDRANT|PROJECTS_)/, 'Databases'],
    [/^(TIKA|GOVCHAT_UPLOAD)/, 'Documentverwerking'],
    [/^(BRANDING|LIBRECHAT_NL|CUSTOM_FOOTER|APP_TITLE)/, 'Huisstijl en teksten'],
    [/^(LIBRECHAT|LC_|JWT|CREDS|SESSION|DOMAIN|PUBLIC_BASE_URL)/, 'Chat (LibreChat)'],
    [/^(COMPOSE|GOVCHAT_.*_IMAGE$|GOVCHAT_DATA_ROOT)/, 'Uitrol'],
    [/RETENTION/, 'Bewaarbeleid'],
  ];
  for (const [patroon, naamOnderdeel] of regels) if (patroon.test(naam)) return naamOnderdeel;
  return 'Overig';
}

/** De volledige gegevens voor src/data/beheer.json. */
export function bouwGegevens({voorbeelden, catalogus, ref}) {
  const lijsten = voorbeelden.map(({bestand, tekst}) => leesVoorbeeld(tekst, bestand));
  const variabelen = koppelSchermen(voegSamen(lijsten), catalogus).map((v) => ({...v, onderdeel: onderdeel(v.naam)}));
  return {ref, bron: REPO, variabelen, catalogus};
}

function cel(tekst) {
  return String(tekst ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ').replace(/[{}<>]/g, (t) => `\\${t}`);
}

function proza(tekst) {
  return String(tekst ?? '').replace(/[{}<>]/g, (t) => `\\${t}`);
}

function code(tekst) {
  return `\`${String(tekst).replace(/`/g, '')}\``;
}

function standaardTekst(v) {
  if (v?.standaard) return code(v.standaard);
  if (v?.ingebouwd) return `leeg, ingebouwd: ${code(v.ingebouwd)}`;
  return 'leeg (ingebouwde standaard)';
}

function bronLink(ref, pad) {
  return `[${pad.replace(/^docs\//, '')}](${REPO}/blob/${ref}/${pad})`;
}

/** Schrijf de pagina over het beheerpaneel, scherm voor scherm, uit de catalogus. */
// afbeeldingen: optioneel, de namen (zonder .png) die in static/img/beheer staan.
// Een scherm zonder afbeelding krijgt dan een zin in plaats van een kapotte link,
// zodat een nieuw scherm in de hoofdrepository de bouw van de website niet breekt.
export function paginaBeheerpaneel({catalogus, ref, variabelen, afbeeldingen}) {
  const perNaam = new Map(variabelen.map((v) => [v.naam, v]));
  const r = [];
  r.push('---');
  r.push('title: "Het beheerpaneel, scherm voor scherm"');
  r.push('sidebar_position: 3');
  r.push('description: "Per scherm van GovChat Admin: wat je instelt, de omgevingsvariabele die de standaard levert, waar de waarde wordt bewaard en hoe je teruggaat naar .env."');
  r.push('---');
  r.push('');
  r.push('{/* Deze pagina wordt gemaakt door scripts/sync-beheer.mjs uit docs/beheerpaneel-instellingen.json in de hoofdrepository. Pas die bron aan, niet deze pagina. */}');
  r.push('');
  r.push('# Het beheerpaneel, scherm voor scherm');
  r.push('');
  r.push('GovChat Admin is het beheerpaneel van GovChat-NL. Per scherm staat hieronder wat je er instelt, en voor elke instelling de twee manieren om haar te zetten: **via het beheerpaneel**, voor de dagelijkse beheerder, en **via een omgevingsvariabele** in `.env`, voor wie installeert of uitrolt. Waarom er twee manieren zijn en wat er gebeurt bij een herstart of upgrade, staat bij [instellingen](./instellingen).');
  r.push('');
  r.push(':::info[Het beheerpaneel wint]');
  r.push('');
  r.push('Een waarde die in het beheerpaneel is opgeslagen, gaat voor de omgevingsvariabele, ook na een herstart of upgrade. Verander je dan `.env`, dan zie je geen effect. Ga in het paneel terug naar de serverinstellingen met de knop die per scherm hieronder staat.');
  r.push('');
  r.push(':::');
  r.push('');
  r.push(`Het paneel bewaart zijn waarden in de datamap van de container \`${catalogus.container}\`: \`${catalogus.datamap}\` op de server. Neem die map mee in de back-up. Na een wijziging in \`.env\` maak je de container opnieuw aan met \`docker compose up -d ${catalogus.container}\`; alleen herstarten leest \`.env\` niet opnieuw.`);
  r.push('');
  r.push('De schermafbeeldingen zijn gemaakt met een lege datamap en zonder draaiende stack. Schermen die een andere dienst nodig hebben, zoals de status, de kennisbank en de crawler, laten daarom zien dat die dienst niet bereikbaar is.');
  r.push('');
  let groep = null;
  for (const s of catalogus.schermen) {
    const g = s.groep || 'Algemeen';
    if (g !== groep) {
      r.push(`## ${g}`);
      r.push('');
      groep = g;
    }
    r.push(`### ${s.naam}`);
    r.push('');
    r.push(proza(s.wat));
    r.push('');
    if (!afbeeldingen || afbeeldingen.has(s.pagina)) {
      r.push(`![Het scherm ${s.naam} in GovChat Admin](/img/beheer/${s.pagina}.png)`);
    } else {
      r.push('*Een schermafbeelding van dit scherm volgt.*');
    }
    r.push('');
    if (s.alleenLezen) {
      r.push(`*Alleen lezen.* ${proza(s.alleenLezen)}`);
      r.push('');
    }
    if (s.omgevingsvariabelen?.length) {
      r.push(`| Via het beheerpaneel | Via code (omgevingsvariabele) | Standaard in \`.env.example\` |`);
      r.push('| --- | --- | --- |');
      for (const naam of s.omgevingsvariabelen) {
        r.push(`| GovChat Admin → ${cel(s.naam)} | ${code(naam)} | ${standaardTekst(perNaam.get(naam))} |`);
      }
      r.push('');
    }
    if (s.alleenPaneel) {
      r.push(`**Alleen in het beheerpaneel.** ${proza(s.alleenPaneel)}`);
      r.push('');
    }
    for (const groepEnv of s.alleenEnv ?? []) {
      r.push(`**Alleen in \`.env\`:** ${groepEnv.variabelen.map(code).join(', ')}. ${proza(groepEnv.reden)}`);
      r.push('');
    }
    const regels = [];
    if (s.bestanden?.length) regels.push(`**Bewaard in** ${s.bestanden.map(code).join(', ')} in de datamap.`);
    if (s.terug) regels.push(`**Terug naar \`.env\`:** ${proza(s.terug)}.`);
    if (s.direct) regels.push(`**Werkt:** ${proza(s.direct)}`);
    if (regels.length) {
      r.push(regels.join(' '));
      r.push('');
    }
    r.push(`Meer: ${s.documenten.map((d) => bronLink(ref, d)).join(', ')}.`);
    r.push('');
  }
  return r.join('\n');
}
