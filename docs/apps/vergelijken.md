---
sidebar_position: 7
title: "Vergelijken"
description: "De app Vergelijken zet twee versies van een verordening, beleidsnota of contract naast elkaar en maakt een was-wordt-tabel, met per wijziging de plek, de oude tekst en de nieuwe tekst."
---

# Vergelijken

*Status: Beschikbaar in de ontwikkelversie, optioneel. De beheerder zet de app aan.*

Met Vergelijken zet een medewerker twee versies van een document naast elkaar, bijvoorbeeld een gewijzigde verordening, een beleidsnota of een contract. De app maakt een was-wordt-tabel: per wijziging de plek, de oude tekst en de nieuwe tekst. Die tabel gaat zo mee in een raadsvoorstel of een oplegnotitie.

![De was-wordt-tabel in de app Vergelijken](/img/functies/vergelijken-tabel.png)

## Zo werkt het

1. **Zet de twee versies naast elkaar.** De oude versie links, de nieuwe rechts. Plak de tekst of upload een document (PDF, Word, ODT, RTF of een tekstbestand).
2. **Klik op Vergelijken.** De tabel staat er binnen een paar seconden.
3. **Lees de tabel.** Elke rij is één wijziging, met de plek ervoor, zoals *Artikel 2, lid 2*. Wat vervalt is doorgestreept, wat nieuw is onderstreept. Bovenaan staat hoeveel onderdelen gewijzigd, nieuw, vervallen of verplaatst zijn.
4. **Schrijf een toelichting.** In de laatste kolom typ je per wijziging een toelichting, of je laat AI een voorstel doen.
5. **Neem de tabel mee.** Kopieer hem naar Word of Outlook, download een Word-bestand, of ga verder in de chat.

Wijzigingen in alleen hoofdletters, leestekens of nummering verberg je met één vinkje. Een gewijzigd getal, bedrag of een gewijzigde datum krijgt een eigen label, zodat het niet tussen redactionele wijzigingen verdwijnt. In de weergave *Naast elkaar* lees je beide versies volledig, met de wijzigingen gemarkeerd.

## Vergelijken zonder AI, toelichten met AI

De vergelijking zelf gebeurt op de server met vaste regels, zonder taalmodel. Twee keer dezelfde documenten geeft dus twee keer dezelfde tabel, en er wordt niets verzonnen of overgeslagen.

Wie dat wil, laat AI per wijziging een korte toelichting voorstellen en een samenvatting maken. Alleen dan gaan de gevonden wijzigingen naar het taalmodel, niet de ongewijzigde rest van de documenten. Een toelichting van AI heeft een label tot de medewerker hem aanpast. De oude en de nieuwe tekst in de tabel komen nooit uit het model.

![Toelichting door AI bij de was-wordt-tabel](/img/functies/vergelijken-toelichting.png)

## Waar je op let

- De app vergelijkt tekst, geen opmaak. Tabellen, voetnoten en afbeeldingen worden niet apart herkend. Bij een gescande PDF zonder tekst is er niets te vergelijken.
- Lees de tabel na tegen de brondocumenten voordat je hem in een voorstel of besluit gebruikt.
- Een toelichting van AI is een voorstel. Het model kan zich vergissen in de betekenis van een wijziging, zeker bij juridische tekst.

## Privacy

- Zonder toelichting door AI verlaat de tekst de eigen server niet.
- Een geüpload bestand wordt niet bewaard. De vergelijking zelf blijft standaard 30 dagen staan onder *Mijn vergelijkingen*, of korter als de gebruiker haar verwijdert. Alleen de gebruiker zelf ziet haar.

## Voor beheerders

De app staat standaard uit. De beheerder zet haar aan in het beheerpaneel of met `VERGELIJKEN_ENABLED`. Daar staan ook de koppen van de twee kolommen (bijvoorbeeld *Huidige tekst* en *Voorgestelde tekst*), de schakelaar voor de toelichting door AI, het model, de limieten en de bewaartermijn. Er is geen extra container nodig. De volledige uitleg staat in de repository: [Vergelijken](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/vergelijken.md).
