---
sidebar_position: 3
title: "Governance"
---

# Governance

GovChat-NL wordt bestuurd door een **Stuurgroep** van overheidsorganisaties die actief bijdragen aan het project.

## De Stuurgroep

De Stuurgroep bestaat uit vertegenwoordigers van overheidsorganisaties (provincies en gemeenten) die actief bijdragen aan GovChat-NL. Alle actieve leden zijn gelijkwaardig in besluitvorming — er is geen hiërarchie tussen organisaties, ongeacht omvang of moment van toetreding. Elke deelnemende organisatie heeft altijd **één stem**, ongeacht het aantal vertegenwoordigers dat namens die organisatie aanwezig is.

De **Provincie Limburg** fungeert momenteel als beheerder van de centrale GitHub-organisatie en de primaire repositories. Daarnaast neemt de Provincie Limburg, als initiatiefnemer van het project, op dit moment de rol van voorzitter op zich. Deze functionele beheers- en voorzittersrol geeft geen bijzondere stem, behoudens bij stakende stemmen. De intentie is om de voorzittersrol in de toekomst periodiek te laten rouleren.

## Taken en bevoegdheden

De Stuurgroep is verantwoordelijk voor:

- Het vaststellen van de **architectuur**, inclusief de keuze voor de onderliggende open-source componenten
- Het bewaken van de **kernwaarden**
- Het beheren van de **broncode**
- Het opstellen en toetsen van **kwaliteitsnormen** voor bijdragen aan GovChat-NL
- Het besluiten over de **toe- en uittreding** van deelnemers

De reguliere, inhoudelijke samenwerking vindt plaats in periodieke overleggen. Voor haar sturende taken en besluitvorming vergadert de Stuurgroep **elke maand**.

## Wat de Stuurgroep niet doet

Om de scope helder te houden, doet de Stuurgroep de volgende zaken uitdrukkelijk **niet**:

| Uitgangspunt | Toelichting |
|-------------|-------------|
| **Geen centrale hosting** | De Stuurgroep faciliteert geen centrale servers namens andere organisaties. Initiatieven vanuit de community zijn welkom. |
| **Geen keuzes opleggen** | Er worden geen verplichte leveranciers, clouddiensten of AI-modellen voorgeschreven. |
| **Geen lokale bemoeienis** | De Stuurgroep stuurt niet op de individuele inrichting, het beleid of de lokale implementaties. |
| **Geen commerciële doelen** | De community streeft geen winst of commerciële belangen na. |
| **Geen aansprakelijkheid** | Elke organisatie is zelf verantwoordelijk voor de eigen implementatie, compliancy (AVG) en beveiliging. |

## Besluitvorming

### Quorum

Om formele besluiten te mogen nemen, dient minimaal **50%** van de aangesloten organisaties aanwezig of vertegenwoordigd te zijn.

### Stemming

Beslissingen worden bij voorkeur genomen op basis van **consensus**. Als consensus niet wordt bereikt, geldt een gewone meerderheid van de aanwezige leden (één stem per organisatie).

### Stakende stemmen

Bij een gelijke stemverhouding wordt het besluit uitgesteld naar de volgende vergadering. Als de stemmen in het daaropvolgende overleg over hetzelfde onderwerp opnieuw staken, telt de stem van de actuele voorzitter dubbel om de impasse te doorbreken.

## Toetreding, uittreding en inactiviteit

### Profiel

Deelname aan de Stuurgroep is uitsluitend voorbehouden aan **overheidsorganisaties en semioverheden**. Commerciële partijen zijn uitgesloten van deelname om belangenverstrengeling te voorkomen. Deelnemende organisaties worden uitsluitend vertegenwoordigd door interne medewerkers — externe consultants, inhuurkrachten en gedetacheerden zijn uitgesloten.

### Toetreding

Een organisatie kan toetreden door:

