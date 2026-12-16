---
sidebar_position: 4
title: "Beheer"
description: "Hoe beheerders GovChat-NL instellen: omgevingsvariabelen, het beheerpaneel, mededelingen en de statuspagina."
---

# Beheer

GovChat-NL draait in de eigen omgeving van de organisatie. Een beheerder bepaalt daar welke modellen, apps en bronnen gebruikers zien, en hoe lang gegevens bewaard blijven.

De statussen (Beschikbaar, Ontwikkelversie, In review) staan uitgelegd in het [overzicht](./overzicht#wat-betekenen-de-statussen).

Voor technisch en functioneel beheerders staat alles bij elkaar in de sectie **Beheer**: [hoe het werkt](../beheer/hoe-het-werkt), [het beheerpaneel scherm voor scherm](../beheer/beheerpaneel), [alle omgevingsvariabelen](../beheer/omgevingsvariabelen), [deploymentopties](../beheer/deployment) en [bijwerken](../beheer/bijwerken).

## Twee plekken om iets in te stellen

Bijna elke instelling staat op twee plekken:

1. **Omgevingsvariabelen**, in het bestand `.env` op de server. Dit is de standaard van de installatie.
2. **Het beheerpaneel** (GovChat Admin). Wat een beheerder daar opslaat, gaat vóór de omgevingsvariabele en werkt meestal direct, zonder herstart.

De volgorde is: eerst het beheerpaneel, dan de omgevingsvariabele, dan de standaard van GovChat-NL. Het paneel laat per instelling zien waar de huidige waarde vandaan komt, en met één knop valt een instelling terug op de waarde van de server.

Adressen en sleutels van de taalmodellen en de achterliggende diensten staan alleen in `.env`, en nooit in de repository. Eén uitzondering: bij een app in het appmenu vult de beheerder in het paneel zelf het adres in, en zo nodig een token.

## Het beheerpaneel

*Status: Beschikbaar.*

In het beheerpaneel stelt de beheerder de assistent, de apps in het appmenu, de handleiding, de kennisbank en de apps Transcriptie, Vertaler en Office-documenten in.

### Indeling

![Het overzicht van het beheerpaneel](/img/functies/beheer-overzicht.png)

In de nieuwe indeling begint het paneel met een overzicht met de status per onderdeel. Elke pagina heeft dezelfde zijbalk, in drie groepen:

| Groep | Pagina | Wat stel je er in |
| --- | --- | --- |
| Assistent | Assistent en modellen | Naam in de chat, modelkeuze, de vaste instructie voor de assistent, limieten en de hulpmiddelen in de chat |
| Assistent | Apps | De apps in het appmenu |
| Assistent | Handleiding | De handleiding en transparantieverklaring voor gebruikers |
| Kennis en bronnen | Documenten | De kennisbank en de bronnen in de chat |
| Kennis en bronnen | Overheidscrawler | Welke openbare overheidswebsites automatisch worden ingelezen, hoe vaak, en handmatig starten |
| Kennis en bronnen | Ingesthistorie | Overzicht van wat er 's nachts aan bronnen is verwerkt |
| Kennis en bronnen | Beleidskompas | Stappen, documenten, versies en publicatie |
| Toepassingen | Transcriptie | Bewaartermijn, live opnemen en sjablonen |
| Toepassingen | Vertaler | Talen, standaardkeuzes en bewaartermijn |
| Toepassingen | Office-documenten | Word, PowerPoint en Excel, met sjablonen |

Het paneel is alleen bereikbaar voor beheerders. Het is geen onderdeel van de chat en heeft een eigen aanmelding met één beheerderswachtwoord.

## Mededelingen aan gebruikers

*Status: Beschikbaar.*

Een beheerder toont een korte mededeling aan alle gebruikers, bijvoorbeeld bij gepland onderhoud of een storing. De mededeling staat als smalle balk boven de chat, het appmenu, de apps en de inlogpagina. Er zijn drie soorten: mededeling, let op en storing.

![Een mededeling over onderhoud boven de chat](/img/functies/mededeling.png)

## Statuspagina

*Status: Beschikbaar.*

De statuspagina laat zien of de onderdelen waar GovChat-NL op draait bereikbaar zijn: de chat, de taalmodellen, de workflows, de documentverwerking en de kennisbank. Het is de eerste plek om te kijken als een gebruiker meldt dat iets niet werkt.

![De statuspagina met alle onderdelen in orde](/img/functies/statuspagina.png)

## Wijzigingslogboek

*Status: Beschikbaar.*

Het beheerpaneel houdt een logboek bij van aanmeldingen, mislukte aanmeldingen en elke wijziging. Per regel staan het tijdstip, wat er gebeurde, of het gelukt is, een korte sessiecode en het IP-adres. De inhoud van een wijziging staat er niet in: geen prompts, teksten of wachtwoorden. Het logboek staat in het beheerpaneel onder **Logboek**, met een filter. Zie [wijzigingslogboek](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/wijzigingslogboek.md).

Alle beheerders melden aan met hetzelfde wachtwoord. Het logboek laat dus zien wát er gebeurde, maar niet welke persoon het deed. Wie dat wil weten, zet een aanmelding per persoon (SSO) voor de beheeringang.

## Instellingen vergelijken tussen servers

*Status: Beschikbaar.*

Heeft de organisatie een test- en een productieserver, dan wil je weten of de instellingen gelijk zijn. Een opdracht op de server maakt per onderdeel van het beheerpaneel een controlegetal, zonder geheimen en persoonsgegevens. Een tweede opdracht vergelijkt dat met de export van een andere server en laat zien welke onderdelen verschillen. Overzetten gebeurt nog met de hand. Zie [instellingen vergelijken](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/instellingen-vergelijken.md).

## Huisstijl en teksten

*Status: Beschikbaar.*

- **Naam, logo en huisstijl.** De naam van de assistent en de logo's zijn instelbaar, en er zijn drie huisstijlopties. Zie [branding](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/BRANDING.md).
- **Handleiding.** Gebruikers openen een ingebouwde handleiding. De beheerder past de tekst aan de eigen organisatie aan. Zie ook [AI-geletterdheid](../ai-geletterdheid).
- **Waarschuwing onder de chat.** De tekst dat de assistent fouten kan maken is aan te passen.

## Gegevens en bewaartermijnen

Elke app bewaart het werk standaard alleen voor de gebruiker zelf, en verwijdert het na een instelbare termijn. In Transcriptie kan de gebruiker een transcriptie alleen-lezen delen. De beheerder ziet de inhoud niet in het paneel. Wie de server beheert, kan technisch wel bij de opslag; regel dat in de eigen autorisaties. De standaardtermijnen:

| App | Standaard bewaartermijn |
| --- | --- |
| Transcriptie | 30 dagen. Audio wordt niet blijvend bewaard. |
| Vertaler | 30 dagen, hooguit 50 vertalingen per gebruiker |
| Anonimiseren | 14 dagen |

Tekst die naar een taalmodel gaat, loopt via LiteLLM naar de aanbieder die de organisatie zelf heeft gekozen. De afspraken met die aanbieder over logboeken en bewaartermijnen regelt de organisatie zelf.

## Installeren en bijwerken

- [Snelle start](../handleidingen/librechat-pre-release): de stack starten met Docker Compose.
- [Omgevingsvariabelen](../beheer/omgevingsvariabelen): de configuratiereferentie.
- [Deployment](../handleidingen/deployment/overzicht): overwegingen voor productie.
- [SSO-configuratie](../handleidingen/sso-configuratie): aanmelden met Microsoft Entra ID.
- [Bijwerken](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/bijwerken.md): een nieuwe versie uitrollen, stap voor stap. Handelingen die bij een nieuwe versie nodig zijn, staan als script in de map `migraties` en draaien met `make migraties`.
- [Serverspecifieke instellingen](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/serverspecifieke-instellingen.md): eigen Compose-instellingen van een server staan op één vaste plek, zodat ze een update overleven.
