---
sidebar_position: 1
slug: /intro
---

# Welkom bij GovChat-NL

GovChat-NL is een open-source AI-platform voor Nederlandse overheden. Medewerkers stellen vragen aan een AI-assistent, laten teksten schrijven of samenvatten en gebruiken apps voor één taak, zoals vertalen, notuleren of lakken voor de Woo. De organisatie installeert en beheert het zelf, in de eigen omgeving, en kiest zelf welk taalmodel ze gebruikt.

## Wat kun je ermee?

- [Voor wie beslist](functies/voor-beslissers) — wat je nodig hebt, waar de kosten zitten en waar gegevens heen gaan
- [Wat kan GovChat-NL?](functies/overzicht) — alle functies op een rij, met per functie de status
- [Zo ziet het eruit](functies/zo-ziet-het-eruit) — een rondleiding in beeld, van inloggen tot het appmenu
- [Alle tools en apps](functies/alle-tools-en-apps) — elk hulpmiddel en elke app, met status
- [In de chat](functies/in-de-chat) — modelkeuze, grafieken, procesdiagrammen, Office-documenten en klikbare bronnen
- [Apps](apps/overzicht) — Versimpelaar, Transcriptie, Vertaler, Anonimiseren, Alt-teksten, Vergelijken en Beleidskompas
- [Koppelingen](functies/koppelingen) — de kennisbank, OpenBesluitvorming, CBS StatLine en andere bronnen
- [Beheer](functies/beheer) — wat een beheerder instelt en waar
- [Roadmap](visie/roadmap) — waar de community nu aan werkt

## Waarom GovChat-NL?

- **In eigen beheer.** Gesprekken, documenten en instellingen staan in de omgeving van de organisatie. De organisatie kiest de aanbieder van het taalmodel, of draait een eigen model.
- **Gebouwd op bestaande open source.** LibreChat voor de chat, n8n voor de hulpmiddelen van de assistent en LiteLLM voor de verbinding met taalmodellen. Wat GovChat-NL toevoegt, staat open op GitHub.
- **Voor en door overheden.** Gemeenten, provincies en andere overheden ontwikkelen het samen door en delen wat ze bouwen.
- **Te toetsen voor het aangaat.** De afspraak is dat nieuwe functies standaard uit staan, zodat de organisatie ze eerst kan beoordelen op privacy en beveiliging.

## Aan de slag

- [Architectuur en componenten](architectuur/librechat) — services, gegevensstromen en grenzen
- [Snelle start](handleidingen/librechat-pre-release) — start de standaard Compose-stack
- [Beheer: hoe het werkt](beheer/hoe-het-werkt) — rollen, uitrol, toetsen en versies, met het [beheerpaneel scherm voor scherm](beheer/beheerpaneel)
- [Omgevingsvariabelen](beheer/omgevingsvariabelen) — doorzoekbaar overzicht van alle instellingen
- [Live tool-calling](architectuur/live-tool-calling) — bridge-events als native LibreChat-toolkaarten
- [Beveiliging en deployment](handleidingen/deployment/overzicht) — productieoverwegingen en beheer
- [GitHub-broncode](https://github.com/GovChat-NL/GovChat-NL) — huidige hoofdrepository

## Techniek in het kort

De standaardinstallatie gebruikt **LibreChat** als webinterface, **n8n** voor de orkestratie van de assistent en zijn hulpmiddelen, en een OpenAI-compatibele GovChat-bridge voor streaming en live tool-calling. Docker Compose verbindt de onderdelen en importeert de meegeleverde workflows.

:::note[Stuurgroepbesluit]
Op **13 oktober 2026** is besloten LibreChat de standaard GovChat-NL-stack te maken. Het quorum was 5 van de 8 leden; de motie is aangenomen met 5 van de 5 uitgebrachte stemmen. De voormalige OpenWebUI-implementatie staat in [de legacy-repository](https://github.com/GovChat-NL/GovChat-NL-legacy).
:::
