---
sidebar_position: 6
title: "Alt-teksten"
description: "De app Alt-teksten stelt per afbeelding een alt-tekst voor, bij losse afbeeldingen, een Word-document of een PDF. De medewerker beoordeelt elk voorstel en zet de teksten terug in het document."
---

# Alt-teksten

*Status: Beschikbaar, optioneel. De beheerder zet de app aan.*

Met Alt-teksten schrijft een medewerker tekstalternatieven bij afbeeldingen, zodat iemand die een schermlezer gebruikt weet wat er te zien is. Een taalmodel dat afbeeldingen kan bekijken doet per afbeelding een voorstel. De medewerker leest elk voorstel na, past het zo nodig aan en keurt het goed.

![Voorstellen beoordelen in de app Alt-teksten](/img/functies/alt-teksten-beoordelen.png)

## Zo werkt het

1. **Kies de plek.** Een webpagina, een nieuwsbericht, een rapport of document, of social media. Vul eventueel in waar het stuk over gaat; dan past het voorstel beter.
2. **Upload je bestand.** Losse afbeeldingen (PNG, JPG, GIF, WebP), een Word-document (.docx) of een PDF.
3. **Beoordeel de voorstellen.** Je hoeft niet te wachten tot alles klaar is: een voorstel dat klaar is, kun je meteen beoordelen terwijl de AI de rest nog schrijft. Pas de tekst aan, zet *Decoratief* aan bij versiering, of vraag een nieuw voorstel. Met Ctrl+Enter keur je goed en ga je naar het volgende voorstel.
4. **Neem de teksten mee.** Kopieer ze, download ze als lijst, of download het Word-document of de getagde PDF met de teksten erin.

Bij een grafiek, schema of kaart stelt de app ook een langere beschrijving voor, voor een bijschrift of de tekst eromheen. De app waarschuwt bij een tekst die te lang is, begint met "Afbeelding van" of alleen een bestandsnaam is.

<img src="/img/functies/alt-teksten-ai-schrijft.png" alt="De AI schrijft nog voorstellen; de eerste zijn al te beoordelen" width="640" />

## Word en PDF

- **Word.** De app zet alleen de alt-tekst en de markering *decoratief* terug. De rest van het document blijft precies hetzelfde. Een afbeelding die al een goede alt-tekst heeft, staat meteen op goedgekeurd.
- **Getagde PDF.** De app zet de goedgekeurde teksten in de figuren van de PDF.
- **PDF zonder tags.** De app kan de teksten er niet in zetten. Je krijgt de voorstellen als lijst, met het advies de teksten in het brondocument te zetten en de PDF opnieuw te maken met tags aan.

## Privacy

- Van elke afbeelding gaat een verkleinde kopie via LiteLLM naar het model dat de organisatie heeft ingesteld, met de gekozen plek en de tekst rond de afbeelding.
- Draait dat model buiten de eigen omgeving, dan toont de app bovenaan een waarschuwing: upload geen afbeeldingen met herkenbare personen, persoonsgegevens of vertrouwelijke inhoud.
- Uploads worden standaard na 7 dagen verwijderd, of eerder als de gebruiker dat doet. Alleen de gebruiker zelf ziet ze.

## Voor beheerders

De app staat standaard uit. De beheerder zet haar aan in het beheerpaneel of met `ALT_TEKSTEN_ENABLED`, kiest een model dat afbeeldingen kan bekijken en kan een eigen schrijfwijzer invullen. Er is geen extra container nodig. De volledige uitleg staat in de repository: [Alt-teksten](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/alt-teksten.md).
