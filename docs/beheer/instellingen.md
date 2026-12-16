---
title: "Instellingen: beheerpaneel en .env"
sidebar_position: 2
description: "Twee manieren om een instelling te zetten, welke wint, en waar een waarde blijft bij een herstart, het opnieuw aanmaken van een container en een upgrade."
---

# Instellingen: beheerpaneel en `.env`

Bijna elke instelling van GovChat-NL kun je op twee manieren zetten:

| | Via het beheerpaneel (GovChat Admin) | Via code (omgevingsvariabele in `.env`) |
| --- | --- | --- |
| **Voor wie** | De dagelijkse beheerder | Wie installeert of uitrolt |
| **Hoe** | Klikken, opslaan, direct zichtbaar | Een regel in `.env` of in de deployment, herhaalbaar en zonder klikken |
| **Voorbeeld** | GovChat Admin → Apps → Startscherm → Titel | `GOVCHAT_START_TITLE` |

Welke variabele bij welk scherm hoort, staat bij [het beheerpaneel, scherm voor scherm](./beheerpaneel). Alle variabelen staan in [omgevingsvariabelen](./omgevingsvariabelen).

## Wie wint

De volgorde is altijd: **eerst het beheerpaneel, dan de omgevingsvariabele, dan de ingebouwde standaard** van GovChat-NL.

- Zolang er in het paneel niets is opgeslagen, geldt de waarde uit `.env`.
- Zodra een beheerder in het paneel opslaat, gaat die waarde voor. Ook na een herstart of een upgrade.
- Op de meeste schermen staat bij elke instelling waar de huidige waarde vandaan komt: uit het beheer, uit de serverinstellingen of de standaard. Met de knop *Terug naar de serverinstellingen* (of *Standaard herstellen*, *Override verwijderen*; per scherm staat welke) haal je de keuze uit het paneel weg. Daarna geldt `.env` weer.

:::warning[Een gewijzigde .env heeft soms geen zichtbaar effect]

Is er voor een instelling een waarde in het paneel opgeslagen, dan verandert een nieuwe waarde in `.env` niets. Dat verrast beheerders. Kijk eerst in het paneel waar de waarde vandaan komt, en gebruik de knop om terug te gaan naar de serverinstellingen.

:::

### Instellingen met één smaak

Sommige instellingen staan bewust maar op één plek. Bij [het beheerpaneel](./beheerpaneel) staat per scherm welke, met de reden.

- **Alleen in `.env`:** geheimen (wachtwoorden, tokens, API-sleutels), adressen van taalmodellen en diensten, en capaciteit. Die horen bij de inrichting van de server en staan nooit in het paneel.
- **Alleen in het paneel:** inhoud die te lang of te gestructureerd is voor een variabele, zoals de teksten van de handleiding en de rondleiding, de lijst met apps en de inhoud van het Beleidskompas. De standaard daarvan komt uit de repository.

De controle `scripts/check-instellingen.py` in de hoofdrepository faalt als een scherm van het paneel niet beschreven is, of als een variabele die de software leest niet in `.env.example` staat.

## Waar een waarde blijft

### Omgevingsvariabelen

Een variabele die je alleen in een draaiende container of in een shell zet, is na een herstart of het opnieuw aanmaken van de container weg. Zet variabelen daarom blijvend:

- in **`.env` naast `docker-compose.yml`** op de server. Dat bestand staat niet in Git, dus een update overschrijft het niet. Zie [serverspecifieke instellingen](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/serverspecifieke-instellingen.md);
- of, bij beheerde hosting, in de **omgevingsinstellingen van het platform**. Let op: sommige platforms maken `.env` bij een update opnieuw aan of overschrijven het. Zet de waarden dan in de instellingen van het platform zelf, niet in het bestand op de server;
- of in de [uitrolrepository](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/uitrolrepository.md) van je organisatie, voor instellingen zonder geheimen.

### Herstarten is niet genoeg

| Commando | Leest `.env` opnieuw? |
| --- | --- |
| `docker compose restart <dienst>` | **Nee.** De container start met de oude waarden. |
| `docker compose up -d <dienst>` | **Ja.** Compose maakt de container opnieuw aan als de configuratie is veranderd. |

Na een wijziging in `.env` gebruik je dus altijd `docker compose up -d` met de dienst die de variabele leest. Voor het beheerpaneel en de apps is dat `govchat-overlay-admin`. Variabelen die in de workflows worden ingebakken (zoals de beschrijvingen van hulpmiddelen) vragen ook het opnieuw laden van de workflows; het document van het onderdeel zegt dat.

### Waarden uit het beheerpaneel

Het paneel bewaart zijn waarden in de datamap van de container `govchat-overlay-admin`: `${GOVCHAT_DATA_ROOT}/overlay/data` op de server (standaard `/opt/librechat/overlay/data`). Per scherm staat bij [het beheerpaneel](./beheerpaneel) in welk bestand.

- Die map moet **blijvend** zijn. In de standaard-Compose is dat een map op de server, dus een herstart of het opnieuw aanmaken van de container raakt de waarden niet.
- Neem de map mee in de **back-up**; zie [bijwerken](./bijwerken).
- `docker compose down` laat de map staan. Verwijder haar niet.

## Bij een upgrade

- **Opgeslagen waarden blijven.** Een nieuwe versie overschrijft niets wat in het paneel is opgeslagen.
- **Soms aangevuld.** Voegt een nieuwe versie een app toe, dan komt die één keer achteraan in een opgeslagen lijst met apps.
- **Soms gemigreerd.** Verandert de vorm van een instelling, dan levert de nieuwe versie een migratiescript dat je draait met `make migraties`. Zie [migraties](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/migraties.md).
- **Hernoemde of vervallen variabelen** staan in [`UPGRADE.md`](https://github.com/GovChat-NL/GovChat-NL/blob/dev/UPGRADE.md) en het [wijzigingsoverzicht](https://github.com/GovChat-NL/GovChat-NL/blob/dev/CHANGELOG.md), met de nieuwe naam. Vergelijk bij elke upgrade je `.env` met `.env.example`; zie [bijwerken](./bijwerken).
