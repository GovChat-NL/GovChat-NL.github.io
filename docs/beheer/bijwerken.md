---
title: "Bijwerken en terugdraaien"
sidebar_position: 6
description: "Een nieuwe versie van GovChat-NL uitrollen in zeven stappen, en terug naar de vorige versie."
---

# Bijwerken en terugdraaien

De volledige handleiding staat in [bijwerken](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/bijwerken.md). Wat er per versie verandert, staat in het [wijzigingsoverzicht](https://github.com/GovChat-NL/GovChat-NL/blob/dev/CHANGELOG.md) en de [uitrolnotities](https://github.com/GovChat-NL/GovChat-NL/blob/dev/UPGRADE.md). Hoe versies werken, staat in [versies en releases](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/releases.md).

## De zeven stappen

1. **Lees wat er verandert**: de releasenotes, `CHANGELOG.md` en `UPGRADE.md`. Moet een functionaliteit opnieuw langs de toets? Zie [hoe het werkt](./hoe-het-werkt#versies-en-wanneer-je-opnieuw-toetst).
2. **Maak een back-up** van de datamap (`GOVCHAT_DATA_ROOT`, met daarin de waarden van het beheerpaneel), de Docker-volumes en `.env`.
3. **Haal de nieuwe versie op**: een releasetag op `main`, nooit `dev` in productie. Werk je met een [uitrolrepository](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/uitrolrepository.md), dan doet `toepassen.py` deze stap.
4. **Vergelijk de configuratie**: neem nieuwe variabelen uit `.env.example` over en draai `make migraties FASE=voor-start`.
5. **Werk de containers bij** met `docker compose up -d --build` (of `--no-build` met images uit CI).
6. **Laad de workflows** opnieuw. Wijzigingen die je rechtstreeks in n8n hebt gemaakt, gaan daarbij verloren.
7. **Controleer** dat `docker compose ps` bij elke dienst `healthy` toont, en daarna op de statuspagina van het beheerpaneel en met een paar vragen in de chat.

## Terug naar de vorige versie

1. Stop de stack met `docker compose down` (nooit `down -v`: dat verwijdert de volumes).
2. Zet de code terug op de versie die je bij stap 3 noteerde, met `git checkout`.
3. Zet de back-up van de datamap en de volumes terug als de nieuwe versie gegevens heeft gewijzigd. Bij twijfel: terugzetten.
4. Start opnieuw met `docker compose up -d --build` en laad de workflows.

Alleen de code terugzetten is niet altijd genoeg: een nieuwere versie kan gegevens hebben opgeslagen in een vorm die de oudere niet leest. De handleiding beschrijft ook wat je doet als het misgaat.

## Wat er met je instellingen gebeurt

Waarden uit het beheerpaneel blijven bij een upgrade staan en gaan voor nieuwe standaarden uit `.env`. Zie [instellingen](./instellingen#bij-een-upgrade).
