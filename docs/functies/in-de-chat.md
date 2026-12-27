---
sidebar_position: 2
title: "In de chat"
description: "Wat de assistent in de chat kan: modelkeuze, grafieken, procesdiagrammen, Office-documenten en klikbare bronnen."
---

# In de chat

De chat is het hart van GovChat-NL. Gebruikers praten met één assistent. Die kiest zelf welke hulpmiddelen hij nodig heeft, en de gebruiker ziet in de chat welk hulpmiddel er draait. Een beheerder zet de hulpmiddelen aan of uit.

De statussen (Beschikbaar, Ontwikkelversie, In review) staan uitgelegd in het [overzicht](./overzicht#wat-betekenen-de-statussen).

## Een model kiezen

*Status: Beschikbaar.*

Gebruikers kiezen tussen drie modellen: **Luna** (snel en zuinig), **Terra** (gebalanceerd) en **Sol** (het krachtigst, iets trager). Ze praten steeds met dezelfde assistent; alleen het taalmodel erachter verschilt. De beheerder bepaalt welk model achter elke naam zit en kan de namen aanpassen.

![De modelkiezer met Luna, Terra en Sol](/img/functies/modelkeuze.png)

De beheerder kan daar een vierde keuze aan toevoegen: **Auto**. Dan kiest GovChat-NL per vraag zelf het model dat past, licht voor een korte vraag en zwaarder voor schrijfwerk of een analyse. Binnen een gesprek stapt Auto alleen over naar een zwaarder model, niet terug. Onder het antwoord staat welk model Auto koos. Zelf een model kiezen blijft mogelijk. Auto staat standaard uit.

Welk model je kiest en waar je live vergelijkingen vindt: [modellen kiezen](./modellen-kiezen). Technische uitleg: [modelkeuze](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/orchestrator-model-choice.md).

## Grafieken en kerncijfers

*Status: Beschikbaar.*

De assistent brengt cijfers in beeld als staaf-, balk-, lijn-, vlak-, cirkel- of ringdiagram, of als een blok met kerncijfers. Onder de grafiek kan de gebruiker de cijfers als tabel bekijken en de grafiek downloaden als afbeelding of als cijferbestand.

![Kerncijfers en een ringdiagram in de chat](/img/functies/grafiek-kerncijfers.png)

De chat tekent de grafiek zelf, in de browser. Het taalmodel levert alleen het type, de teksten en de getallen. Er wordt geen code van het model uitgevoerd en er gaan geen cijfers naar een externe dienst.

Technische uitleg: [grafieken in de chat](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/grafieken-in-de-chat.md).

## Procesdiagrammen en beslisbomen

*Status: Beschikbaar.*

Beschrijf een proces of procedure, en de assistent tekent het als stroomschema of beslisboom. De gebruiker kan de stappen als lijst bekijken, het diagram als tekst kopiëren en het downloaden als afbeelding.

![Een procesdiagram in de chat](/img/functies/procesdiagram.png)

Ook hier levert het model alleen de stappen en de pijlen. De browser rekent de indeling uit en tekent het diagram.

Technische uitleg: [procesdiagrammen in de chat](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/procesdiagrammen-in-de-chat.md).

## Word, PowerPoint en Excel laten maken

*Status: Beschikbaar.*

Op verzoek maakt de assistent een Word-document, een PowerPoint-presentatie of een Excel-werkmap. Het bestand verschijnt als kaart in het gesprek, met een voorbeeld van de inhoud en een downloadknop.

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>
  <TabItem value="word" label="Word" default>
    ![Voorbeeld van een Word-document in de chat](/img/functies/office-word.png)
  </TabItem>
  <TabItem value="powerpoint" label="PowerPoint">
    ![Voorbeeld van een presentatie in de chat](/img/functies/office-powerpoint.png)
  </TabItem>
  <TabItem value="excel" label="Excel">
    ![Voorbeeld van een werkmap in de chat](/img/functies/office-excel.png)
  </TabItem>
</Tabs>

- **Huisstijl.** Beheerders voegen eigen sjablonen toe en bepalen per bestandstype of een sjabloon optioneel of verplicht is.
- **Presentaties.** Elke kop in de tekst begint een nieuwe dia. Een lange lijst loopt door op een vervolgdia.
- **Werkmappen.** Elke tabel wordt een werkblad. Getallen, bedragen, percentages en datums worden echte waarden, zodat je ermee kunt rekenen en sorteren.
- **Een eigen bestand aanpassen** (Ontwikkelversie). De assistent kan ook een geüpload Word-, PowerPoint- of Excel-bestand gericht aanpassen, bijvoorbeeld een alinea herschrijven, een dia toevoegen of cellen invullen. Wat niet verandert, zoals opmaak, kop- en voettekst en afbeeldingen, blijft precies staan. Het resultaat is een nieuw bestand; het origineel blijft ongewijzigd. De beheerder kan dit per bestandstype uitzetten.

Technische uitleg: [Office-documenten laten maken](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/office-documenten.md).

## Klikbare bronnen uit de kennisbank

*Status: Beschikbaar.*

Haalt de assistent een document uit de kennisbank van de organisatie aan, dan staat die bron als kaartje in het antwoord. Een klik opent een leespaneel naast het gesprek, met het PDF-bestand en de aangehaalde passage gemarkeerd. Zo controleert de gebruiker in één klik of het antwoord klopt met de bron.

![Het leespaneel met de aangehaalde passage](/img/functies/kennisbank-bron.png)

Technische uitleg: [klikbare bronnen](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/kennisbank-bronnen-in-chat.md).

## Documenten als bijlage

*Status: Beschikbaar.*

Een gebruiker voegt een PDF of een ander document toe aan een bericht en stelt er vragen over. De tekst wordt binnen de eigen omgeving uitgelezen. De assistent krijgt die tekst erbij, tot een maximale lengte.

Technische uitleg: [documenten in de chat](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/chat-document-context.md).

### Gescande documenten

Een scan heeft geen tekstlaag. Standaard leest Tesseract zo'n pagina op de eigen server (tekstherkenning of OCR). Dat gaat goed bij nette, rechte scans van getypte tekst, maar minder bij vage kopieën, tabellen, stempels en handschrift. De beheerder kan daarom een OCR-model via LiteLLM aansluiten, zoals Azure Document Intelligence of Mistral OCR. Tesseract blijft dan de terugval. Dit staat standaard uit, want een document met scans verlaat dan de eigen server. Het geldt ook voor uploads in de Versimpelaar, de Vertaler en bij Transcriptie.

In de ontwikkelversie beschrijft een visionmodel ook grafieken en afbeeldingen in een PDF, met het paginanummer erbij. Dat staat standaard aan en gebruikt het visionmodel van de assistent. De beschrijving staat onder de documenttekst, met de waarschuwing dat belangrijke getallen in het origineel gecontroleerd moeten worden. De beheerder kan het uitzetten.

Om de kwaliteit van OCR-modellen te vergelijken zijn er openbare benchmarks:

- [OmniDocBench](https://github.com/opendatalab/OmniDocBench): de meest gebruikte benchmark voor het lezen van documenten, met tekst, tabellen, formules en leesvolgorde. Scores per model staan onder meer op [llm-stats](https://llm-stats.com/benchmarks/omnidocbench).
- [IDP Leaderboard](https://benchmarking.nanonets.com/): zet OCR- en visionmodellen naast elkaar op meerdere benchmarks, waaronder OmniDocBench en olmOCR-Bench.
- [olmOCR-Bench](https://github.com/allenai/olmocr): gericht op lastige PDF's, zoals oude scans, kleine letters en tabellen.

Geen van deze benchmarks test op Nederlandse overheidsdocumenten. Een kleine eigen testset met scans die typisch zijn voor je organisatie, zonder persoonsgegevens, zegt uiteindelijk het meest.

Technische uitleg: [tekstherkenning in documentuploads](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/tekstherkenning.md).

## Kleine hulpmiddelen

*Status: Beschikbaar.*

De assistent heeft een rekenmachine, het nieuws van NOS en L1 per categorie, feestdagen, en rekenen met datums en tijdzones. Elk hulpmiddel is apart aan of uit te zetten.

Technische uitleg: [hulpmiddelen van de assistent](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/orchestrator-utility-tools.md).

## Spraak

*Status: Beschikbaar.*

Met de microfoonknop dicteert de gebruiker een bericht. De herkenning staat standaard op Nederlands; de beheerder kan een andere standaardtaal kiezen. Voor het opnemen van een hele vergadering is er de app [Transcriptie](../apps/live-transcriptie).

## Een gesprek bewaren voor het archief

In de ontwikkelversie staat bovenaan een gesprek de knop **Bewaar voor archief**. Die geeft een zip met het gesprek als tekst, de metagegevens volgens de standaard MDTO van het Nationaal Archief en een korte uitleg. De gebruiker legt dat bestand vast in het eigen documentmanagementsysteem. De beheerder kan de knop uitzetten. Zie [de Archiefwet](./beheer#de-archiefwet).

## Hulpmiddelen combineren in één bericht

*Status: Beschikbaar.*

De assistent kan in één bericht meerdere hulpmiddelen na elkaar gebruiken, waarbij de uitkomst van het ene de invoer is van het volgende. Een gebruiker vraagt bijvoorbeeld om cijfers uit een bron, een grafiek daarvan en een Word-document met de uitkomst. De beheerder stelt in hoeveel stappen de assistent per bericht mag zetten.

Daarbij hoort een tweede verbetering, die in de ontwikkelversie zit: een hulpmiddel dat cijfers ophaalt, bewaart de volledige tabel tijdelijk op de server. De grafiek of de werkmap leest de cijfers daar rechtstreeks uit, zodat het taalmodel ze niet hoeft over te typen.

## Feedback en ideeën

*Status: Ontwikkelversie. Staat standaard uit.*

Met een duim omhoog of omlaag zegt een gebruiker iets over één antwoord. Wat hij mist, wat niet werkt of welke app zijn werk makkelijker zou maken, past daar niet in. Met **Feedback en ideeën** stuurt hij dat in een kort formulier naar de beheerders. Het formulier opent met een knop in de kopregel van de chat, of met de regel *Mis je een app? Deel je idee* in het appmenu.

![Het formulier Feedback en ideeën in de chat](/img/functies/feedback-en-ideeen.png)

- De gebruiker kiest een soort: een idee voor een app of functie, er werkt iets niet goed, een compliment of iets anders.
- Naam en e-mailadres gaan alleen mee als de gebruiker aanvinkt dat beheerders contact mogen opnemen. Het gesprek wordt niet meegestuurd.
- Beheerders lezen de berichten onder **Inzicht → Feedback en ideeën**, zetten er een status en een notitie bij en downloaden de lijst als CSV.
- Berichten verlopen na een instelbare bewaartermijn en tellen mee bij AVG-verzoeken. Ze gaan niet naar een taalmodel.

De beheerder zet het aan onderaan **Inzicht → Feedback en ideeën** of met `GOVCHAT_FEEDBACK_FORM_ENABLED`.

Technische uitleg: [feedback en ideeën](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/feedback-en-ideeen.md).

## Feedback voorstellen als een antwoord niet goed ging

*Status: Ontwikkelversie. Staat standaard uit.*

Een duim omlaag kost één klik, maar een toelichting schrijft bijna niemand. Soms blijkt uit het gesprek al dat een antwoord niet goed was: de gebruiker verbetert de assistent (*nee, ik bedoelde…*), stelt dezelfde vraag opnieuw of reageert geïrriteerd. Of de assistent zegt zelf dat hij het niet weet. Dan verschijnt onder dat antwoord een rustige kaart met een voorgestelde duim omlaag, een reden en een korte toelichting. De gebruiker kan de tekst aanpassen, verzenden of wegklikken.

![Een voorgestelde feedback onder een antwoord dat niet aansloot](/img/functies/feedbacksuggestie.png)

- Er wordt niets verzonden zonder klik op *Feedback verzenden*.
- De herkenning gebruikt eenvoudige regels in de browser, zonder taalmodel. De voorgestelde toelichting bevat geen tekst uit het gesprek.
- Hooguit één kaart per gesprek (instelbaar), en na wegklikken geen nieuwe.
- De verzonden feedback is een gewone waardering en telt mee onder **Inzicht → Waardering** in het beheerpaneel.

De beheerder zet het aan onderaan **Inzicht → Waardering** of met `GOVCHAT_FEEDBACK_SUGGESTIONS_ENABLED`.

Technische uitleg: [feedback voorstellen](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/feedbacksuggesties.md).

## Wat de assistent bewust niet doet

- Hij voert geen code van het taalmodel uit. Grafieken, diagrammen en bestanden worden gebouwd door code uit de repository, op basis van gegevens die eerst worden gecontroleerd.
- Hij behandelt de inhoud van documenten en bronnen als gegevens en niet als opdracht.
- Onder de chatinvoer staat een waarschuwing dat de assistent fouten kan maken. De beheerder kan die tekst aanpassen.
