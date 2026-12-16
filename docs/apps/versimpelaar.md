---
sidebar_position: 2
title: "Versimpelaar"
description: "De Versimpelaar herschrijft een tekst naar taalniveau B1 of B2 en laat zien wat er is veranderd."
---

# Versimpelaar

*Status: Beschikbaar. De app wordt onder andere gebruikt door Provincie Limburg en Gemeente Meierijstad.*

De Versimpelaar herschrijft een tekst naar taalniveau B1 of B2, met behoud van de betekenis. De oorspronkelijke en de nieuwe tekst staan naast elkaar, zodat de gebruiker zelf kan beoordelen of er niets is weggevallen.

![De Versimpelaar met de oorspronkelijke tekst en het resultaat naast elkaar](/img/functies/versimpelaar.png)

## Zo werkt het

1. **Kies B1 of B2.** B1 richt zich op korte zinnen en alledaagse woorden. B2 laat meer ruimte voor nuance. Het niveau is een schrijfdoel en geen officieel taalcertificaat.
2. **Plak tekst of upload een document.** PDF, Word, tekst en RTF worden ondersteund. De uitgelezen tekst is nog aan te passen.
3. **Geef aan welke woorden moeten blijven staan.** Bijvoorbeeld de naam van een regeling of een juridische term. De beheerder kan een standaardlijst instellen.
4. **Kies Vereenvoudigen.** Een lange tekst wordt in delen herschreven en gecontroleerd. Het resultaat komt als het hele document klaar is.
5. **Vergelijk en beoordeel.** Onder het resultaat staan de wijzigingen en de aandachtspunten. Controleer zelf feiten, bedragen, datums, voorwaarden en wetsverwijzingen.

## Wat de app controleert

De app controleert automatisch of de woorden die moesten blijven staan er nog letterlijk in staan. Een deel dat niet betrouwbaar herschreven kon worden, blijft ongewijzigd en krijgt het label **Niet vereenvoudigd**. Een ongewijzigde tekst wordt dus nooit als vereenvoudigd gepresenteerd.

:::caution[Lees het resultaat altijd na]
AI kan informatie weglaten, feiten toevoegen of een verkeerde juridische formulering kiezen. Laat belangrijke juridische communicatie door een deskundige beoordelen, en test teksten waar mogelijk met echte lezers.
:::

## Privacy

- De app is geen chatgesprek. Teksten en resultaten staan alleen onder *Mijn teksten* van de gebruiker zelf.
- De tekst gaat naar het taalmodel dat de organisatie zelf heeft ingesteld.

## Voor beheerders

De Versimpelaar staat aan met `VERSIMPELAAR_ENABLED`. Het model, de standaardlijst met woorden en de maximale tekstlengte zijn instelbaar. De volledige uitleg staat in de repository: [gebruik en privacy](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/versimpelaar.md) en [de API](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/versimpelaar-api.md).

## De Versimpelaar in andere chats en agents

Naast het eigen scherm krijgt de Versimpelaar een MCP-server. MCP is een open standaard waarmee een taalmodel een dienst kan aanroepen. Agents in LibreChat en andere chatprogramma's die MCP ondersteunen, kunnen de Versimpelaar dan zelf gebruiken. Er zijn zes tools:

| Tool | Wat het doet |
| --- | --- |
| Vereenvoudigen | Een tekst of een geüpload document herschrijven naar B1 of B2 |
| Status | Opvragen hoe ver een lange opdracht is |
| Herschrijven | Een eerder resultaat aanpassen met een eigen instructie, bijvoorbeeld "korter" of "spreek de lezer met u aan" |
| Analyseren | Aangeven welke zinnen en woorden moeilijk zijn, zonder taalmodel |
| Woordsuggesties | Eenvoudiger woorden voorstellen voor moeilijke woorden, zonder taalmodel |
| Documenten | De eigen teksten van de gebruiker opvragen |

Het werk komt onder *Mijn teksten* van de gebruiker zelf, net als in het eigen scherm. Een agent kan niet bij het werk van een andere gebruiker. De beheerder zet de server aan met een eigen token in `VERSIMPELAAR_MCP_TOKEN` en drie regels in `librechat.yaml`. Zonder token staat de server uit.

Status: **Ontwikkelversie**, optioneel.
