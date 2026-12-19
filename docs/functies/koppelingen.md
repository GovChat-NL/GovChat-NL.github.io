---
sidebar_position: 3
title: "Koppelingen"
description: "Bronnen die de assistent kan raadplegen: de kennisbank, OpenBesluitvorming, TOPdesk, CBS StatLine, PDOK, wet- en regelgeving, lokale regelgeving, officiële bekendmakingen, het Omgevingsloket, Rechtspraak, KVK, ruimtelijke plannen, KNMI, erfgoed, TED, het Register van Overheidsorganisaties, het Algoritmeregister en de RDW."
---

# Koppelingen

Een taalmodel weet veel, maar niet wat er in de stukken van de eigen organisatie staat of wat het CBS vorige maand publiceerde. Met een koppeling zoekt de assistent het op in de bron en noemt hij die bron in het antwoord.

Elke koppeling is een hulpmiddel van de assistent. Bij elke koppeling staat of ze standaard aan of uit staat. De statussen (Beschikbaar, Ontwikkelversie, In review) staan uitgelegd in het [overzicht](./overzicht#wat-betekenen-de-statussen).

## Bronnen van de eigen organisatie

### Kennisbank

*Status: Beschikbaar, optioneel. Staat standaard uit.*

De beheerder publiceert documenten in een centrale bibliotheek. De assistent zoekt daarin, leest de relevante passages en verwijst naar het document. Alle aangemelde gebruikers kunnen de kennisbank raadplegen; er zijn geen rechten per document. Publiceer dus alleen wat iedereen in de organisatie mag lezen.

![Bronnen uit de kennisbank als kaartjes onder het antwoord](/img/functies/kennisbank-bronnen-in-antwoord.png)

De kaartjes en het leespaneel staan beschreven bij [klikbare bronnen](./in-de-chat#klikbare-bronnen-uit-de-kennisbank). Technische uitleg: [documentbibliotheek](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/document-library.md).

### TOPdesk

*Status: Beschikbaar, optioneel.*

De assistent doorzoekt kennisitems uit TOPdesk. De toegang wordt bij elke vraag gecontroleerd. Zonder die controle geeft de assistent geen kennisitems terug.

Technische uitleg: [TOPdesk-kennisitems](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/topdesk-knowledge-items.md).

## Bronnen van de overheid

### OpenBesluitvorming

*Status: Beschikbaar.*

De assistent doorzoekt raads- en Statenstukken: vergaderstukken, moties en amendementen. Een aparte dienst verwerkt de volledige documenten en bijlagen. Vragen naar aantallen, zoals het aantal moties per jaar, beantwoordt de assistent uit een aparte telling en niet uit een zoekresultaat.

Technische uitleg: [OpenBesluitvorming](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/openbesluitvorming-ingestion.md).

### Wet- en regelgeving

*Status: Beschikbaar. Staat standaard uit.*

De assistent zoekt de geldende tekst van Nederlandse wetten en regelingen op in het Basiswettenbestand, dezelfde bron als wetten.overheid.nl. Een medewerker vraagt bijvoorbeeld *Wat zegt artikel 5.1 van de Woo?* of *Welke artikelen van de Omgevingswet gaan over participatie?*. Het antwoord bevat de letterlijke tekst, een link naar het artikel op wetten.overheid.nl en de datum vanaf wanneer die tekst geldt. Op verzoek zoekt de assistent ook de tekst op een eerdere datum op.

Het is geen juridisch advies, en rechtspraak zit er niet in. Verordeningen en beleidsregels van gemeenten, provincies en waterschappen zoekt de assistent op met [lokale regelgeving](#lokale-regelgeving). Naar buiten gaan alleen de naam van de regeling, het artikelnummer of zoekwoord en de datum, niet het gesprek. Technische uitleg: [wetten opzoeken](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/wetten-opzoeken.md).

Met de **wettenindex** vindt de assistent ook artikelen als de gebruiker niet weet in welke wet iets staat, bijvoorbeeld *Binnen welke termijn moet iemand bezwaar maken?*. Een aparte dienst zet elke nacht de geldende tekst van alle wetten, rijkswetten en AMvB's per artikel in een zoekindex. De index wijst alleen aan welke artikelen passen; de tekst die de assistent aanhaalt, haalt hij daarna altijd live uit de officiële bron. De wettenindex staat standaard uit. Technische uitleg: [wettenindex](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/wettenindex.md).

### Lokale regelgeving

*Status: Ontwikkelversie. Staat standaard uit; de beheerder zet haar aan.*

De assistent zoekt de geldende tekst op van verordeningen, beleidsregels en mandaatbesluiten van gemeenten, provincies en waterschappen. De bron is de Centrale Voorziening Decentrale Regelgeving van de overheid, dezelfde bron als lokaleregelgeving.overheid.nl. Een medewerker vraagt bijvoorbeeld *Wat zegt onze subsidieverordening over voorschotten?* of *Wat staat er in de afvalstoffenverordening van Maastricht over grofvuil?*. Het antwoord bevat de letterlijke tekst van het artikel, de naam van de regeling en de organisatie, een link naar lokaleregelgeving.overheid.nl en de datum vanaf wanneer die tekst geldt.

De beheerder stelt de eigen organisatie in. Zegt een medewerker *onze* of *bij ons*, dan zoekt de assistent daar; een andere gemeente, provincie of een waterschap noemen kan ook. Het is geen juridisch advies. Naar buiten gaan alleen woorden uit de titel, het zoekwoord, de naam van de organisatie en het artikelnummer, niet het gesprek. Technische uitleg: [lokale regelgeving opzoeken](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/lokale-regelgeving.md).

### CBS StatLine

*Status: Ontwikkelversie. Staat standaard uit.*

De assistent zoekt officiële cijfers op in StatLine, de open databank van het Centraal Bureau voor de Statistiek. Een medewerker vraagt bijvoorbeeld hoeveel inwoners een gemeente heeft of hoe de woningprijzen in de provincie zich ontwikkelen. De assistent zoekt de passende tabel, haalt alleen de gevraagde cijfers op en noemt de tabel als bron.

StatLine heeft ruim 6.000 tabellen. De assistent werkt daarom in stappen: tabel zoeken, opbouw bekijken, codes zoeken en dan een kleine selectie cijfers ophalen. De cijfers kunnen daarna door naar een [grafiek](./in-de-chat#grafieken-en-kerncijfers) of een [Excel-werkmap](./in-de-chat#word-powerpoint-en-excel-laten-maken).

### PDOK

*Status: Ontwikkelversie. Staat standaard uit; de beheerder zet haar aan.*

De assistent zoekt adressen, postcodes, gemeenten, wijken, buurten, waterschappen en kadastrale percelen op in de Locatieserver van PDOK, een openbare dienst van het Kadaster. Zo beantwoordt hij een vraag als "in welke gemeente, wijk en buurt ligt dit adres?" met gegevens uit de basisregistraties in plaats van uit het geheugen van het taalmodel.

### Officiële bekendmakingen

*Status: Ontwikkelversie. Staat standaard uit; de beheerder zet haar aan.*

De assistent zoekt in de officiële bekendmakingen van de overheid: Gemeenteblad, Provinciaal blad, Waterschapsblad, Staatscourant, Staatsblad, Tractatenblad en de parlementaire stukken. Dat zijn gepubliceerde besluiten, vergunningen en regelingen. Voor de besluitvorming zelf, zoals vergaderstukken en moties, is er OpenBesluitvorming.

### Omgevingsloket (DSO)

*Status: Ontwikkelversie. Staat standaard uit.*

De assistent zoekt omgevingsdocumenten op in het Omgevingsloket: omgevingsvisies, omgevingsverordeningen en omgevingsplannen, op naam, bestuurslaag of adres. Het antwoord bevat de titel, de organisatie, de status en een link naar de officiële publicatie. De organisatie heeft hiervoor een gratis API-sleutel van het DSO nodig.

### Rechtspraak

*Status: Ontwikkelversie. Staat standaard uit.*

De assistent zoekt uitspraken in de open data van de Rechtspraak, standaard die van de Afdeling bestuursrechtspraak van de Raad van State. Een medewerker vraagt bijvoorbeeld naar recente uitspraken over de Woo of over een dwangsom. Elk antwoord noemt de ECLI en linkt naar de uitspraak op uitspraken.rechtspraak.nl. Van één uitspraak haalt de assistent de inhoudsindicatie en de beslissing op. Het is geen juridisch advies. Er is geen sleutel nodig. Technische uitleg: [rechtspraak](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/rechtspraak.md).

### KVK Handelsregister

*Status: Ontwikkelversie. Staat standaard uit.*

Op KVK-nummer haalt de assistent de rechtsvorm, de activiteiten (SBI) en de status van een rechtspersoon op uit de gratis open dataset van de KVK. Namen van eigenaars en eenmanszaken staan daar niet in. Zoeken op bedrijfsnaam en het volledige profiel kunnen alleen met een eigen, betaalde KVK-sleutel van de organisatie. Bij een eenmanszaak toont de assistent dan alleen de plaats, omdat het adres vaak een woonadres is. Technische uitleg, met de afweging over privacy en doelbinding: [KVK Handelsregister](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/kvk-handelsregister.md).

### Ruimtelijke plannen

*Status: Ontwikkelversie. Staat standaard uit.*

De assistent zoekt op een adres welk bestemmingsplan geldt en welke bestemming, functieaanduidingen en maatvoeringen daar liggen, via de Ruimtelijke Plannen API van het DSO. Het antwoord linkt naar de planregels op ruimtelijkeplannen.nl. De organisatie heeft hiervoor een gratis API-sleutel nodig. Technische uitleg: [ruimtelijke plannen](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/ruimtelijke-plannen.md).

### KNMI

*Status: Ontwikkelversie. Staat standaard uit.*

De assistent haalt gemeten dagwaarden van KNMI-weerstations op: neerslag, temperatuur, zonneschijn en wind, per dag, maand of jaar, en een klimaatgemiddelde. De cijfers kunnen door naar een [grafiek](./in-de-chat#grafieken-en-kerncijfers) of een [Excel-werkmap](./in-de-chat#word-powerpoint-en-excel-laten-maken). De organisatie heeft hiervoor een gratis sleutel van het KNMI Data Platform nodig. Technische uitleg: [KNMI](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/knmi.md).

### Erfgoed

*Status: Ontwikkelversie. Staat standaard uit.*

De assistent zoekt of een adres een rijksmonument is of in een beschermd stads- of dorpsgezicht of werelderfgoed ligt, met de open data van de Rijksdienst voor het Cultureel Erfgoed via PDOK. Het antwoord linkt naar het monumentenregister. Er is geen sleutel nodig. Welke andere leefomgevingsbronnen (zoals Waterinfo en de Klimaatmonitor) zijn afgewogen, staat in [externe koppelingen](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/externe-koppelingen.md).

### Europese aanbestedingen (TED)

*Status: Ontwikkelversie. Staat standaard uit.*

De assistent zoekt aankondigingen en gunningen van aanbestedingen boven de Europese drempels in Tenders Electronic Daily van de EU, op zoekwoorden, land, CPV-code, soort, periode en koper. Er is geen sleutel nodig. Technische uitleg: [TED-aanbestedingen](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/ted-aanbestedingen.md).

### Register van Overheidsorganisaties

*Status: Ontwikkelversie. Staat standaard uit; de beheerder zet haar aan.*

De assistent zoekt overheidsorganisaties op in het Register van Overheidsorganisaties van de Rijksoverheid: gemeenten, provincies, waterschappen, ministeries, zelfstandige bestuursorganen, veiligheidsregio's en andere organisaties. Een medewerker vraagt bijvoorbeeld *Wat is het postadres van de RDW?* of *Welke waterschappen liggen in Limburg?*. Het antwoord bevat de naam, de soort organisatie, de bezoek- en postadressen en een link naar het register. Gegevens van medewerkers geeft de tool niet door. Technische uitleg: [overheidsorganisaties](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/overheidsorganisaties.md).

### Algoritmeregister

*Status: Ontwikkelversie. Staat standaard uit; de beheerder zet haar aan.*

De assistent zoekt in het Algoritmeregister van de Nederlandse overheid welke algoritmes en AI-systemen overheden hebben geregistreerd. Een medewerker vraagt bijvoorbeeld *Welke provincies gebruiken een algoritme voor subsidiebeoordeling?* of zoekt een voorbeeld voor een eigen registratie. Het antwoord noemt per registratie de organisatie, een korte omschrijving en een link naar het register. Het register is niet volledig, dus de assistent concludeert nooit dat een organisatie iets niet gebruikt omdat het register niets vindt. Technische uitleg: [algoritmeregister](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/algoritmeregister.md).

### Voertuiggegevens (RDW)

*Status: Ontwikkelversie. Staat standaard uit; de beheerder zet haar aan.*

De assistent zoekt de openbare gegevens bij een kenteken op in RDW Open Data: merk, handelsbenaming, kleur, brandstof, emissieklasse, de vervaldatum van de APK en of het voertuig WAM-verzekerd is. Dat helpt bijvoorbeeld bij milieuzones, handhaving of het wagenpark. Er gaat alleen het kenteken naar de RDW, en gegevens over de eigenaar staan niet in de open data. Technische uitleg: [voertuiggegevens via de RDW](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/rdw-voertuiggegevens.md).

## Eigen bronnen aansluiten

Een nieuwe bron komt erbij als hulpmiddel van de assistent. Dat kan op twee manieren:

- **Als n8n-workflow.** De assistent is een n8n-agent; een nieuw hulpmiddel is een workflow die de agent mag aanroepen. Zie [bijdragen aan agents en workflows](https://github.com/GovChat-NL/GovChat-NL/blob/dev/agents/CONTRIBUTING.md).
- **Via het MCP-register.** Externe kennisbronnen die het Model Context Protocol spreken, legt de beheerder vast in een lokaal register. Dat register is standaard leeg.

## Waar let je op als beheerder?

- **Uitgaand verkeer.** Een koppeling met een bron buiten de organisatie vraagt een verbinding naar die bron. Koppelingen die dat nodig hebben, staan standaard uit of zijn uit te zetten.
- **Wat gaat er naar de bron?** Alleen de zoekvraag die de assistent opstelt. Bedenk dat daar woorden uit het gesprek in kunnen staan.
- **Externe inhoud is gegevens.** Wat een bron teruggeeft, behandelt de assistent als gegevens en niet als opdracht.
