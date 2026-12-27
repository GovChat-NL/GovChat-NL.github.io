---
sidebar_position: 1
title: "Wat kan GovChat-NL?"
description: "Overzicht van de chat, de apps, de koppelingen en het beheer van GovChat-NL, met per functie de status."
---

# Wat kan GovChat-NL?

GovChat-NL is meer dan een chatvenster. Medewerkers chatten met een assistent die hulpmiddelen en bronnen kan gebruiken, en ze openen aparte apps voor een afgebakende taak, zoals vertalen of notuleren. Beheerders bepalen in een eigen paneel wat aan staat. Deze pagina geeft het overzicht; de pagina's eronder gaan per onderdeel de diepte in.

![De assistent tekent een staafdiagram in de chat](/img/functies/grafiek-staafdiagram.png)

## Wat betekenen de statussen?

Bij elke functie staat hoe ver ze is.

| Status | Betekenis |
| --- | --- |
| **Beschikbaar** | Zit in de huidige versie. Je kunt het nu installeren. (Voor ontwikkelaars: het staat in de `main`-branch van de [hoofdrepository](https://github.com/GovChat-NL/GovChat-NL).) |
| **Beschikbaar** | Is gebouwd en getest, en komt met de volgende release in de huidige versie. Daar staat nog geen datum voor. (Het staat in de `dev`-branch.) |
| **In review** | Is gebouwd en wordt nagekeken. De werking kan nog veranderen. |

Staat er *optioneel* bij, dan staat de functie standaard uit en zet de beheerder haar aan.

Deze pagina is bijgewerkt op 21 december 2026; de huidige versie is 26.12.0. Alles in één tabel staat op [Alle tools en apps](./alle-tools-en-apps), en in beeld op [Zo ziet het eruit](./zo-ziet-het-eruit). De [roadmap](../visie/roadmap) laat zien wat er daarna komt. Op de roadmap heet wat hier *Beschikbaar* is *Gereed* of *Lopend*; *Ontwikkelversie* en *In review* vallen daar onder *In ontwikkeling*.

## In de chat

De assistent beantwoordt vragen en kan daarbij hulpmiddelen inzetten. Lees meer op [In de chat](./in-de-chat).

| Functie | Wat de gebruiker ermee doet | Status |
| --- | --- | --- |
| Modelkeuze | Kiezen tussen drie modellen: snel, gebalanceerd of krachtig. Zie [modellen kiezen](./modellen-kiezen) | Beschikbaar |
| Grafieken en kerncijfers | Cijfers laten tekenen als grafiek, met tabel en download | Beschikbaar |
| Procesdiagrammen en beslisbomen | Een beschreven proces laten tekenen | Beschikbaar |
| Word, PowerPoint en Excel | Een bestand laten maken, in de eigen huisstijl | Beschikbaar |
| Klikbare bronnen | Een aangehaald document openen naast het gesprek | Beschikbaar |
| Documenten als bijlage | Vragen stellen over een geüploade PDF of een ander document | Beschikbaar |
| Kleine hulpmiddelen | Rekenen, nieuws, feestdagen, datum en tijd | Beschikbaar |
| Spraak | Een bericht inspreken in plaats van typen | Beschikbaar |
| Begrijpelijke statusregels | Zien wat de assistent doet, in een gewone zin zoals "Zoeken in TOPdesk naar …" | Beschikbaar |
| Referentiecode bij een fout | Een korte code zien om aan de helpdesk door te geven | Beschikbaar |
| Watermerk op Word en PowerPoint | Een document laten maken met een watermerk, zoals *Concept* | Beschikbaar |
| Hulpmiddelen combineren | In één bericht cijfers ophalen, een grafiek maken en een document vullen | Beschikbaar |
| Eigen Office-bestand aanpassen | Een geüpload Word-, PowerPoint- of Excel-bestand laten aanpassen; de opmaak blijft staan en het origineel verandert niet | Ontwikkelversie |
| Persoonsgegevens verbergen | Namen, adressen en nummers gaan als placeholder naar het taalmodel; de gebruiker ziet de echte waarden. De beheerder kiest: uit, de gebruiker kiest zelf, of altijd aan | Ontwikkelversie, optioneel |
| Afbeeldingen in PDF's beschrijven | Een visionmodel beschrijft grafieken en afbeeldingen in een geüploade PDF, zodat de assistent ze meeneemt. Staat standaard aan | Ontwikkelversie |
| Gescande documenten beter lezen | Tekstherkenning via een OCR-model naar keuze, met de eigen server als terugval | Ontwikkelversie, optioneel |
| Doorverwijzen naar een app | De assistent wijst op de Vertaler of Anonimiseren als die beter past | Beschikbaar |
| Doorvragen bij twijfel | Bij een dubbelzinnige verwijzing vraagt de assistent kort door, en als iets niet kan biedt hij een alternatief | Beschikbaar |

## Apps

Een app is een eigen pagina naast de chat, voor één taak. Lees meer op [Apps](../apps/overzicht).

| App | Wat de gebruiker ermee doet | Status |
| --- | --- | --- |
| [Versimpelaar](../apps/versimpelaar) | Een tekst herschrijven naar taalniveau B1 of B2 | Beschikbaar |
| [Transcriptie](../apps/live-transcriptie) | Een vergadering opnemen, uitschrijven en notuleren | Beschikbaar |
| [Vertaler](../apps/vertaler) | Een tekst of document vertalen, met controle op getallen | Beschikbaar |
| [Anonimiseren](../apps/anonimiseren) | Een PDF, Word-document, e-mail of scan lakken, bijvoorbeeld voor een Woo-verzoek | Beschikbaar, optioneel |
| [Alt-teksten](../apps/alt-teksten) | Alt-teksten bij afbeeldingen, een Word-document of een PDF laten voorstellen en beoordelen | Beschikbaar, optioneel |
| [Vergelijken](../apps/vergelijken) | Twee versies van een verordening, beleidsnota of contract vergelijken in een was-wordt-tabel | Beschikbaar in de ontwikkelversie, optioneel |
| [Beleidskompas](../apps/beleidskompas) | Stap voor stap een beleidsafweging maken | Beschikbaar; stap 1 is uitgewerkt, de andere stappen zijn in ontwikkeling |
| Afbeeldingen maken | Een illustratie laten maken | Beschikbaar, optioneel |

## Koppelingen

De assistent kan bronnen van de organisatie en van de overheid raadplegen. Lees meer op [Koppelingen](./koppelingen).

| Bron | Wat de assistent ermee kan | Status |
| --- | --- | --- |
| Kennisbank van de organisatie | Zoeken en lezen in documenten die de beheerder heeft gepubliceerd | Beschikbaar, optioneel |
| OpenBesluitvorming | Raads- en Statenstukken doorzoeken | Beschikbaar |
| TOPdesk | Kennisitems bevragen | Beschikbaar, optioneel |
| Wet- en regelgeving | De geldende tekst van wetten en regelingen opzoeken | Beschikbaar, optioneel |
| Wettenindex | Artikelen vinden zonder te weten in welke wet ze staan | Beschikbaar, optioneel |
| Lokale regelgeving | Verordeningen en beleidsregels van gemeenten, provincies en waterschappen opzoeken | Ontwikkelversie, optioneel |
| CBS StatLine | Officiële cijfers opzoeken | Ontwikkelversie, optioneel |
| PDOK | Adressen en gebieden opzoeken | Ontwikkelversie, optioneel |
| Officiële bekendmakingen | Zoeken in onder meer Gemeenteblad en Staatscourant | Ontwikkelversie, optioneel |
| Omgevingsloket (DSO) | Omgevingsdocumenten opzoeken | Ontwikkelversie, optioneel |
| Rechtspraak | Uitspraken van de Raad van State en andere rechters zoeken, met ECLI en link | Ontwikkelversie, optioneel |
| KVK Handelsregister | Rechtsvorm, activiteiten en status van een bedrijf op KVK-nummer | Ontwikkelversie, optioneel |
| Ruimtelijke plannen | Bestemmingsplan en bestemming op een adres | Ontwikkelversie, optioneel |
| KNMI | Gemeten weer- en klimaatgegevens, ook als grafiek of Excel | Ontwikkelversie, optioneel |
| Erfgoed | Rijksmonumenten en beschermde gezichten op een adres | Ontwikkelversie, optioneel |
| TED | Europese aanbestedingen zoeken | Ontwikkelversie, optioneel |
| Register van Overheidsorganisaties | Overheidsorganisaties en hun adressen opzoeken | Ontwikkelversie, optioneel |
| Algoritmeregister | Geregistreerde algoritmes van overheden opzoeken | Ontwikkelversie, optioneel |
| Voertuiggegevens (RDW) | Openbare gegevens bij een kenteken opzoeken | Ontwikkelversie, optioneel |

## Handleiding en rondleiding

Zie [Handleiding en rondleiding](./handleiding-en-rondleiding).

| Functie | Wat de gebruiker ermee doet | Status |
| --- | --- | --- |
| Handleiding | Een ingebouwde handleiding lezen, doorzoeken en er vragen over stellen | Beschikbaar, optioneel |
| Rondleiding | Als nieuwe gebruiker langs de knoppen geleid worden, met controlevragen over werken met AI | Beschikbaar |
| Rondleidingen voor startscherm en apps | Een korte rondleiding op het startscherm en in de apps met een eigen scherm | Ontwikkelversie |
| Meer leren over AI | Links naar leeraanbod over AI na de rondleiding en in de handleiding | Beschikbaar |
| Wat is er nieuw | Na een update de nieuwe functies zien, met voorbeeldvragen om te proberen | Beschikbaar |
| Vernieuwd startscherm | Begroeting, accountmenu en blokken met nieuwe functies en hulpmiddelen | Beschikbaar |

## Beheer

Beheerders stellen GovChat-NL in via omgevingsvariabelen en via het beheerpaneel. Lees meer op [Beheer](./beheer).

| Functie | Wat de beheerder ermee doet | Status |
| --- | --- | --- |
| Beheerpaneel | Assistent, apps, handleiding en bronnen instellen | Beschikbaar |
| Apps instellen in het beheerpaneel | Bewaartermijnen en keuzes van Transcriptie, Vertaler en Office-documenten | Beschikbaar |
| Huisstijl en teksten | Naam, logo, handleiding en de waarschuwing onder de chat aanpassen | Beschikbaar |
| Uitwijkmodel | Een ander model laten invallen als een model niet reageert of een limiet bereikt. Zie [uitwijkmodel](./beheer#uitwijkmodel) | Ontwikkelversie, optioneel |
| Nieuwe indeling van het beheerpaneel | Alle pagina's in één stijl, met één navigatie | Beschikbaar |
| Mededelingen | Een bericht tonen boven de chat en de apps | Beschikbaar |
| Statuspagina | Zien of alle onderdelen bereikbaar zijn | Beschikbaar |
| Wijzigingslogboek | Zien wanneer er is ingelogd en wat er is gewijzigd | Beschikbaar |
| Instellingen vergelijken | Controleren of test en productie dezelfde instellingen hebben | Beschikbaar |
| Functionaliteiten aan- en uitzetten | Een app of hulpmiddel met één schakelaar helemaal aan of uit zetten | Beschikbaar |
| Foutmeldingen opzoeken | Een fout opzoeken met de referentiecode van een gebruiker | Beschikbaar |
| Beheerders en rollen | Inloggen met het eigen organisatieaccount, met vier rollen | Beschikbaar |
| AVG-verzoeken | Alle gegevens van één medewerker exporteren of verwijderen | Beschikbaar |
| Voorgestelde openbare bronnen | Gecontroleerde openbare bronnen aan de crawler toevoegen, zoals het Algoritmekader | Beschikbaar |
| Back-up en herstel | Een volledige back-up maken en terugzetten, met een hersteltest | Beschikbaar |
| Inrichtingsoverzicht | Zien welke onderdelen nog op de standaard staan | Beschikbaar |
| Instellingen importeren | Instellingen van een andere server overnemen, met reservekopie | Beschikbaar |
| Installeren op Kubernetes | GovChat-NL met een Helm-chart op een Kubernetes-cluster volgens de Haven-standaard installeren | Beschikbaar |
| Waardering van antwoorden | Zien hoe gebruikers antwoorden waarderen, zonder gespreksinhoud | Beschikbaar |
| Feedback voorstellen | De chat stelt een duim omlaag met toelichting voor als een antwoord niet goed ging; verzenden alleen na een klik | Ontwikkelversie |
| Gebruik en kosten | Per maand gebruikers, gesprekken, gebruik per app en kosten per model, met CSV-export | Beschikbaar |
| Monitoring | Meetgegevens voor de eigen monitoring (Prometheus) | Beschikbaar |
| Gebruik en kwaliteit van apps | Taken, mislukte taken en duur per app, responstijd per model, uploads, en een budgetmeter | Ontwikkelversie |
| Beveiliging | Mislukte aanmeldingen, actieve sessies, een controle van de beveiligingsinstellingen en toegestane netwerken voor het beheerpaneel | Ontwikkelversie |
| Signalering | Meldingen per mail of webhook bij bijvoorbeeld veel mislukte aanmeldingen of een kostenpiek, het logboek naar een SIEM, en de leeftijd van sleutels | Ontwikkelversie |
| Dashboard en maandrapport | Kies zelf welke cijfers over beveiliging, gebruik en kosten je ziet, en bewaar of deel een maandoverzicht als PDF | Ontwikkelversie |
| Voorbeeldkaart bij gedeelde links | Een gedeelde link toont een kaart met het logo, de naam en de kleur van de organisatie | Ontwikkelversie |
| Configuratie controleren | Vóór het starten met `make controleer-config` zien welke waarden in `.env` ontbreken of niet kloppen | Ontwikkelversie |
