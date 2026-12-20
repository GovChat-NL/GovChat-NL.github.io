---
title: "Handleiding en rondleiding"
sidebar_position: 5
description: "De ingebouwde handleiding, de rondleiding voor nieuwe gebruikers met controlevragen over werken met AI, en wat er nieuw komt: Wat is er nieuw en een vernieuwd startscherm."
---

# Handleiding en rondleiding

GovChat-NL helpt medewerkers op weg met twee onderdelen: een **handleiding** die in de chat zelf zit, en een **rondleiding** die nieuwe gebruikers langs de belangrijkste knoppen leidt. Beide past de beheerder aan de eigen organisatie aan. Samen dragen ze bij aan de AI-geletterdheid die de AI-verordening van organisaties vraagt; zie [AI-geletterdheid](../ai-geletterdheid).

## De handleiding

*Status: Beschikbaar. Staat standaard uit; de beheerder zet hem aan en publiceert hem.*

De medewerker opent de handleiding met de knop **Handleiding** onder het invoerveld, of op een telefoon met de knop rechtsonder. Links staat de inhoudsopgave, rechts het onderwerp. De handleiding is te doorzoeken, af te drukken of op te slaan als PDF, en toont onder **Beschikbare tools** welke hulpmiddelen er op deze server aan staan.

![De ingebouwde handleiding met de inhoudsopgave en het onderwerp Wat is GovChat-NL?](/img/functies/handleiding.png)

- **Vragen aan de assistent.** Onder elk onderwerp kan de medewerker een vraag stellen. De assistent beantwoordt die met de handleiding als bron en verwijst naar het onderwerp waar het antwoord staat.
- **Alleen wat voor de medewerker geldt.** Onderwerpen over een functie die uit staat of die de medewerker niet mag gebruiken, verschijnen niet.
- **Hulp bij foutmeldingen.** De handleiding heeft een deel *Problemen oplossen*, met uitleg bij de foutmeldingen die een gebruiker kan zien.
- **Aanpassen.** De beheerder past de teksten aan in het beheerpaneel onder *Handleiding*. Wijzigingen staan eerst als concept klaar en zijn pas zichtbaar na publiceren. De beheerder kan de handleiding ook bij het eerste bezoek vanzelf laten openen.

Technische uitleg: [configureerbare handleiding](https://github.com/GovChat-NL/GovChat-NL/blob/main/docs/configurable-manual.md) (Engels).

## De rondleiding voor nieuwe gebruikers

*Status: Beschikbaar.*

Wie voor het eerst in de chat komt, krijgt een korte rondleiding. De belangrijkste knoppen worden één voor één uitgelicht met een korte uitleg, de rest van het scherm is gedimd. De rondleiding gaat langs het invoerveld, bestanden toevoegen, inspreken, het model kiezen, een nieuw gesprek, eerdere gesprekken, de apps, de handleiding en het accountmenu. Een knop die de medewerker niet heeft, valt weg.

![De rondleiding licht het invoerveld uit](/img/rondleiding/rondleiding.png)

Na de laatste knop volgen vier **controlevragen over werken met AI**: hoe de assistent aan een antwoord komt, wat je doet met een stellig antwoord met een bron, hoe je omgaat met persoonsgegevens en wie verantwoordelijk is voor een tekst die je verstuurt. Bij elk antwoord staat uitleg. De vragen zijn bedoeld om te leren; overslaan blijft altijd mogelijk.

- De rondleiding verschijnt één keer vanzelf, ook niet opnieuw op een ander apparaat. Daarna start de medewerker haar zelf via het accountmenu of de handleiding.
- Komt er in een nieuwe versie een knop bij, of gaat een functie later aan voor iemand, dan ziet die gebruiker alleen die nieuwe stap, met het label **Nieuw**.
- De rondleiding werkt met het toetsenbord en een schermlezer, in licht en donker thema en op een telefoon.
- De beheerder kiest of de rondleiding vanzelf start, alleen op verzoek of helemaal niet, en of de controlevragen meedoen. Teksten en vragen past hij aan in het beheerpaneel onder *Rondleiding*.

### Rondleidingen voor het startscherm en de apps

*Status: Ontwikkelversie.*

In de ontwikkelversie krijgen ook het startscherm en de apps een eigen korte rondleiding. Die van het startscherm gaat langs het vraagveld, beginnen met een document, de apps, verder waar je was en het accountmenu. Ze eindigt met de vraag **Welke rondleidingen wil je?**: de medewerker vinkt aan voor welke apps hij later ook een rondleiding wil.

- De Vertaler, de Versimpelaar, Anonimiseren, Transcriptie en het Beleidskompas hebben elk een rondleiding van drie tot vijf stappen. Die start de eerste keer dat de app opent, behalve als de medewerker de app uitvinkte. Via de handleiding is ze altijd opnieuw te starten.
- De chat-rondleiding gaat nu ook langs de promptbibliotheek, het geheugen en de bladwijzers, als die aan staan.
- Met **Zet in het invoerveld** bij een voorbeeldvraag in *Wat is er nieuw* loopt de rondleiding gewoon door. Er wordt niets verstuurd.
- De teksten van alle schermen past de beheerder aan op de pagina *Rondleiding* van het beheerpaneel. De instelling of rondleidingen vanzelf starten geldt voor alle rondleidingen.

Technische uitleg: [rondleiding](https://github.com/GovChat-NL/GovChat-NL/blob/main/docs/rondleiding.md).

## Meer leren over AI

*Status: Beschikbaar.*

De beheerder kan een lijst links naar leeraanbod over AI instellen, bijvoorbeeld een gratis leerplatform voor de overheid. Die links verschijnen na de rondleiding en in de handleiding onder *Meer leren over AI*. Zonder links verschijnt er niets. Technische uitleg: [leeraanbod over AI](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/leeraanbod-ai.md).

## Wat is er nieuw

*Status: Beschikbaar. Staat standaard aan; de beheerder kan het uitzetten.*

Na een update ziet een gebruiker die de rondleiding al had, één keer de nieuwe functies, en alleen de functies die voor hem aan staan. Bij een nieuw hulpmiddel staat een voorbeeldvraag met de knop **Zet in het invoerveld**. De vraag komt dan in het invoerveld; de gebruiker verstuurt hem zelf. De beheerder past de teksten en voorbeeldvragen aan, of zet Wat is er nieuw uit.

<img src="/img/functies/wat-is-er-nieuw-rondleiding.png" alt="Wat is er nieuw in de rondleiding: wetten en regelingen opzoeken, met een voorbeeldvraag" width="420" />

## Een vernieuwd startscherm

*Status: Beschikbaar.*

Het startscherm heeft het logo van de organisatie, een begroeting met de voornaam en rechtsboven het accountmenu. De apps krijgen eigen iconen. Een knop onder de titel laat zien hoeveel nieuwe functies er zijn en opent **Wat is er nieuw**, met dezelfde items als de rondleiding. Een tweede blok, **Wat de assistent kan**, toont de hulpmiddelen die aan staan, elk met een voorbeeldvraag die met één klik in het vraagveld komt.

![Het vernieuwde startscherm met begroeting, vraagveld, apps en het blok Wat is er nieuw](/img/functies/startscherm-nieuw.png)

<details>
<summary>Wat is er nieuw, geopend vanaf het startscherm</summary>

![Wat is er nieuw met twee nieuwe apps](/img/functies/startscherm-wat-is-er-nieuw.png)

</details>

De schermafbeeldingen in dit deel zijn gemaakt met versie 26.12.0 en een verzonnen gebruiker.
