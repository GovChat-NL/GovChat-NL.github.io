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
| **Beschikbaar** | Staat in de `main`-branch van de [hoofdrepository](https://github.com/GovChat-NL/GovChat-NL). |
| **Ontwikkelversie** | Staat in de `dev`-branch en gaat met de volgende release mee naar `main`. |
| **In review** | Is gebouwd en staat als pull request klaar. De werking kan nog veranderen. |

Deze pagina is bijgewerkt op 15 december 2026. De [roadmap](../visie/roadmap) laat zien wat er daarna komt.

## In de chat

De assistent beantwoordt vragen en kan daarbij hulpmiddelen inzetten. Lees meer op [In de chat](./in-de-chat).

| Functie | Wat de gebruiker ermee doet | Status |
| --- | --- | --- |
| Modelkeuze | Kiezen tussen drie modellen: snel, gebalanceerd of krachtig | Ontwikkelversie |
| Grafieken en kerncijfers | Cijfers laten tekenen als grafiek, met tabel en download | Ontwikkelversie |
| Procesdiagrammen en beslisbomen | Een beschreven proces laten tekenen | Ontwikkelversie |
| Word, PowerPoint en Excel | Een bestand laten maken, in de eigen huisstijl | Ontwikkelversie |
| Klikbare bronnen | Een aangehaald document openen naast het gesprek | Ontwikkelversie |
| Documenten als bijlage | Vragen stellen over een geüploade PDF of een ander document | Beschikbaar |
| Kleine hulpmiddelen | Rekenen, nieuws, feestdagen, datum en tijd | Beschikbaar |
| Tools combineren | In één bericht cijfers ophalen, een grafiek maken en een document vullen | In review |

## Apps

Een app is een eigen pagina naast de chat, voor één taak. Lees meer op [Apps](../apps/overzicht).

| App | Wat de gebruiker ermee doet | Status |
| --- | --- | --- |
| [Versimpelaar](../apps/versimpelaar) | Een tekst herschrijven naar taalniveau B1 of B2 | Beschikbaar |
| [Transcriptie](../apps/live-transcriptie) | Een vergadering opnemen, uitschrijven en notuleren | Ontwikkelversie |
| [Vertaler](../apps/vertaler) | Een tekst of document vertalen, met controle op getallen | Ontwikkelversie |
| [Anonimiseren](../apps/anonimiseren) | Een PDF lakken, bijvoorbeeld voor een Woo-verzoek | In review |
| Beleidskompas | Stap voor stap een beleidsafweging maken | Ontwikkelversie, stap 1 is uitgewerkt |
| Afbeeldingen maken | Een illustratie laten maken, binnen de kaders van de organisatie | Beschikbaar, optioneel |

## Koppelingen

De assistent kan bronnen van de organisatie en van de overheid raadplegen. Lees meer op [Koppelingen](./koppelingen).

| Bron | Wat de assistent ermee kan | Status |
| --- | --- | --- |
| Kennisbank van de organisatie | Zoeken en lezen in documenten die de beheerder heeft gepubliceerd | Beschikbaar, optioneel |
| OpenBesluitvorming | Raads- en Statenstukken doorzoeken | Beschikbaar |
| TOPdesk | Kennisitems bevragen | Beschikbaar, optioneel |
| CBS StatLine | Officiële cijfers opzoeken | In review |
| PDOK | Adressen en gebieden opzoeken | In review |
| Officiële bekendmakingen | Zoeken in onder meer Gemeenteblad en Staatscourant | In review |
| Omgevingsloket (DSO) | Omgevingsdocumenten opzoeken | In review |

## Beheer

Beheerders stellen GovChat-NL in via omgevingsvariabelen en via het beheerpaneel. Lees meer op [Beheer](./beheer).

| Functie | Wat de beheerder ermee doet | Status |
| --- | --- | --- |
| Beheerpaneel | Assistent, apps, bronnen en bewaartermijnen instellen | Beschikbaar |
| Nieuwe indeling van het beheerpaneel | Alle pagina's in één stijl, met één navigatie | In review |
| Mededelingen | Een bericht tonen boven de chat en de apps | In review |
| Statuspagina | Zien of alle onderdelen bereikbaar zijn | In review |
