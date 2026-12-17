// Paginakaart: welke pagina's en afbeeldingen van de website horen bij welke
// bestanden in de hoofdrepository. Zie docs/community/website-bijhouden.md.

/** Zet een patroon met *, ** en {a,b} om in een reguliere expressie. */
export function patroonNaarRegex(patroon) {
  let uit = '';
  let i = 0;
  let inAccolade = false;
  while (i < patroon.length) {
    const t = patroon[i];
    if (t === '*') {
      if (patroon[i + 1] === '*') {
        // "**/" mag ook nul mappen zijn
        if (patroon[i + 2] === '/') {
          uit += '(?:.*/)?';
          i += 3;
        } else {
          uit += '.*';
          i += 2;
        }
        continue;
      }
      uit += '[^/]*';
    } else if (t === '?') {
      uit += '[^/]';
    } else if (t === '{') {
      inAccolade = true;
      uit += '(?:';
    } else if (t === '}' && inAccolade) {
      inAccolade = false;
      uit += ')';
    } else if (t === ',' && inAccolade) {
      uit += '|';
    } else {
      uit += t.replace(/[.+^$()|[\]\\]/g, '\\$&');
    }
    i += 1;
  }
  return new RegExp(`^${uit}$`);
}

export function past(patroon, bestand) {
  return patroonNaarRegex(patroon).test(bestand);
}

