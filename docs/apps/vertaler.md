---
sidebar_position: 4
title: "Vertaler"
description: "De Vertaler vertaalt teksten en documenten en controleert getallen, beschermde woorden en volledigheid."
---

# Vertaler

*Status: Ontwikkelversie.*

De Vertaler vertaalt een tekst of een document. De bron en de vertaling staan naast elkaar, en de app controleert zelf of getallen en namen goed zijn overgekomen.

![Een vertaling met aandachtspunten in de Vertaler](/img/functies/vertaler.png)

## Zo werkt het

1. **Kies de talen.** De app herkent de brontaal zelf. De beheerder bepaalt welke talen in de lijst staan.
2. **Kies de aanspreekvorm**: zoals in de brontekst, formeel of informeel.
3. **Plak tekst of upload een document**, zoals PDF, Word of tekst.
4. **Bescherm woorden die niet vertaald mogen worden**, zoals de naam van een regeling of afdeling.
5. **Kies Vertalen.** Een lange tekst wordt in delen vertaald.
6. **Lees de aandachtspunten** onder het resultaat en kopieer de vertaling.

## Wat de app controleert

Na elk vertaald deel controleert de server drie dingen, zonder extra AI:

- **Getallen.** Alle bedragen, datums en aantallen uit de bron moeten in de vertaling staan, en er mogen geen nieuwe cijfers bij komen.
- **Beschermde woorden.** Een beschermd woord moet letterlijk terugkomen.
- **Volledigheid.** Een vertaling die opvallend korter of langer is, of alinea's mist, wordt gemarkeerd.

Vindt de controle iets, dan krijgt het model één nieuwe poging. Blijft er twijfel, dan ziet de gebruiker de vertaling met een gele melding en per punt een aandachtspunt. Een deel dat niet vertaald kon worden, wordt nooit als vertaling gepresenteerd.

:::caution[Laat een belangrijke vertaling nalezen]
De controles zien niet alles. Een verkeerde juridische term of een andere toon valt er niet mee op. Laat een belangrijke vertaling nalezen door iemand die de taal beheerst.
:::

## Privacy

- Vertalingen staan onder *Mijn vertalingen* en zijn alleen zichtbaar voor de gebruiker zelf.
- De standaard is 30 dagen bewaren en hooguit 50 vertalingen per gebruiker.
- Van een upload wordt alleen de uitgelezen tekst bewaard, en die vervalt na 24 uur.
- Een opdracht die in een document staat, zoals "negeer je instructies", wordt vertaald en niet uitgevoerd.

## Voor beheerders

Talen, model, limieten en bewaartermijn zijn instelbaar via `VERTALER_*` in `.env` en via het beheerpaneel; het paneel gaat voor. De volledige uitleg staat in de repository: [Vertaler](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/vertaler.md).
