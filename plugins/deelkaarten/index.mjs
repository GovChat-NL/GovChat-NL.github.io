// Docusaurus-plugin: maakt na de build voor elke pagina een deelkaart en zet die
// in og:image en twitter:image. Zie lib.mjs voor de opmaak.
import {readFile, readdir, writeFile, mkdir} from 'node:fs/promises';
import {join, relative, sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import sharp from 'sharp';
import {MAP, kaartNaam, leesPagina, maakKaart, onderdeel, zetKaart} from './lib.mjs';

const hier = fileURLToPath(new URL('.', import.meta.url));

async function htmlBestanden(map) {
  const uit = [];
  for (const item of await readdir(map, {withFileTypes: true})) {
    const pad = join(map, item.name);
    if (item.isDirectory()) uit.push(...await htmlBestanden(pad));
    else if (item.name.endsWith('.html') && item.name !== '404.html') uit.push(pad);
  }
  return uit;
}

export default function deelkaarten(context) {
  return {
    name: 'deelkaarten',
    async postBuild({outDir}) {
      const logo = await readFile(join(hier, 'logo.png'));
      const fontDir = join(hier, 'fonts');
      const site = new URL(context.siteConfig.url).host;
      const basis = context.siteConfig.url.replace(/\/$/, '') + context.siteConfig.baseUrl;
      await mkdir(join(outDir, MAP), {recursive: true});
      const bestanden = await htmlBestanden(outDir);
      const gemaakt = new Map();
      let pagina = 0;
      // Een paar tegelijk: snel genoeg, zonder de runner vol te zetten.
      const werk = bestanden.slice();
      async function volgende() {
        for (let bestand = werk.shift(); bestand; bestand = werk.shift()) {
          const pad = relative(outDir, bestand).split(sep).join('/');
          const html = await readFile(bestand, 'utf8');
          const {titel, omschrijving} = leesPagina(html, context.siteConfig.title);
          if (!titel) continue;
          const naam = kaartNaam(pad);
          if (!gemaakt.has(naam)) {
            gemaakt.set(naam, true);
            const png = await maakKaart({sharp, titel, omschrijving, onderdeel: onderdeel(pad), logo, fontDir, site});
            await writeFile(join(outDir, MAP, naam), png);
          }
          const alt = titel === context.siteConfig.title ? titel : `${titel} | ${context.siteConfig.title}`;
          await writeFile(bestand, zetKaart(html, `${basis}${MAP}/${naam}`, alt));
          pagina += 1;
        }
      }
      await Promise.all(Array.from({length: 4}, volgende));
      console.log(`[deelkaarten] ${pagina} pagina's met een eigen deelkaart.`);
    },
  };
}
