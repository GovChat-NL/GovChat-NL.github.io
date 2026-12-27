---
sidebar_position: 3
title: "Koppelingen"
description: "Bronnen die de assistent kan raadplegen: de kennisbank, OpenBesluitvorming, TOPdesk, CBS StatLine, PDOK, wet- en regelgeving, lokale regelgeving, officiële bekendmakingen, het Omgevingsloket, Rechtspraak, KVK, ruimtelijke plannen, KNMI, erfgoed, TED, het Register van Overheidsorganisaties, het Algoritmeregister en de RDW."
---

# Koppelingen

Een taalmodel weet veel, maar niet wat er in de stukken van de eigen organisatie staat of wat het CBS vorige maand publiceerde. Met een koppeling zoekt de assistent het op in de bron en noemt hij die bron in het antwoord.

Elke koppeling is een hulpmiddel van de assistent. Bij elke koppeling staat of ze standaard aan of uit staat. De statussen (Beschikbaar, Ontwikkelversie, In review) staan uitgelegd in het [overzicht](./overzicht#wat-betekenen-de-statussen).

## Overzicht

De assistent kan achttien bronnen raadplegen. Klik op een bron voor de uitleg, met vragen die werken en vragen die niet werken.

| Bron | Wat je ermee kunt | Voorbeeldvraag | Sleutel nodig |
| --- | --- | --- | --- |
| [Kennisbank](#kennisbank) | Zoeken in de documenten van de eigen organisatie, met een verwijzing naar de passage | *Wat staat er in ons woonbeleid over starterswoningen? Verwijs naar de passage.* | Geen |
| [TOPdesk](#topdesk) | Zoeken in de kennisitems van de servicedesk | *Hoe meld ik een kapotte laptop? Geef de stappen uit het kennisartikel.* | Koppeling met TOPdesk |
| [OpenBesluitvorming](#openbesluitvorming) | Vergaderstukken, moties en amendementen doorzoeken, en aantallen tellen | *Welke moties over woningbouw zijn er in 2025 ingediend? Geef datum en link.* | Geen |
| [Wet- en regelgeving](#wet--en-regelgeving) | De geldende tekst van een artikel uit een wet, AMvB of ministeriële regeling, ook op een eerdere datum | *Wat zegt artikel 5.1 van de Woo? Geef de letterlijke tekst met link.* | Geen |
| [Lokale regelgeving](#lokale-regelgeving) | De geldende tekst van verordeningen, beleidsregels en mandaatbesluiten van gemeenten, provincies en waterschappen | *Wat zegt onze subsidieverordening over voorschotten?* | Geen |
| [CBS StatLine](#cbs-statline) | Officiële cijfers per land, provincie, gemeente, wijk of buurt, door te zetten naar een grafiek of Excel | *Hoeveel inwoners hadden Maastricht en Venlo op 1 januari in de laatste vijf jaar? Maak er een lijngrafiek van.* | Geen |
| [PDOK](#pdok) | Bij een adres of postcode de gemeente, wijk, buurt, het waterschap, het perceel en de coördinaten | *In welke gemeente, wijk en buurt ligt Limburglaan 10 in Maastricht, en welk waterschap hoort daarbij?* | Geen |
| [Officiële bekendmakingen](#officiële-bekendmakingen) | Gepubliceerde besluiten, vergunningen, regelingen en Kamerstukken zoeken, tellen en lezen | *Welke omgevingsvergunningen rond het Vrijthof heeft Maastricht dit jaar bekendgemaakt?* | Geen |
| [Omgevingsloket (DSO)](#omgevingsloket-dso) | Welke omgevingsvisies, omgevingsverordeningen en omgevingsplannen er zijn, op naam, bestuurslaag of adres | *Welke omgevingsdocumenten van de provincie gelden op Limburglaan 10 in Maastricht?* | Gratis sleutel van het DSO |
| [Rechtspraak](#rechtspraak) | Uitspraken van de Raad van State en andere hoogste bestuursrechters zoeken en lezen, met ECLI en link | *Welke uitspraken deed de Raad van State de afgelopen twee jaar over windturbines?* | Geen |
| [KVK Handelsregister](#kvk-handelsregister) | Bij een KVK-nummer de rechtsvorm, de activiteiten en of de onderneming actief is | *Wat is de rechtsvorm van de onderneming met KVK-nummer 17085815, en is die nog actief?* | Geen; zoeken op naam vraagt een eigen, betaalde sleutel |
| [Ruimtelijke plannen](#ruimtelijke-plannen) | Welk bestemmingsplan op een adres geldt, met bestemming, aanduidingen en maatvoering | *Welk bestemmingsplan geldt op Markt 1 in Sittard, en welke bestemming en bouwhoogte staan daarin?* | Gratis sleutel van het DSO |
| [KNMI](#knmi) | Gemeten neerslag, temperatuur, zon en wind per dag, maand of jaar, en klimaatgemiddelden | *Hoeveel neerslag viel er in juli 2024 in Maastricht, en hoe verhoudt dat zich tot het gemiddelde van juli over dertig jaar?* | Gratis sleutel van het KNMI |
| [Erfgoed](#erfgoed) | Of een adres een rijksmonument is of in een beschermd stads- of dorpsgezicht of werelderfgoed ligt | *Is Vrijthof 47 in Maastricht een rijksmonument, en ligt het in een beschermd stadsgezicht?* | Geen |
| [Europese aanbestedingen (TED)](#europese-aanbestedingen-ted) | Aankondigingen en gunningen boven de Europese drempels, op zoekwoord, land, CPV-code, soort, periode en koper | *Welke provincies hebben de afgelopen twee jaar laadpalen aanbesteed of gegund?* | Geen |
| [Register van Overheidsorganisaties](#register-van-overheidsorganisaties) | Overheidsorganisaties op naam, afkorting of soort, met adressen en een link naar het register | *Wat is het postadres van de RDW?* | Geen |
| [Algoritmeregister](#algoritmeregister) | Welke algoritmes en AI-systemen overheden hebben geregistreerd, en hoe ze die beschrijven | *Welke algoritmes heeft de provincie Limburg geregistreerd?* | Geen |
| [Voertuiggegevens (RDW)](#voertuiggegevens-rdw) | Bij een kenteken het merk, de brandstof, de emissieklasse, de APK-datum en of het voertuig verzekerd is | *Welke emissieklasse en brandstof heeft het voertuig met kenteken QQ-555-Q?* | Geen |

Voor elke bron geldt: de assistent zoekt op en citeert, met de bron en een link erbij. Hij geeft geen gegevens over personen, wijzigt niets in een bron en geeft geen oordeel over een concreet geval. Vindt hij niets, dan zegt hij dat; het bewijst niet dat er niets is.

## Bronnen van de eigen organisatie

### Kennisbank

*Status: Beschikbaar, optioneel. Staat standaard uit.*

De beheerder publiceert documenten in een centrale bibliotheek. De assistent zoekt daarin, leest de relevante passages en verwijst naar het document. Alle aangemelde gebruikers kunnen de kennisbank raadplegen; er zijn geen rechten per document. Publiceer dus alleen wat iedereen in de organisatie mag lezen.

![Bronnen uit de kennisbank als kaartjes onder het antwoord](/img/functies/kennisbank-bronnen-in-antwoord.png)

De kaartjes en het leespaneel staan beschreven bij [klikbare bronnen](./in-de-chat#klikbare-bronnen-uit-de-kennisbank). Technische uitleg: [documentbibliotheek](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/document-library.md).

**Dit kan**

- *Wat staat er in ons woonbeleid over starterswoningen? Verwijs naar de passage.*
- *Welke stappen beschrijft ons inkoopbeleid voor een opdracht onder de drempel?*

**Dit kan niet**

- *Wat staat er in het memo dat mijn collega vorige week rondstuurde?* De kennisbank bevat alleen wat de beheerder heeft gepubliceerd. Upload het memo zelf in het gesprek.
- *Zoek alleen in documenten die ik mag zien.* Er zijn geen rechten per document: iedereen die is aangemeld, kan de hele kennisbank raadplegen.

### TOPdesk

*Status: Beschikbaar, optioneel.*

De assistent doorzoekt kennisitems uit TOPdesk. De toegang wordt bij elke vraag gecontroleerd. Zonder die controle geeft de assistent geen kennisitems terug.

Technische uitleg: [TOPdesk-kennisitems](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/topdesk-knowledge-items.md).

**Dit kan**

- *Hoe meld ik een kapotte laptop? Geef de stappen uit het kennisartikel.*
- *Is er een kennisartikel over thuiswerken en vpn?*

**Dit kan niet**

- *Wat is de status van mijn melding van gisteren?* De assistent leest alleen kennisitems, geen meldingen. Kijk in TOPdesk zelf.
- *Maak een melding aan voor mijn kapotte scherm.* De assistent maakt of wijzigt niets in TOPdesk.

## Bronnen van de overheid

### OpenBesluitvorming

*Status: Beschikbaar.*

De assistent doorzoekt raads- en Statenstukken: vergaderstukken, moties en amendementen. Een aparte dienst verwerkt de volledige documenten en bijlagen. Vragen naar aantallen, zoals het aantal moties per jaar, beantwoordt de assistent uit een aparte telling en niet uit een zoekresultaat.

Technische uitleg: [OpenBesluitvorming](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/openbesluitvorming-ingestion.md).

**Dit kan**

- *Welke moties over woningbouw zijn er in 2025 ingediend? Geef datum en link.*
- *Hoeveel amendementen waren er per jaar sinds 2022?*

**Dit kan niet**

- *Wat is er gisteravond in de raad gezegd?* Er zitten stukken in, geen live verslag. Een nieuw stuk is pas vindbaar nadat het is gepubliceerd en verwerkt.
- *Welke vergunning is er voor de Markt 1 verleend?* Een verleende vergunning is een bekendmaking, geen raadsstuk. Vraag het aan de officiële bekendmakingen.

### Wet- en regelgeving

*Status: Beschikbaar. Staat standaard uit.*

De assistent zoekt de geldende tekst van Nederlandse wetten en regelingen op in het Basiswettenbestand, dezelfde bron als wetten.overheid.nl. Een medewerker vraagt bijvoorbeeld *Wat zegt artikel 5.1 van de Woo?* of *Welke artikelen van de Omgevingswet gaan over participatie?*. Het antwoord bevat de letterlijke tekst, een link naar het artikel op wetten.overheid.nl en de datum vanaf wanneer die tekst geldt. Op verzoek zoekt de assistent ook de tekst op een eerdere datum op.

Het is geen juridisch advies, en rechtspraak zit er niet in. Verordeningen en beleidsregels van gemeenten, provincies en waterschappen zoekt de assistent op met [lokale regelgeving](#lokale-regelgeving). Naar buiten gaan alleen de naam van de regeling, het artikelnummer of zoekwoord en de datum, niet het gesprek. Technische uitleg: [wetten opzoeken](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/wetten-opzoeken.md).

Met de **wettenindex** vindt de assistent ook artikelen als de gebruiker niet weet in welke wet iets staat, bijvoorbeeld *Binnen welke termijn moet iemand bezwaar maken?*. Een aparte dienst zet elke nacht de geldende tekst van alle wetten, rijkswetten en AMvB's per artikel in een zoekindex. De index wijst alleen aan welke artikelen passen; de tekst die de assistent aanhaalt, haalt hij daarna altijd live uit de officiële bron. De wettenindex staat standaard uit. Technische uitleg: [wettenindex](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/wettenindex.md).

**Dit kan**

- *Wat zegt artikel 5.1 van de Woo? Geef de letterlijke tekst met link.*
- *Wat is de termijn in artikel 6:7 van de Awb?*
- *Wat zegt artikel 6:162 van het BW?*
- *Hoe luidde artikel 4:17 van de Awb op 1 januari 2015?*

**Dit kan niet**

- *Wat zegt artikel 6 van de AVG?* De AVG en de AI-verordening zijn Europese verordeningen en staan niet in deze bron. De assistent zegt dat en verwijst naar EUR-Lex. De Uitvoeringswet AVG staat er wel in.
- *Mag ik dit Woo-verzoek afwijzen?* Dat is juridisch advies over een concreet geval. De assistent geeft de tekst van de wet; de afweging maak je met een jurist.
- *Wat staat er in het wetsvoorstel dat nu bij de Tweede Kamer ligt?* De bron bevat geldende regels, geen voorstellen. Kamerstukken vind je via de officiële bekendmakingen.

### Lokale regelgeving

*Status: Ontwikkelversie. Staat standaard uit; de beheerder zet haar aan.*

De assistent zoekt de geldende tekst op van verordeningen, beleidsregels en mandaatbesluiten van gemeenten, provincies en waterschappen. De bron is de Centrale Voorziening Decentrale Regelgeving van de overheid, dezelfde bron als lokaleregelgeving.overheid.nl. Een medewerker vraagt bijvoorbeeld *Wat zegt onze subsidieverordening over voorschotten?* of *Wat staat er in de afvalstoffenverordening van Maastricht over grofvuil?*. Het antwoord bevat de letterlijke tekst van het artikel, de naam van de regeling en de organisatie, een link naar lokaleregelgeving.overheid.nl en de datum vanaf wanneer die tekst geldt.

De beheerder stelt de eigen organisatie in. Zegt een medewerker *onze* of *bij ons*, dan zoekt de assistent daar; een andere gemeente, provincie of een waterschap noemen kan ook. Het is geen juridisch advies. Naar buiten gaan alleen woorden uit de titel, het zoekwoord, de naam van de organisatie en het artikelnummer, niet het gesprek. Technische uitleg: [lokale regelgeving opzoeken](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/lokale-regelgeving.md).

**Dit kan**

- *Wat zegt onze subsidieverordening over voorschotten?*
- *Wat staat er in artikel 2:10 van de APV van Maastricht?*
- *Welke mandaatbesluiten heeft de provincie Limburg?*

**Dit kan niet**

- *Wanneer is de nieuwe APV bekendgemaakt?* Hier staat de geldende tekst, niet het moment van publicatie. Dat staat in de officiële bekendmakingen.
- *Wat regelt het omgevingsplan op dit adres?* Omgevingsplannen en de omgevingsverordening op een locatie staan in het Omgevingsloket.
- *Vergelijk de hondenbelasting van alle Limburgse gemeenten.* De assistent zoekt per vraag bij hooguit vijf organisaties. Vraag het per gemeente, of noem er een paar.

### CBS StatLine

*Status: Ontwikkelversie. Staat standaard uit.*

De assistent zoekt officiële cijfers op in StatLine, de open databank van het Centraal Bureau voor de Statistiek. Een medewerker vraagt bijvoorbeeld hoeveel inwoners een gemeente heeft of hoe de woningprijzen in de provincie zich ontwikkelen. De assistent zoekt de passende tabel, haalt alleen de gevraagde cijfers op en noemt de tabel als bron.

StatLine heeft ruim 6.000 tabellen. De assistent werkt daarom in stappen: tabel zoeken, opbouw bekijken, codes zoeken en dan een kleine selectie cijfers ophalen. De cijfers kunnen daarna door naar een [grafiek](./in-de-chat#grafieken-en-kerncijfers) of een [Excel-werkmap](./in-de-chat#word-powerpoint-en-excel-laten-maken).

**Dit kan**

- *Hoeveel inwoners hadden Maastricht en Venlo op 1 januari in de laatste vijf jaar? Maak er een lijngrafiek van.*
- *Wat is de gemiddelde verkoopprijs van een koopwoning in Limburg per jaar sinds 2015?*

**Dit kan niet**

- *Hoeveel inwoners heeft Maastricht vandaag?* StatLine heeft cijfers per peildatum, meestal 1 januari. De assistent geeft het laatste cijfer en noemt de datum.
- *Hoeveel bedrijven staan er in mijn straat?* Cijfers gaan niet verder dan de buurt. Gegevens over één bedrijf zoek je bij de KVK.
- *Voorspel het aantal inwoners in 2040.* De assistent geeft alleen cijfers die het CBS heeft gepubliceerd, ook als dat een prognose van het CBS is, en rekent niet zelf door.

### PDOK

*Status: Ontwikkelversie. Staat standaard uit; de beheerder zet haar aan.*

De assistent zoekt adressen, postcodes, gemeenten, wijken, buurten, waterschappen en kadastrale percelen op in de Locatieserver van PDOK, een openbare dienst van het Kadaster. Zo beantwoordt hij een vraag als "in welke gemeente, wijk en buurt ligt dit adres?" met gegevens uit de basisregistraties in plaats van uit het geheugen van het taalmodel.

**Dit kan**

- *In welke gemeente, wijk en buurt ligt Limburglaan 10 in Maastricht, en welk waterschap hoort daarbij?*
- *Welk adres hoort bij de coördinaten 50.8514, 5.6910?*
- *Hoe groot is perceel Maastricht A 1234?*

**Dit kan niet**

- *Wie is de eigenaar van Markt 1?* Eigenaren, bewoners, WOZ-waarden en koopsommen zitten niet in deze bron.
- *Hoe lang rijd ik van Venlo naar Maastricht?* Geen routes, reistijden of kaarten.
- *Wat mag ik bouwen op dit perceel?* PDOK zegt waar iets ligt, niet welke regels er gelden. Vraag het aan ruimtelijke plannen of het Omgevingsloket.

### Officiële bekendmakingen

*Status: Ontwikkelversie. Staat standaard uit; de beheerder zet haar aan.*

De assistent zoekt in de officiële bekendmakingen van de overheid: Gemeenteblad, Provinciaal blad, Waterschapsblad, Staatscourant, Staatsblad, Tractatenblad en de parlementaire stukken. Dat zijn gepubliceerde besluiten, vergunningen en regelingen. Voor de besluitvorming zelf, zoals vergaderstukken en moties, is er OpenBesluitvorming.

**Dit kan**

- *Welke omgevingsvergunningen rond het Vrijthof heeft Maastricht dit jaar bekendgemaakt?*
- *Hoeveel omgevingsvergunningen maakten de Limburgse gemeenten dit jaar bekend, per gemeente?*
- *Welke Kamerstukken over stikstof zijn er het afgelopen jaar verschenen?*

**Dit kan niet**

- *Geldt deze verordening nu nog?* Een bekendmaking is het besluit van toen. Of de regel nog geldt, staat in lokale regelgeving of wet- en regelgeving.
- *Welke vergunningen heeft de familie Jansen aangevraagd?* De assistent maakt geen overzicht per persoon of adres, en bekendmakingen over personen blijven standaard buiten beeld.
- *Zoek alle bekendmakingen over geldsteun voor isolatie.* De bron zoekt op letterlijke woorden. De assistent vertaalt je vraag naar ambtelijke termen, maar mist wat anders is geformuleerd.

### Omgevingsloket (DSO)

*Status: Ontwikkelversie. Staat standaard uit.*

De assistent zoekt omgevingsdocumenten op in het Omgevingsloket: omgevingsvisies, omgevingsverordeningen en omgevingsplannen, op naam, bestuurslaag of adres. Het antwoord bevat de titel, de organisatie, de status en een link naar de officiële publicatie. De organisatie heeft hiervoor een gratis API-sleutel van het DSO nodig.

**Dit kan**

- *Welke omgevingsdocumenten van de provincie gelden op Limburglaan 10 in Maastricht?*
- *Heeft de provincie Limburg een omgevingsvisie, en wat is de status?*

**Dit kan niet**

- *Heb ik een vergunning nodig voor een dakkapel?* De assistent doet geen vergunningcheck. Die doe je in het Omgevingsloket zelf.
- *Wat zegt artikel 4.2 van het omgevingsplan precies?* Je krijgt een overzicht met links, niet de volledige regeltekst. Open het document via de link.

### Rechtspraak

*Status: Ontwikkelversie. Staat standaard uit.*

De assistent zoekt uitspraken in de open data van de Rechtspraak, standaard die van de Afdeling bestuursrechtspraak van de Raad van State. Een medewerker vraagt bijvoorbeeld naar recente uitspraken over de Woo of over een dwangsom. Elk antwoord noemt de ECLI en linkt naar de uitspraak op uitspraken.rechtspraak.nl. Van één uitspraak haalt de assistent de inhoudsindicatie en de beslissing op. Het is geen juridisch advies. Er is geen sleutel nodig. Technische uitleg: [rechtspraak](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/rechtspraak.md).

**Dit kan**

- *Welke uitspraken deed de Raad van State de afgelopen twee jaar over windturbines?*
- *Hoe oordeelde de Raad van State over Woo-verzoeken en dwangsommen?*
- *Vat ECLI:NL:RVS:2026:2289 samen.*

**Dit kan niet**

- *Zoek uitspraken van de rechtbank Limburg.* Alleen de Raad van State, de Centrale Raad van Beroep, het College van Beroep voor het bedrijfsleven en de Hoge Raad.
- *Zoek uitspraken waarin de term bestuurlijke lus ergens in de tekst staat.* De bron heeft geen zoekfunctie op de volledige tekst. De assistent zoekt in de titel en de inhoudsindicatie van de laatste uitspraken. Staan niet alle woorden bij elkaar, dan krijg je uitspraken met een deel van de woorden, en dat staat erbij.
- *Maak ik kans in mijn bezwaarzaak?* Dat is juridisch advies. Een uitspraak gaat over één zaak.

### KVK Handelsregister

*Status: Ontwikkelversie. Staat standaard uit.*

Op KVK-nummer haalt de assistent de rechtsvorm, de activiteiten (SBI) en de status van een rechtspersoon op uit de gratis open dataset van de KVK. Namen van eigenaars en eenmanszaken staan daar niet in. Zoeken op bedrijfsnaam en het volledige profiel kunnen alleen met een eigen, betaalde KVK-sleutel van de organisatie. Bij een eenmanszaak toont de assistent dan alleen de plaats, omdat het adres vaak een woonadres is. Technische uitleg, met de afweging over privacy en doelbinding: [KVK Handelsregister](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/kvk-handelsregister.md).

**Dit kan**

- *Wat is de rechtsvorm van de onderneming met KVK-nummer 17085815, en is die nog actief?*
- *Welke SBI-activiteiten heeft KVK-nummer 17001910?*

**Dit kan niet**

- *Wat is het KVK-nummer van Bakkerij Jansen in Venlo?* Zoeken op naam kan alleen als de organisatie een eigen KVK-sleutel heeft. Zonder sleutel vraagt de assistent om het KVK-nummer.
- *Wie zijn de bestuurders van dit bedrijf?* Gegevens over personen, eigenaren en bestuurders geeft de assistent niet.
- *Zoek tien KVK-nummers achter elkaar op.* De open dataset staat maar enkele verzoeken kort na elkaar toe. Daarna krijg je de melding dat je het later opnieuw moet proberen.
- *Geef de gegevens van deze eenmanszaak.* Eenmanszaken staan niet in de open dataset.

### Ruimtelijke plannen

*Status: Ontwikkelversie. Staat standaard uit.*

De assistent zoekt op een adres welk bestemmingsplan geldt en welke bestemming, functieaanduidingen en maatvoeringen daar liggen, via de Ruimtelijke Plannen API van het DSO. Het antwoord linkt naar de planregels op ruimtelijkeplannen.nl. De organisatie heeft hiervoor een gratis API-sleutel nodig. Technische uitleg: [ruimtelijke plannen](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/ruimtelijke-plannen.md).

**Dit kan**

- *Welk bestemmingsplan geldt op Markt 1 in Sittard, en welke bestemming en bouwhoogte staan daarin?*

**Dit kan niet**

- *Mag ik hier een bedrijf aan huis beginnen?* De planregels bepalen wat mag. De assistent geeft de bestemming en de link naar de regels, geen oordeel.
- *Wat staat er in het nieuwe omgevingsplan?* Hier staan de bestemmingsplannen van vóór de Omgevingswet. Het nieuwe deel staat in het Omgevingsloket.

### KNMI

*Status: Ontwikkelversie. Staat standaard uit.*

De assistent haalt gemeten dagwaarden van KNMI-weerstations op: neerslag, temperatuur, zonneschijn en wind, per dag, maand of jaar, en een klimaatgemiddelde. De cijfers kunnen door naar een [grafiek](./in-de-chat#grafieken-en-kerncijfers) of een [Excel-werkmap](./in-de-chat#word-powerpoint-en-excel-laten-maken). De organisatie heeft hiervoor een gratis sleutel van het KNMI Data Platform nodig. Technische uitleg: [KNMI](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/knmi.md).

**Dit kan**

- *Hoeveel neerslag viel er in juli 2024 in Maastricht, en hoe verhoudt dat zich tot het gemiddelde van juli over dertig jaar?*

**Dit kan niet**

- *Gaat het morgen regenen?* De bron heeft alleen metingen, geen verwachtingen.
- *Hoeveel regen viel er in mijn straat?* Metingen komen van het dichtstbijzijnde weerstation; de assistent noemt welk station dat is.
- *Hoe warm wordt het in 2050?* Klimaatscenario's zitten niet in deze bron.

### Erfgoed

*Status: Ontwikkelversie. Staat standaard uit.*

De assistent zoekt of een adres een rijksmonument is of in een beschermd stads- of dorpsgezicht of werelderfgoed ligt, met de open data van de Rijksdienst voor het Cultureel Erfgoed via PDOK. Het antwoord linkt naar het monumentenregister. Er is geen sleutel nodig. Welke andere leefomgevingsbronnen (zoals Waterinfo en de Klimaatmonitor) zijn afgewogen, staat in [externe koppelingen](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/externe-koppelingen.md).

**Dit kan**

- *Is Vrijthof 47 in Maastricht een rijksmonument, en ligt het in een beschermd stadsgezicht?*
- *Welke rijksmonumenten staan er aan het Vrijthof in Maastricht?*

**Dit kan niet**

- *Is dit pand een gemeentelijk monument?* Gemeentelijke en provinciale monumenten staan niet in deze bron. Vraag het de gemeente of de provincie.
- *Heb ik een vergunning nodig om dit monument te verbouwen?* Dat volgt niet uit het register. Doe de vergunningcheck in het Omgevingsloket.

### Europese aanbestedingen (TED)

*Status: Ontwikkelversie. Staat standaard uit.*

De assistent zoekt aankondigingen en gunningen van aanbestedingen boven de Europese drempels in Tenders Electronic Daily van de EU, op zoekwoorden, land, CPV-code, soort, periode en koper. Er is geen sleutel nodig. Technische uitleg: [TED-aanbestedingen](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/ted-aanbestedingen.md).

**Dit kan**

- *Welke provincies hebben de afgelopen twee jaar laadpalen aanbesteed of gegund?*
- *Welke aanbestedingen voor busvervoer heeft de provincie Limburg de afgelopen twee jaar gepubliceerd?*

**Dit kan niet**

- *Welke opdrachten onder de drempel heeft onze gemeente gegund?* Kleinere opdrachten staan alleen op TenderNed of bij de aanbestedende dienst.
- *Voor welk bedrag is deze opdracht gegund?* De assistent geeft titel, koper, datum, soort en link. Het bedrag lees je in de aankondiging zelf.

### Register van Overheidsorganisaties

*Status: Ontwikkelversie. Staat standaard uit; de beheerder zet haar aan.*

De assistent zoekt overheidsorganisaties op in het Register van Overheidsorganisaties van de Rijksoverheid: gemeenten, provincies, waterschappen, ministeries, zelfstandige bestuursorganen, veiligheidsregio's en andere organisaties. Een medewerker vraagt bijvoorbeeld *Wat is het postadres van de RDW?* of *Welke waterschappen liggen in Limburg?*. Het antwoord bevat de naam, de soort organisatie, de bezoek- en postadressen en een link naar het register. Gegevens van medewerkers geeft de tool niet door. Technische uitleg: [overheidsorganisaties](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/overheidsorganisaties.md).

**Dit kan**

- *Wat is het postadres van de RDW?*
- *Welke gemeenten liggen in Limburg?*
- *Wat is het bezoekadres van de Veiligheidsregio Zuid-Limburg?*

**Dit kan niet**

- *Wie is de gemeentesecretaris van Venlo?* Namen en contactgegevens van medewerkers en bestuurders geeft de assistent niet.
- *Wat is het telefoonnummer van het waterschap?* Telefoon, e-mail en website staan op de registerpagina; de assistent geeft de link daarnaartoe.

### Algoritmeregister

*Status: Ontwikkelversie. Staat standaard uit; de beheerder zet haar aan.*

De assistent zoekt in het Algoritmeregister van de Nederlandse overheid welke algoritmes en AI-systemen overheden hebben geregistreerd. Een medewerker vraagt bijvoorbeeld *Welke provincies gebruiken een algoritme voor subsidiebeoordeling?* of zoekt een voorbeeld voor een eigen registratie. Het antwoord noemt per registratie de organisatie, een korte omschrijving en een link naar het register. Het register is niet volledig, dus de assistent concludeert nooit dat een organisatie iets niet gebruikt omdat het register niets vindt. Technische uitleg: [algoritmeregister](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/algoritmeregister.md).

**Dit kan**

- *Welke algoritmes heeft de provincie Limburg geregistreerd?*
- *Hoe beschrijft een gemeente de menselijke tussenkomst bij een algoritme voor parkeerhandhaving?*

**Dit kan niet**

- *Gebruikt gemeente X een algoritme voor fraudeopsporing?* Het register is niet volledig. Vindt de assistent niets, dan betekent dat niet dat het algoritme er niet is.
- *Is dit algoritme rechtmatig?* De assistent geeft de registratie, geen oordeel.

### Voertuiggegevens (RDW)

*Status: Ontwikkelversie. Staat standaard uit; de beheerder zet haar aan.*

De assistent zoekt de openbare gegevens bij een kenteken op in RDW Open Data: merk, handelsbenaming, kleur, brandstof, emissieklasse, de vervaldatum van de APK en of het voertuig WAM-verzekerd is. Dat helpt bijvoorbeeld bij milieuzones, handhaving of het wagenpark. Er gaat alleen het kenteken naar de RDW, en gegevens over de eigenaar staan niet in de open data. Technische uitleg: [voertuiggegevens via de RDW](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/rdw-voertuiggegevens.md).

**Dit kan**

- *Welke emissieklasse en brandstof heeft het voertuig met kenteken QQ-555-Q?*
- *Wanneer verloopt de APK van kenteken QQ-555-Q?*

**Dit kan niet**

- *Van wie is deze auto?* De eigenaar, de houder en het adres zijn niet openbaar en zitten niet in deze bron.
- *Mag deze bestelbus de milieuzone in?* De assistent geeft de emissieklasse. Of het mag, bepalen de regels van de gemeente.
- *Welke grijze Volkswagens staan er in Venlo geregistreerd?* Zoeken kan alleen op kenteken.

## Eigen bronnen aansluiten

Een nieuwe bron komt erbij als hulpmiddel van de assistent. Dat kan op twee manieren:

- **Als n8n-workflow.** De assistent is een n8n-agent; een nieuw hulpmiddel is een workflow die de agent mag aanroepen. Zie [bijdragen aan agents en workflows](https://github.com/GovChat-NL/GovChat-NL/blob/dev/agents/CONTRIBUTING.md).
- **Via het MCP-register.** Externe kennisbronnen die het Model Context Protocol spreken, legt de beheerder vast in een lokaal register. Dat register is standaard leeg.

## Waar let je op als beheerder?

- **Uitgaand verkeer.** Een koppeling met een bron buiten de organisatie vraagt een verbinding naar die bron. Koppelingen die dat nodig hebben, staan standaard uit of zijn uit te zetten.
- **Wat gaat er naar de bron?** Alleen de zoekvraag die de assistent opstelt. Bedenk dat daar woorden uit het gesprek in kunnen staan.
- **Externe inhoud is gegevens.** Wat een bron teruggeeft, behandelt de assistent als gegevens en niet als opdracht.