1. Dit kenbaar te maken bij de voorzitter of een zittend stuurgroeplid
2. Aantoonbaar actief bij te dragen aan GovChat-NL
3. De [kernwaarden](wat-is-govchat-nl#kernwaarden) te onderschrijven

Toelating wordt bekrachtigd in het eerstvolgende overleg en vereist een **2/3e meerderheid** van de aanwezige leden.

### Uittreding

Deelname is volledig vrijwillig. Een organisatie kan haar rol op elk moment beëindigen door dit aan de voorzitter door te geven.

### Inactiviteit

Een lid dat drie opeenvolgende overleggen afwezig is zonder bericht, wordt aangesproken. Bij aanhoudende inactiviteit kan het lidmaatschap worden opgeschort op basis van een 2/3e meerderheidsbesluit.

### Bredere community

Commerciële partijen en externe krachten zijn wel van harte welkom in de bredere GovChat-NL community en als bijdragers aan de code.

## Samenstelling Stuurgroep

De onderstaande overheidsorganisaties vormen per **12 mei 2026** de Stuurgroep van GovChat-NL:

| Overheidsorganisatie | Datum toetreding |
|---------------------|-----------------|
| Provincie Flevoland | 12 mei 2026 |
| Provincie Gelderland | 12 mei 2026 |
| Provincie Limburg | 12 mei 2026 |
| Provincie Overijssel | 12 mei 2026 |
| Provincie Utrecht | 12 mei 2026 |
| Provincie Zuid-Holland | 12 mei 2026 |
| Gemeente Meierijstad | 12 mei 2026 |
| Gemeente Nijmegen | 12 mei 2026 |

## GitHub-toegang voor stuurgroepleden

De broncode en documentatie van GovChat-NL worden beheerd via de GitHub-organisatie [**GovChat-NL**](https://github.com/GovChat-NL).

### Toegang aanvragen

1. Maak een [GitHub-account](https://github.com/signup) aan (als je die nog niet hebt)
2. Geef je GitHub-gebruikersnaam door aan de beheerder van de GitHub-organisatie (momenteel Provincie Limburg)
3. Je ontvangt een uitnodiging per e-mail om lid te worden van de organisatie

### Repositories

| Repository | Inhoud |
|-----------|--------|
| [GovChat-NL](https://github.com/GovChat-NL/GovChat-NL) | Hoofdrepository met de huidige LibreChat-stack |
| [GovChat-NL.github.io](https://github.com/GovChat-NL/GovChat-NL.github.io) | Deze documentatiesite |
| [GovChat-NL-legacy](https://github.com/GovChat-NL/GovChat-NL-legacy) | Voormalige OpenWebUI-stack; uitsluitend legacy/historisch |
| [n8n-openai-bridge](https://github.com/GovChat-NL/n8n-openai-bridge) | OpenAI-compatibele bridge en live tool-eventproducer |

### Bijdragen via GitHub

Je hoeft geen lid van de stuurgroep te zijn om bij te dragen. Iedereen kan issues aanmaken en pull requests indienen, ook leveranciers en externe ontwikkelaars. Wie bijdraagt, volgt de werkregels in de [hoofdrepository](https://github.com/GovChat-NL/GovChat-NL/blob/dev/CONTRIBUTING.md).

## Ontwikkeling: rollen en maintainers

De stuurgroep bepaalt de koers. De dagelijkse ontwikkeling ligt bij de **maintainers**. Dat staat uitgewerkt in [GOVERNANCE.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/GOVERNANCE.md) in de hoofdrepository. Waar dat document en deze pagina elkaar tegenspreken, geldt deze pagina.

| Rol | Wat je doet |
|-----|-------------|
| **Gebruiker** | GovChat-NL installeren of gebruiken, vragen stellen, fouten en wensen melden |
| **Bijdrager** | Werk aanbieden via een pull request, of pull requests beoordelen |
| **Maintainer** | Pull requests beoordelen en samenvoegen voor een onderdeel, releases uitbrengen, nieuwe bijdragers helpen |

De maintainers zijn nu Jeannot Damoiseaux (Provincie Limburg), Kevin van Dinther (Gemeente Meierijstad) en Marjolein van Erp (Gemeente Meierijstad). Welke organisatie welk onderdeel onderhoudt, staat in [MAINTAINERS.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/MAINTAINERS.md). Een bijdrager wordt maintainer na minstens drie maanden regelmatig bijdragen, op voordracht van een maintainer en als de andere maintainers binnen twee weken geen bezwaar maken. Een maintainer werkt bij of namens een organisatie in de stuurgroep.

Elke wijziging wordt beoordeeld door een maintainer die het werk niet zelf schreef. Niemand voegt eigen werk samen zonder review.

## Grote wijzigingen: eerst een RFC

Een grote wijziging bespreken we eerst, voordat iemand er veel werk in steekt. Dat gaat met een RFC (*request for comments*): een issue in de hoofdrepository met het formulier *Een grote wijziging voorstellen (RFC)*. Een RFC is nodig bij een nieuw onderdeel in de stack, een wijziging waarvoor beheerders bij het bijwerken iets moeten doen, een wijziging in hoe gegevens, aanmelden of geheimen werken, een andere licentie of een andere werkwijze.

Het voorstel staat minstens twee weken open voor reacties. Daarna besluiten de maintainers. Raakt het voorstel de architectuur of de kernwaarden, dan beslist de stuurgroep.

## Roadmapoverleg

Elk kwartaal is er een openbaar online roadmapoverleg, in de maand vóór een release: februari, mei, augustus en november. In die maanden is het roadmapoverleg het openbare deel van het maandelijkse stuurgroepoverleg. Alle deelnemende organisaties zijn welkom, en ook andere gebruikers en bijdragers.

- De agenda staat twee weken vooraf in een issue met het label `roadmapoverleg`.
- We kijken naar wat in het vorige kwartaal klaar is gekomen, bespreken open RFC's en kiezen wat op de [roadmap](roadmap) naar *Nu* en *Hierna* gaat.
- De notulen komen binnen twee weken op deze website, zonder persoonsgegevens: alleen organisaties en besluiten.

Besluiten die bij de stuurgroep liggen, worden in het roadmapoverleg voorbereid en daarna in een stuurgroepvergadering genomen.

## Samenwerken tussen organisaties

- **Kosten.** Elke organisatie betaalt haar eigen inzet. Gezamenlijke kosten verdelen de organisaties per geval, met een besluit van de stuurgroep.
- **Eigendom.** Alle bijdragen vallen onder de [EUPL-1.2](licenties). Geen organisatie krijgt exclusieve rechten.
- **Doorgaan als een organisatie stopt.** Geen onderdeel mag van één organisatie afhangen. We streven naar minstens twee maintainers per onderdeel en minstens twee beheerders van de GitHub-organisatie, van verschillende organisaties.
- **Een neutrale beheerder.** De stuurgroep verkent of de [Foundation for Public Code](https://publiccode.net/) het rentmeesterschap van GovChat-NL kan doen.

## Wijzigingen

Dit governance-document vormt het fundament van de samenwerking. Wijzigingen vereisen goedkeuring van minimaal een **2/3e meerderheid** van de aanwezige leden, met inachtneming van het quorum. Goedgekeurde wijzigingen worden vastgelegd in de notulen en resulteren in een nieuwe versie met bijgewerkt versienummer.
