---
sidebar_position: 5
title: "Anonimiseren"
description: "De app Anonimiseren stelt voor welke gegevens in een PDF, Word-document, e-mail of scan gelakt moeten worden, bijvoorbeeld voor een Woo-verzoek, en maakt een gelakte PDF met inventarislijst."
---

# Anonimiseren

*Status: Beschikbaar, optioneel. De beheerder zet de app aan.*

Met Anonimiseren lakt een medewerker een document, bijvoorbeeld voor openbaarmaking onder de Wet open overheid (Woo). De app stelt voor welke gegevens gelakt moeten worden. De gebruiker beslist per passage en downloadt daarna een gelakte PDF en een inventarislijst.

![Voorstellen beoordelen in de app Anonimiseren](/img/functies/anonimiseren-beoordelen.png)

## Drie uitgangspunten

- **De mens beslist.** De app stelt voor, de gebruiker beslist per passage. Zolang er voorstellen openstaan, maakt de app geen gelakte PDF.
- **Gelakt is echt weg.** De tekst onder een balk staat niet meer in het bestand. Er wordt geen zwart vlak over bestaande tekst gelegd.
- **De gegevens blijven binnen de eigen omgeving.** De herkenning draait in een eigen container zonder verbinding naar buiten. Standaard gaat er geen tekst naar een taalmodel. De beheerder kan een taalmodel laten meelezen als extra controle; dan gaat de tekst van het document per pagina naar het model dat de organisatie heeft ingesteld.

## Zo werkt het

1. **Upload een of meer bestanden.** Dat kan een PDF zijn, een Word-document (docx, doc, odt, rtf), een e-mail (eml, of msg uit Outlook, met de bijlagen erachter) of een afbeelding, zoals een scan of een foto van een brief. De app maakt er eerst een PDF van.
2. **Wacht op de voorstellen.** De app zoekt namen, adressen, telefoonnummers, e-mailadressen, BSN's, rekeningnummers, kentekens, geboortedatums en persoonlijke nummers zoals een paspoort- of personeelsnummer. Scans en tekst in afbeeldingen leest de app met tekstherkenning.
3. **Beoordeel elk voorstel.** Kies per voorstel *Lakken* of *Niet lakken*, en zo nodig een andere weigergrond. Een beslissing kan in één keer gelden voor dezelfde naam op alle plaatsen.
4. **Lak zelf wat de app niet zag.** Sleep een vlak over een handtekening of foto, typ een naam en laat die overal lakken, of lak een hele pagina in één keer. Met een eigen patroon vind je gegevens met een vaste vorm, zoals zaaknummers: `Z-####-######` vindt elk nummer van die vorm. Wat een patroon vindt, komt als voorstel in de lijst en wordt niet vanzelf gelakt.
5. **Download de gelakte PDF.** De app controleert het bestand eerst zelf (zie hieronder). Lees het daarna na voordat het openbaar wordt.
6. **Download de inventarislijst**, met per document de gebruikte weigergronden.

<img src="/img/functies/anonimiseren-gelakt.png" alt="Een gelakte pagina met de weigergrond in elke balk" width="460" />

Standaard staat in elke balk de weigergrond, meestal uit artikel 5.1 of 5.2 van de Woo. De beheerder kan dat uitzetten. De app kiest een grond als voorstel. Of de grond terecht is, blijft een juridische afweging van de behandelaar.

Rechts staat een legenda met de gebruikte weigergronden. Dezelfde legenda komt als laatste pagina in de gelakte PDF, zodat de lezer de codes in de balken kan thuisbrengen.

## De eindcontrole

Lakken gaat in de praktijk op een paar bekende manieren mis: een zwart vlak over tekst die er nog onder staat, een naam in de eigenschappen van het bestand, of een naam die op pagina 3 is gelakt en op pagina 12 niet. Daarom leest de app elk gelakt bestand terug zoals een buitenstaander het zou lezen. Vindt ze een gelakte naam die elders nog leesbaar is, dan komt die plek als nieuw voorstel in de lijst. Slaagt de controle niet, dan krijgt de gebruiker geen bestand. Met *Controlerapport* bewaar je de uitslag bij het dossier.

## Een tweede beoordelaar

Bij een Woo-besluit kijkt vaak een collega mee. Daarvoor is er het *controle-exemplaar*: een PDF van het hele document waarin niets is weggelakt, maar elke beslissing zichtbaar is, met bovenaan elke pagina een rode balk dat het niet openbaar mag worden. Het bevat alle persoonsgegevens en is dus even vertrouwelijk als het origineel.

## Wat de app niet ziet

De herkenning is een hulpmiddel en is nooit volledig.

- **Handschrift, stempels, vage kopieën en kleine letters** in scans leest de tekstherkenning vaak niet goed. Lees zulke pagina's zelf na.
- **Namen in een handtekening of foto**, ongebruikelijke namen, en een functie of omschrijving waaraan iemand te herkennen is.
- **Bijzondere persoonsgegevens, bedrijfsgegevens en persoonlijke beleidsopvattingen** herkent de app alleen als de beheerder het taalmodel laat meelezen.
- **Excel en PowerPoint** sla je eerst op als PDF.

Namen die openbaar blijven, zoals die van bestuurders, zet de beheerder op een lijst. Een voorstel met zo'n naam staat dan klaar als *Niet lakken*.

## Privacy

- De herkenning gebruikt standaard regels en Nederlandse namenlijsten, en geen taalmodel.
- Het ongelakte document staat alleen in de eigen omgeving en wordt standaard na 14 dagen verwijderd, of eerder als de gebruiker dat doet.
- Alleen de gebruiker zelf ziet zijn documenten. In de logboeken staat geen inhoud.

## Persoonsgegevens verbergen in de chat

Dezelfde herkenning werkt ook in de chat, met de schakelaar **Persoonsgegevens verbergen** boven het invoerveld. Vlak voor het versturen vervangt de browser namen, adressen, telefoonnummers en andere persoonsgegevens door placeholders zoals `[PERSOON_1]` en `[EMAIL_1]`. Het taalmodel krijgt alleen de placeholders; de medewerker ziet in het eigen bericht, het antwoord en bij kopiëren weer de echte waarden. Welke waarde bij welke placeholder hoort, blijft alleen in het geopende tabblad.

De beheerder kiest het beleid: uit (de standaard), de medewerker kiest zelf, of altijd aan. Welke soorten gegevens verborgen worden en welke namen leesbaar blijven, zoals die van bestuurders, is dezelfde instelling als voor de app. Herkenning is nooit volledig en bijlagen worden niet aangepast; de schakelaar is een vangnet, geen vrijbrief. Deze functie zit in de ontwikkelversie. De uitleg staat in de repository: [Persoonsgegevens verbergen in de chat](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/persoonsgegevens-verbergen.md).

## Voor beheerders

De app staat standaard uit en heeft een eigen container nodig, de detectieservice. De beheerder zet haar aan in het beheerpaneel of met `ANONIMISEREN_ENABLED`, en kan de app openzetten voor alleen bepaalde groepen, bijvoorbeeld de Woo-coördinatoren. Tekstherkenning, Word-documenten en de legendapagina zijn apart aan of uit te zetten. De volledige uitleg staat in de repository: [Anonimiseren](https://github.com/GovChat-NL/GovChat-NL/blob/main/docs/anonimiseren.md).