function isFeat(titel = '') {
  return /^feat(\(|:|!)/i.test(titel.trim());
}

function isRelease(pr = {}) {
  return pr.base === 'main' || /^(release|chore\(release\))/i.test((pr.titel || '').trim());
}

/**
 * Geeft per websitepagina en per afbeeldingsgroep de redenen om hem na te lopen.
 * wijzigingen: [{ nummer, titel, base, bestanden: [pad, ...] }]
 */
export function teControleren(kaart, wijzigingen) {
  const paginas = new Map();
  const afbeeldingen = new Map();
  const voegToe = (map, sleutel, reden) => {
    if (!map.has(sleutel)) map.set(sleutel, []);
    const lijst = map.get(sleutel);
    if (!lijst.includes(reden)) lijst.push(reden);
  };

  for (const w of wijzigingen) {
    const label = w.nummer ? `#${w.nummer}` : 'wijziging';
    for (const [pagina, info] of Object.entries(kaart.paginas)) {
      for (const bestand of w.bestanden || []) {
        if ((info.bronnen || []).some((p) => past(p, bestand))) {
          voegToe(paginas, pagina, `${label}: ${bestand}`);
        }
      }
    }
    for (const groep of kaart.afbeeldingen) {
      for (const bestand of w.bestanden || []) {
        if ((groep.bronnen || []).some((p) => past(p, bestand))) {
          voegToe(afbeeldingen, groep.patroon, `${label}: ${bestand}`);
        }
      }
    }
    if (isFeat(w.titel) || isRelease(w)) {
      const soort = isRelease(w) ? 'release' : 'nieuwe functie';
      for (const pagina of kaart.overzichtspaginas.paginas) {
        voegToe(paginas, pagina, `${label}: ${soort}${w.titel ? ` (${w.titel})` : ''}`);
      }
    }
  }
  // Bestanden buiten de website die overzichtspagina's of afbeeldingen van de website gebruiken.
  const extern = new Map();
  for (const e of kaart.buiten_de_website || []) {
    const sleutel = `${e.repository}: ${e.bestand}`;
    for (const p of kaart.overzichtspaginas.paginas) {
      for (const r of paginas.get(p) || []) voegToe(extern, sleutel, r);
    }
    for (const [patroon, redenen] of afbeeldingen) {
      if ((e.afbeeldingen || []).some((a) => past(patroon, a))) {
        for (const r of redenen) voegToe(extern, sleutel, `${r} (afbeelding ${patroon})`);
      }
    }
  }
  return { paginas, afbeeldingen, extern };
}

/**
 * Controleert de kaart tegen de website zelf.
 * paginas: alle pagina's onder docs/ plus src/pages/index.tsx
 * afbeeldingen: alle bestanden onder static/img
 * Geeft een lijst met fouten (leeg = in orde).
 */
export function controleerKaart(kaart, { paginas, afbeeldingen }) {
  const fouten = [];
  const inKaart = new Set(Object.keys(kaart.paginas));
  for (const p of paginas) {
    if (!inKaart.has(p)) fouten.push(`Pagina ${p} staat niet in src/data/paginakaart.json.`);
  }
  const bestaand = new Set(paginas);
  for (const p of inKaart) {
    if (!bestaand.has(p)) fouten.push(`Pagina ${p} staat in de paginakaart maar bestaat niet meer.`);
  }
  for (const [p, info] of Object.entries(kaart.paginas)) {
    if (!Array.isArray(info.bronnen)) fouten.push(`Pagina ${p} heeft geen lijst bronnen.`);
    else if (info.bronnen.length === 0 && !info.geen_bron) {
      fouten.push(`Pagina ${p} heeft geen bronnen; geef dan met geen_bron aan waarom.`);
    }
  }
  for (const p of kaart.overzichtspaginas.paginas) {
    if (!inKaart.has(p)) fouten.push(`Overzichtspagina ${p} staat niet onder paginas.`);
  }
  for (const a of afbeeldingen) {
    if (!kaart.afbeeldingen.some((g) => past(g.patroon, a))) {
      fouten.push(`Afbeelding ${a} hoort bij geen groep in de paginakaart; zet erbij hoe je hem maakt.`);
    }
  }
  const alleAfbeeldingen = new Set(afbeeldingen);
  for (const e of kaart.buiten_de_website || []) {
    for (const a of e.afbeeldingen || []) {
      if (!alleAfbeeldingen.has(a)) {
        fouten.push(`${e.repository} ${e.bestand} gebruikt ${a}, maar die afbeelding bestaat niet meer op de website.`);
      }
    }
  }
  for (const g of kaart.afbeeldingen) {
    if (!g.maken) fouten.push(`Afbeeldingsgroep ${g.patroon} zegt niet hoe je de afbeeldingen maakt.`);
    if (!['main', 'dev', 'archief', 'website'].includes(g.versie)) {
      fouten.push(`Afbeeldingsgroep ${g.patroon} heeft geen geldige versie (main, dev, archief of website).`);
    }
  }
  return fouten;
}

/** Bronpatronen die in de hoofdrepository niets meer vinden, bijvoorbeeld na een hernoeming. */
export function verweesdeBronnen(kaart, bestandenHoofdrepo) {
  const uit = [];
  const alle = [
    ...Object.entries(kaart.paginas).flatMap(([p, i]) => (i.bronnen || []).map((b) => [p, b])),
    ...kaart.afbeeldingen.flatMap((g) => (g.bronnen || []).map((b) => [g.patroon, b])),
  ];
  const gezien = new Set();
  for (const [waar, patroon] of alle) {
    const sleutel = `${waar}|${patroon}`;
    if (gezien.has(sleutel)) continue;
    gezien.add(sleutel);
    const re = patroonNaarRegex(patroon);
    if (!bestandenHoofdrepo.some((b) => re.test(b))) uit.push({ waar, patroon });
  }
  return uit;
}

export function rapport({ paginas, afbeeldingen, extern = new Map() }, kaart) {
  const regels = [];
  if (paginas.size === 0 && afbeeldingen.size === 0 && extern.size === 0) {
    return 'Geen pagina\'s of afbeeldingen om na te lopen.\n';
  }
  if (paginas.size) {
    regels.push('## Pagina\'s om na te lopen', '');
    for (const [p, redenen] of [...paginas].sort()) {
      const gen = kaart.paginas[p]?.gegenereerd ? ' (wordt gegenereerd)' : '';
      regels.push(`- \`${p}\`${gen}`);
      for (const r of redenen.slice(0, 5)) regels.push(`  - ${r}`);
      if (redenen.length > 5) regels.push(`  - en nog ${redenen.length - 5}`);
    }
    regels.push('');
  }
  if (afbeeldingen.size) {
    regels.push('## Afbeeldingen om opnieuw te maken', '');
    for (const [patroon, redenen] of [...afbeeldingen].sort()) {
      const g = kaart.afbeeldingen.find((x) => x.patroon === patroon);
      regels.push(`- \`${patroon}\` (versie ${g.versie}): ${g.maken}`);
      for (const r of redenen.slice(0, 5)) regels.push(`  - ${r}`);
      if (redenen.length > 5) regels.push(`  - en nog ${redenen.length - 5}`);
    }
    regels.push('');
  }
  if (extern.size) {
    regels.push('## Ook buiten de website nalopen', '');
    for (const [bestand, redenen] of [...extern].sort()) {
      regels.push(`- \`${bestand}\``);
      for (const r of redenen.slice(0, 3)) regels.push(`  - ${r}`);
      if (redenen.length > 3) regels.push(`  - en nog ${redenen.length - 3}`);
    }
    regels.push('');
  }
  return regels.join('\n');
}
