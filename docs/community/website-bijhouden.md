---
sidebar_position: 9
title: "Deze website bijhouden"
description: "Welke wijziging in GovChat-NL welke pagina's en schermafbeeldingen van deze website raakt, en hoe je dat opzoekt."
---

# Deze website bijhouden

Deze website beschrijft wat er in de [hoofdrepository](https://github.com/GovChat-NL/GovChat-NL) staat. Verandert daar iets, dan moet een deel van de website mee. Deze pagina legt uit hoe je opzoekt welk deel.

## De paginakaart

In `src/data/paginakaart.json` staat voor elke pagina van deze website welke bestanden in de hoofdrepository erover gaan. Bijvoorbeeld:

| Pagina op de website | Gaat over |
| --- | --- |
| Apps › Vertaler | `docs/vertaler.md` en `overlay/src/apps/vertaler/` |
| Functies › Koppelingen | de documenten over OpenBesluitvorming, TOPdesk, wetten, CBS, PDOK, bekendmakingen en het Omgevingsloket |
| Snelle start | `README.md`, `Makefile` en `docker-compose.yml` |

Voor de schermafbeeldingen staat er per groep bij:

- **welke versie** ze laten zien: `main` (de huidige versie), `dev` (de ontwikkelversie), `archief` (de vorige versie, niet meer bijwerken) of `website` (illustraties van de website zelf);
- **hoe je ze opnieuw maakt**, bijvoorbeeld met `scripts/beheerpaneel-schermafbeeldingen.js` in de hoofdrepository;
- **welke bestanden** het scherm bepalen, zodat een wijziging daarin opvalt.

Een paar pagina's vatten alles samen: [Wat kan GovChat-NL?](../functies/overzicht), [Alle tools en apps](../functies/alle-tools-en-apps), [Zo ziet het eruit](../functies/zo-ziet-het-eruit), de introductie en de homepage. Die loop je na bij **elke nieuwe functie** (een PR met `feat` in de titel) en bij **elke release** naar `main`, want dan verandert de status van functies van *Ontwikkelversie* naar *Beschikbaar*.

## De README van de hoofdrepository

De [README](https://github.com/GovChat-NL/GovChat-NL#readme) vat de functies samen en toont schermafbeeldingen die op deze website staan. In de paginakaart staat onder `buiten_de_website` welke afbeeldingen dat zijn. Het script noemt de README daarom ook als een overzichtspagina verandert of als een van die afbeeldingen opnieuw gemaakt moet worden. Een test faalt als een afbeelding die de README gebruikt van de website verdwijnt.

## Opzoeken wat je moet nalopen

Het script `scripts/paginakaart.mjs` leest de kaart en geeft een lijst met pagina's en afbeeldingen, met per regel de PR en het bestand dat de aanleiding is.

```sh
# Na één of meer PR's in de hoofdrepository
npm run paginakaart -- --pr 270 --pr 384

# Alles wat sinds een moment naar dev of main is gemerged
npm run paginakaart -- --sinds 2026-12-17T12:00:00Z

# Alleen naar main, bijvoorbeeld na een release
npm run paginakaart -- --sinds 2026-12-16T00:00:00Z --base main

# Een losse lijst bestanden
npm run paginakaart -- --bestanden docs/vertaler.md overlay/src/apps/start/start.js
```

Het script gebruikt de openbare GitHub API. Met `GITHUB_TOKEN`, of een ingelogde GitHub CLI, is de limiet ruimer.

De deploy-workflow draait dit elke zes uur voor de PR's van de afgelopen zes uur. De lijst staat in de samenvatting van die run in GitHub Actions. De workflow verandert zelf niets aan de pagina's: nalopen en aanpassen blijft mensenwerk, of het werk van wie de website bijhoudt.

## De kaart klopt nog

Bij elke pull request op deze website controleert een test dat:

- elke pagina in de kaart staat, met bronnen of met een reden waarom er geen bron is;
- elke afbeelding in `static/img` bij een groep hoort die zegt hoe je hem maakt;
- er geen pagina's in de kaart staan die niet meer bestaan.

Voeg je een pagina of afbeelding toe, zet hem dan ook in de kaart. Anders faalt de test.

Bestanden in de hoofdrepository kunnen hernoemd worden. Met een checkout van de hoofdrepository ernaast zie je welke bronnen niets meer vinden:

```sh
npm run paginakaart -- --controle --hoofdrepo ../GovChat-NL
```

## Waar je op let

- **Feiten uit de hoofdrepository.** Schrijf alleen op wat in de code en de documentatie van de hoofdrepository staat.
- **Status.** Gebruik *Beschikbaar* voor wat in `main` zit, *Ontwikkelversie* voor `dev` en *In review* voor een open PR. Zie [de statussen](../functies/overzicht#wat-betekenen-de-statussen).
- **Schermafbeeldingen alleen met verzonnen gegevens.** Geen echte namen, gesprekken, interne adressen of sleutels.
- **Gegenereerde pagina's.** Het beheerpaneel scherm voor scherm en de lijst met omgevingsvariabelen worden bij elke deploy gemaakt. Pas daar de generator aan, niet de pagina.
