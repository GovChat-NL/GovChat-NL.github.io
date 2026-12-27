---
title: "Hoe het werkt, en waarom zo"
sidebar_position: 1
description: "De opzet van GovChat-NL voor beheerders: kern en functionaliteiten, wie wat doet, hoe je uitrolt, test en productie, en wanneer je opnieuw toetst."
---

# Hoe het werkt, en waarom zo

Dit deel van de website is voor de beheerders van een organisatie die GovChat-NL gebruikt: de functioneel beheerder, de technisch beheerder, en de FG, CISO en AI-officer die meebeslissen. Het zet bij elkaar wat nu verspreid staat in de documentatie van de [hoofdrepository](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/README.md). De bron blijft daar; deze pagina's vatten samen en verwijzen door.

Een deel van wat hieronder staat werkt al zo, een deel is de afspraak waar we naartoe werken. Het staat er steeds bij.

## Waarom het zo is opgezet

Een overheidsorganisatie moet precies weten wat er bij haar draait. Een AI-toepassing raakt aan privacy, informatiebeveiliging en de AI-verordening. Daarom:

1. **Je weet wat er draait.** Elke organisatie draait GovChat-NL in haar eigen omgeving, met haar eigen taalmodellen.
2. **Een functionaliteit staat pas aan na een toets.** Na installatie staat een nieuwe functionaliteit uit. Ze gaat aan als FG, CISO en AI-officer haar hebben beoordeeld.
3. **Elke organisatie besluit zelf.** GovChat-NL levert de software, de beschrijving en de antwoorden voor de toets. De [stuurgroep](../visie/governance) legt geen keuzes op.

## Kern en functionaliteiten

| Onderdeel | Wat het is | Hoe je het aanzet |
| --- | --- | --- |
| **De kern** | De chat (LibreChat), de assistent (n8n), de koppeling met de taalmodellen (LiteLLM), de opslag en het beheerpaneel GovChat Admin | Staat altijd aan |
| **Een functionaliteit** | Een app (Versimpelaar, Vertaler, Transcriptie, Anonimiseren, Alt-teksten, Vergelijken, Beleidskompas), een hulpmiddel van de assistent, of een bron (kennisbank, OpenBesluitvorming, TOPdesk) | Een schakelaar in `.env` of in het beheerpaneel, soms met een extra Compose-bestand; zie [deployment](./deployment) |
| **De instellingen** | Welke functionaliteiten aan staan, teksten, bewaartermijnen, modelkeuze | In `.env` als standaard, en in het beheerpaneel; zie [instellingen](./instellingen) |
| **Geheimen en adressen** | Wachtwoorden, sleutels, adressen van modellen en diensten | Alleen in `.env` op de server |

*Nu:* de meeste functionaliteiten hebben een schakelaar en een eigen document. *Doel:* elke functionaliteit wordt een los pakket dat standaard uit staat en helemaal weg is als het uit staat. De eisen staan in [CONTRIBUTING.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/CONTRIBUTING.md#eisen-aan-een-functionaliteit).

## Wie doet wat

We volgen het drieslagmodel: functioneel beheer (BiSL), applicatiebeheer (ASL) en technisch beheer (ITIL). Applicatie- en technisch beheer vatten we voorlopig samen in één rol, de technisch beheerder.

| Rol | Doet |
| --- | --- |
| **Ontwikkelaar** | Bouwt functionaliteiten bij GovChat-NL op GitHub en zet een nieuwe versie klaar als voorstel in de uitrolrepository van een organisatie. Werkt niet op haar systemen. |
| **Functioneel beheerder** | Bepaalt wat aan staat en met welke instellingen, regelt de toetsen, test en keurt goed. Beheert de inhoud in GovChat Admin. Schakelt de technisch beheerder in als er op het systeem iets nodig is. |
| **Technisch beheerder** | Zorgt voor servers, wachtwoorden en sleutels, verbindingen, back-ups en monitoring. Keurt een voorstel mee goed als het zijn systeem raakt. |
| **FG, CISO en AI-officer** | Beoordelen of een functionaliteit gebruikt mag worden, met de [toetsvragen](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/toetsvragen.md). |

## Uitrollen vanuit een eigen repository

Elke organisatie rolt GovChat-NL uit vanuit een eigen, kleine **uitrolrepository**. Daarin staat alleen configuratie: welke versie, welke functionaliteiten aan staan en met welke instellingen. Geheimen en adressen staan er niet in; die zet de technisch beheerder in `.env` op de server.

Een wijziging gaat via een pull request. Zo zet de een klaar en keurt de ander goed, en is achteraf na te gaan wat er draait, sinds wanneer en wie het heeft goedgekeurd. Met een `CODEOWNERS`-bestand vraagt een wijziging die het systeem raakt vanzelf om goedkeuring van de technisch beheerder.

Hoe dat werkt, met een voorbeeld dat je kunt overnemen: [de uitrolrepository](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/uitrolrepository.md).

## Zo komt een nieuwe functionaliteit of versie in gebruik

1. De ontwikkelaar levert de functionaliteit aan op GitHub en zet een voorstel klaar in de uitrolrepository.
2. De functioneel beheerder bepaalt wat er nodig is: toetsen, instellingen, en wat er op het systeem moet gebeuren.
3. De functioneel beheerder regelt de toetsen bij FG, CISO en AI-officer.
4. Is er op het systeem iets nodig, dan richt de technisch beheerder het in en keurt mee goed.
5. De functioneel beheerder test (later eerst op de testomgeving) en keurt het voorstel goed.
6. De technisch beheerder rolt uit volgens [bijwerken](./bijwerken) en houdt de systemen in de lucht.

*Nu* heeft een organisatie vaak één systeem. *Doel:* een testomgeving waar precies dezelfde configuratie eerst wordt uitgerold. Of de instellingen in het beheerpaneel op beide gelijk zijn, controleer je al met [instellingen vergelijken](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/instellingen-vergelijken.md).

## Versies, en wanneer je opnieuw toetst

De kern heeft een kalenderversie, `JJ.MM.patch`, met een release per kwartaal; zie [versies en releases](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/releases.md). Een functionaliteit krijgt, zodra ze een los pakket is, een eigen versie volgens [Semantic Versioning](https://semver.org/lang/nl/).

| Wijziging | Opnieuw toetsen? |
| --- | --- |
| Patch: alleen herstellingen | Nee |
| Minor: er komt iets bij of de werking verandert | Ja |
| Major: grote verandering, de uitrol verandert mee | Ja, en volg `UPGRADE.md` en de migraties |

Bij een kwartaalrelease van de kern toets je opnieuw als het wijzigingsoverzicht onder **Nieuw** of **Let op bij bijwerken** iets noemt dat een functionaliteit raakt die bij jou aan staat. De volledige uitleg staat in [hoe het werkt](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/hoe-het-werkt.md).
