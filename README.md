# GovChat-NL Documentatie

**Bekijk de documentatie op [govchat-nl.github.io](https://govchat-nl.github.io/)**

De documentatiesite van [GovChat-NL](https://github.com/GovChat-NL/GovChat-NL), gebouwd met [Docusaurus](https://docusaurus.io/).

## Issues indienen

Heb je feedback op de documentatie? Je kunt een issue aanmaken via GitHub:

1. Ga naar [Issues](https://github.com/GovChat-NL/GovChat-NL.github.io/issues/new/choose)
2. Kies een van de templates:
   - **Inhoud reviewen of corrigeren** — Fout gevonden, informatie mist of is onduidelijk
   - **Nieuwe documentatiepagina** — Voorstel voor een pagina die nog niet bestaat
   - **Bug in documentatiesite** — Kapotte link, weergavefout of ander technisch probleem
3. Vul het formulier in en klik op **Submit new issue**

## Lokaal draaien

```sh
npm ci
npm start        # ontwikkelserver
npm test         # tests van de roadmap, de beheerpagina's en de paginakaart
npm run build    # volledige build, faalt op kapotte links
```

## Roadmap

De [roadmappagina](https://govchat-nl.github.io/docs/visie/roadmap) leest `src/data/roadmap.json`. De deploy-workflow draait bij elke wijziging op `main` en daarnaast elke zes uur, en ververst dat bestand dan eerst uit het GitHub Project van de community. Alleen de titel, het thema, de horizon en de status van een item worden overgenomen; een item zonder thema, horizon of status komt niet op de website.

Stel daarvoor eenmalig in bij **Settings → Secrets and variables → Actions**:

| Naam | Soort | Waarde |
| --- | --- | --- |
| `ROADMAP_TOKEN` | Secret | Token met alleen leesrecht op Projects van de organisatie |
| `ROADMAP_ORG` | Variable | Naam van de organisatie waar het Project staat |
| `ROADMAP_PROJECT_NUMBER` | Variable | Nummer van het Project |

Zonder deze instellingen, of als het verversen mislukt, toont de website de momentopname die in de repository staat. De workflow geeft dan een waarschuwing en gaat door. Lokaal verversen kan met dezelfde drie omgevingsvariabelen en `npm run roadmap:sync`.

GitHub zet geplande workflows uit als er zestig dagen niets in de repository is gewijzigd. Zet de workflow dan weer aan op het tabblad Actions.

## Beheerdocumentatie

De sectie [Beheer](https://govchat-nl.github.io/docs/beheer/hoe-het-werkt) haalt twee dingen uit de [hoofdrepository](https://github.com/GovChat-NL/GovChat-NL): de omgevingsvariabelen uit de `.env*.example`-bestanden en het overzicht per scherm van het beheerpaneel uit `docs/beheerpaneel-instellingen.json`. Daaruit maakt `npm run beheer:sync` het bestand `src/data/beheer.json` en de pagina `docs/beheer/beheerpaneel.md`. Pas die pagina dus niet met de hand aan, maar de bron in de hoofdrepository.

De deploy-workflow ververst dit bij elke build, van de branch in de variabele `GOVCHAT_REF` (standaard `dev`). Lukt dat niet, dan blijft de momentopname uit deze repository staan. Lokaal kun je een wijziging bekijken voordat die is gemerged met `GOVCHAT_BRON=/pad/naar/GovChat-NL npm run beheer:sync`.

De schermafbeeldingen in `static/img/beheer/` maak je opnieuw met `scripts/beheerpaneel-schermafbeeldingen.js` in de hoofdrepository; dat script start het beheerpaneel met een lege datamap en een verzonnen wachtwoord.

## Nieuws en releaseberichten

Berichten staan in `nieuws/`, als Markdown met de datum voorin de bestandsnaam. Bij elke versie van GovChat-NL komt er een releasebericht: kopieer `nieuws/_sjabloon-releasebericht.md` en vul het in vanuit de samenvatting in `CHANGELOG.md` van de hoofdrepository. Gebruik alleen de tags uit `nieuws/tags.yml`, en zet `{/* truncate */}` na de inleiding; de build faalt anders. De berichten zijn ook te volgen via `/nieuws/rss.xml`.

## Wie gebruikt GovChat-NL

De pagina leest `src/data/gebruikers.json`. Zet een organisatie er alleen in met toestemming, en vul bij `toestemming` in waar die vandaan komt: `stuurgroep` voor een lid van de stuurgroep (dat moet dan ook op de governancepagina staan), de link naar het issue met het formulier *Mijn organisatie op de gebruikerspagina*, of `opgegeven door de stuurgroep op JJJJ-MM-DD`. `npm test` weigert een regel zonder geldige toestemming, met onbekende velden of met een e-mailadres, en controleert dat elk stuurgroeplid op de pagina staat.

## Deelkaarten

Deel je een link naar deze website in Teams, WhatsApp of LinkedIn, dan toont de app een afbeelding van de pagina. Die afbeelding maakt de plugin [`plugins/deelkaarten`](plugins/deelkaarten) bij elke build: een kaart van 1200 × 630 pixels met het logo, het onderdeel van de site, de paginatitel en de omschrijving uit de frontmatter (`description`). De kaarten komen in `build/img/deelkaarten/` en de plugin zet ze in `og:image` en `twitter:image` van elke pagina. Een betere omschrijving in de frontmatter geeft dus ook een betere kaart. `static/img/deelkaart.png` is de kaart voor pagina's zonder eigen kaart.

Het lettertype is Inter, onder de SIL Open Font License (zie `plugins/deelkaarten/fonts/OFL.txt`).

## Welke pagina's raakt een wijziging?

`src/data/paginakaart.json` legt per pagina en per groep schermafbeeldingen vast welke bestanden in de hoofdrepository erover gaan, en hoe je een schermafbeelding opnieuw maakt. `npm run paginakaart -- --pr <nummer>` of `--sinds <tijdstip>` geeft de pagina's om na te lopen. Een test controleert dat elke pagina en afbeelding in de kaart staat. Uitleg: [Deze website bijhouden](https://govchat-nl.github.io/docs/community/website-bijhouden).
