---
sidebar_position: 3
title: "Transcriptie"
description: "De app Transcriptie neemt een vergadering op, schrijft die uit en maakt er notulen, een actielijst of een samenvatting van."
---

# Transcriptie

*Status: Ontwikkelversie.*

De app Transcriptie zet een vergadering, interview of dictaat om in tekst. Daarna maakt ze er notulen, een actielijst, een besluitenlijst of een samenvatting van.

![Notulen van een lange vergadering in de app Transcriptie](/img/functies/transcriptie-notulen.png)

## Opnemen of uploaden

- **Live opnemen** met de microfoon van een laptop of telefoon. De tekst verschijnt tijdens het praten.
- **Een online vergadering opnemen.** De app neemt het geluid van een tabblad of het scherm op, samen met de eigen microfoon. Dat werkt voor vergaderingen in Teams, Zoom of Webex in de browser.
- **Een opname uploaden**, zoals mp3, m4a, wav of mp4. Standaard tot 1 GB en 8 uur.

![Een live opname met de knoppen Besluit, Actiepunt en Belangrijk](/img/functies/transcriptie-live.png)

**Voorlopige tekst in de browser (optioneel, ontwikkelversie).** De beheerder kan aanzetten dat de browser zelf al voorlopige tekst toont, totdat de server het stuk heeft uitgeschreven. Dat gebeurt alleen met spraakherkenning op het apparaat zelf, in Chrome of Edge vanaf versie 139. Er gaat geen geluid naar de cloud van een browsermaker. De voorlopige tekst wordt niet bewaard. Standaard staat dit uit.

Tijdens de opname markeert de gebruiker met één klik een besluit, een actiepunt of een belangrijk moment. De uitwerkingen gebruiken die markeringen.

## Van transcript naar verslag

| Functie | Wat het doet |
| --- | --- |
| Uitwerkingen | Notulen, actielijst, besluitenlijst, samenvatting en kernpunten. De beheerder en de gebruiker kunnen eigen sjablonen maken. |
| Stukken bij de vergadering | Voeg de presentatie, de agenda of een eerder verslag toe. Namen en vaktermen worden dan beter herkend, en de notulen volgen de opbouw van de agenda. |
| Vraag het | Stel een vraag over één vergadering. |
| Sprekers | De app schat wie wanneer spreekt; de gebruiker geeft de sprekers een naam. Er is geen stemherkenning. |
| Vertalen | Zet het transcript of een uitwerking om naar een andere taal. |
| Opname voortzetten | Ga na een pauze verder in dezelfde transcriptie. |
| Zoeken | Zoek in alle eigen transcripties, uitwerkingen en markeringen. |
| Exporteren | Naar Word, Markdown, tekst of ondertitels, of open het resultaat in de chat. |
| Delen | Deel een transcriptie alleen-lezen met collega's. Standaard is alles privé. |

## Privacy

- **Audio wordt niet blijvend bewaard.** Een fragment wordt verwijderd zodra het is uitgeschreven, en een mislukt fragment uiterlijk na 24 uur. Alleen de tekst blijft staan.
- **Waar de opname heen gaat.** De opname gaat voor het uitschrijven naar het spraakmodel dat de organisatie heeft ingesteld. Draait dat model bij een externe aanbieder, dan verlaat het geluid de eigen omgeving.
- Transcripties worden standaard na 30 dagen verwijderd. De beheerder stelt de termijn in.
- Een transcriptie is alleen zichtbaar voor de gebruiker zelf, tenzij die haar deelt.
- Elke uitwerking krijgt de vermelding dat ze met AI is gemaakt en dat de inhoud gecontroleerd moet worden.

:::tip[Vraag vooraf toestemming]
Vertel de deelnemers dat de vergadering wordt opgenomen en uitgeschreven, en volg het beleid van de eigen organisatie.
:::

## Voor beheerders

De app gebruikt een spraakmodel en een taalmodel via LiteLLM. De beheerder stelt de modellen, de bewaartermijn, de maximale uploadgrootte en opnameduur en de sjablonen in. Per gebruiker geldt een vaste daglimiet van 12 uur audio en 300 uitwerkingen. De volledige uitleg staat in de repository: [transcriptie](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/transcriptie.md) en [capaciteit](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/transcriptie-capaciteit.md).
