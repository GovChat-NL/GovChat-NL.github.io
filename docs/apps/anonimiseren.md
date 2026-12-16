---
sidebar_position: 5
title: "Anonimiseren"
description: "De app Anonimiseren stelt voor welke gegevens in een PDF gelakt moeten worden, bijvoorbeeld voor een Woo-verzoek, en maakt een gelakte PDF met inventarislijst."
---

# Anonimiseren

:::info[In review]
Deze app is gebouwd en staat als pull request klaar. Ze zit nog niet in de hoofdrepository, en de werking kan nog veranderen.
:::

Met Anonimiseren lakt een medewerker een document, bijvoorbeeld voor openbaarmaking onder de Wet open overheid (Woo). De app stelt voor welke gegevens gelakt moeten worden. De gebruiker beslist per passage en downloadt daarna een gelakte PDF en een inventarislijst.

![Voorstellen beoordelen in de app Anonimiseren](/img/functies/anonimiseren-beoordelen.png)

## Drie uitgangspunten

- **De mens beslist.** De app stelt voor, de gebruiker beslist per passage. Zolang er voorstellen openstaan, maakt de app geen gelakte PDF.
- **Gelakt is echt weg.** De tekst onder een balk staat niet meer in het bestand. Er wordt geen zwart vlak over bestaande tekst gelegd.
- **De gegevens blijven binnen de eigen omgeving.** De herkenning draait in een eigen container zonder verbinding naar buiten. Standaard gaat er geen tekst naar een taalmodel. De beheerder kan een taalmodel laten meelezen als extra controle; dan gaat de tekst van het document per pagina naar het model dat de organisatie heeft ingesteld.

## Zo werkt het

1. **Upload een of meer PDF-bestanden.**
2. **Wacht op de voorstellen.** De app zoekt namen, adressen, telefoonnummers, e-mailadressen, BSN's, rekeningnummers, kentekens en geboortedatums.
3. **Beoordeel elk voorstel.** Kies per voorstel *Lakken* of *Niet lakken*, en zo nodig een andere weigergrond. Een beslissing kan in één keer gelden voor dezelfde naam op alle plaatsen.
4. **Lak zelf wat de app niet zag.** Sleep een vlak over een handtekening of foto, of typ een naam en laat die overal lakken.
5. **Download de gelakte PDF** en lees hem na voordat hij openbaar wordt.
6. **Download de inventarislijst**, met per document de gebruikte weigergronden.

<img src="/img/functies/anonimiseren-gelakt.png" alt="Een gelakte pagina met de weigergrond in elke balk" width="460" />

Standaard staat in elke balk de weigergrond, meestal uit artikel 5.1 of 5.2 van de Woo. De beheerder kan dat uitzetten. De app kiest een grond als voorstel. Of de grond terecht is, blijft een juridische afweging van de behandelaar.

## Wat de app niet ziet

De herkenning is een hulpmiddel en is nooit volledig.

- **Gescande pagina's** hebben geen tekst. De app meldt dat en doet daar geen voorstellen; die pagina's lak je met de hand. Tekstherkenning op scans is nog niet ingebouwd.
- **Namen in een handtekening, stempel of foto**, ongebruikelijke namen, en een functie of omschrijving waaraan iemand te herkennen is.
- **Alleen PDF.** Een Word-document of e-mail sla je eerst op als PDF.

Namen die openbaar blijven, zoals die van bestuurders, zet de beheerder op een lijst. Een voorstel met zo'n naam staat dan klaar als *Niet lakken*.

## Privacy

- De herkenning gebruikt standaard regels en Nederlandse namenlijsten, en geen taalmodel.
- Het ongelakte document staat alleen in de eigen omgeving en wordt standaard na 14 dagen verwijderd, of eerder als de gebruiker dat doet.
- Alleen de gebruiker zelf ziet zijn documenten. In de logboeken staat geen inhoud.
- Na het lakken controleert de app of er geen tekst meer onder een balk staat. Slaagt die controle niet, dan krijgt de gebruiker geen bestand.

## Voor beheerders

De app staat standaard uit en heeft een eigen container nodig. De volledige uitleg komt in de repository, in `docs/anonimiseren.md`, zodra de [pull request](https://github.com/GovChat-NL/GovChat-NL/pull/206) is opgenomen.
