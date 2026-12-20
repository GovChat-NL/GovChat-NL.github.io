---
sidebar_position: 5
title: "Voor wie beslist"
description: "Wat GovChat-NL is, wat je nodig hebt, waar de kosten zitten, waar gegevens heen gaan en bij wie je terechtkunt."
---

# Voor wie beslist

Deze pagina is voor wie moet beoordelen of GovChat-NL iets is voor de eigen organisatie. Je hoeft er niet technisch voor te zijn.

## Wat is het?

GovChat-NL is een AI-chatomgeving die een overheidsorganisatie zelf beheert. Medewerkers stellen vragen aan een assistent die documenten en openbare bronnen kan raadplegen, en ze gebruiken aparte apps om bijvoorbeeld een tekst te vereenvoudigen, te vertalen of een vergadering te notuleren. Het is opgebouwd uit bestaande open-source onderdelen en wordt door overheden samen doorontwikkeld. Wat het precies kan, staat in het [overzicht van functies](./overzicht).

## Hoe ver is het?

Sinds oktober 2026 is LibreChat de basis van GovChat-NL. De versie daarvoor draaide op OpenWebUI. De [praktijkverhalen](../implementaties/provincie-limburg) op deze website gaan grotendeels over die eerdere versie.

Op 17 december 2026 kwam versie 26.12.0 uit, de eerste versie met een versienummer. Vanaf nu heeft elke release een nummer, releasenotes en een supportbeleid; zie [bijwerken en terugdraaien](../beheer/bijwerken). De meeste functies zitten in die versie; een deel zit in de ontwikkelversie of wordt nog nagekeken. Bij elke functie staat daarom een [status](./overzicht#wat-betekenen-de-statussen). De [roadmap](../visie/roadmap) laat zien wat er daarna komt.

## Wat heb je nodig?

- **Een server of cloudomgeving** waarop Docker draait, en iemand die die beheert.
- **Een taalmodel bij een aanbieder naar keuze.** GovChat-NL levert zelf geen taalmodel. De organisatie sluit er een aan en maakt daarover eigen afspraken met de aanbieder. Hoe je een model kiest, ook tussen open en gesloten modellen, staat bij [modellen kiezen](./modellen-kiezen).
- **Een manier om aan te melden.** Medewerkers melden aan met hun bestaande account via Microsoft Entra ID.
- **Een functioneel beheerder** die bepaalt welke functies aan staan, de handleiding aanpast en vragen van gebruikers opvangt.
- **Een eigen beoordeling van privacy en beveiliging**, zoals een DPIA. Zie hieronder.

## Waar zitten de kosten?

De software is gratis en open source; zie [licenties](../visie/licenties). Er is geen licentieprijs per gebruiker. Je betaalt wel voor:

- de server of cloudomgeving;
- het gebruik van taalmodellen bij de gekozen aanbieder, meestal naar verbruik;
- eigen beheer, of een partij die dat voor je doet.

Hoeveel dat is, hangt af van het aantal gebruikers, de gekozen modellen en hoe intensief ze worden gebruikt. Op deze website staan daar geen bedragen voor.

## Waar gaan gegevens heen?

- GovChat-NL draait in de omgeving van de organisatie zelf. Gesprekken, documenten en het werk in de apps staan daar.
- Wat een gebruiker typt of uploadt, gaat naar het taalmodel dat de organisatie heeft aangesloten. Staat dat model bij een externe aanbieder, dan gaat de tekst daarheen. Wat die aanbieder bewaart en logt, leg je vast in de afspraken met die aanbieder.
- Bij Transcriptie geldt hetzelfde voor de geluidsopname en het spraakmodel.
- Koppelingen met openbare bronnen, zoals CBS StatLine, sturen een zoekvraag naar die bron.
- De apps bewaren werk voor een instelbare termijn. Zie [gegevens en bewaartermijnen](./beheer#gegevens-en-bewaartermijnen).

Elke organisatie blijft zelf verantwoordelijk voor de eigen naleving van de AVG. De Provincie Limburg deelt haar [DPIA](../implementaties/provincie-limburg) voor de huidige versie met LibreChat en n8n als voorbeeld; die vervangt geen eigen beoordeling.

## En de Archiefwet?

Een gesprek met de assistent kan informatie bevatten die onder de Archiefwet valt. GovChat-NL bewaart gesprekken maar een instelbare tijd en is dus geen archief. In de ontwikkelversie bewaart een medewerker een gesprek, casus of transcriptie met één knop voor het eigen documentmanagementsysteem, met metagegevens volgens de standaard van het Nationaal Archief. Het beheerpaneel legt vast wat er na de bewaartermijn is vernietigd. Welke informatie bewaard moet blijven, blijft een afweging van de organisatie zelf. Zie [gegevens en bewaartermijnen](./beheer#de-archiefwet).

## En de AI-verordening?

De AI-verordening vraagt onder meer dat medewerkers die met AI werken daar voldoende van weten. GovChat-NL helpt daarbij met een ingebouwde handleiding die de organisatie zelf aanpast; zie [AI-geletterdheid](../ai-geletterdheid). Dat maakt een organisatie niet vanzelf conform de verordening. Voor welke taken medewerkers de assistent mogen gebruiken, en wat daarvoor nodig is, blijft een eigen afweging.

## Bij wie kun je terecht?

GovChat-NL is geen product met een leverancier, en er is geen centrale hosting. Je installeert en beheert het zelf, of met een partij die je zelf kiest. Vragen stel je aan de community via [GitHub](https://github.com/GovChat-NL/GovChat-NL). Hoe de community besluiten neemt, staat bij [governance](../visie/governance).
