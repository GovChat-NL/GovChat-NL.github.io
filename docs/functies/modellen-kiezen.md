---
sidebar_position: 8
title: "Modellen kiezen"
description: "Welk taalmodel zet je achter GovChat-NL? Waar je actuele vergelijkingen vindt, ook tussen open en gesloten modellen, en waar die vergelijkingen niets over zeggen."
---

# Modellen kiezen

GovChat-NL levert zelf geen taalmodel. De organisatie kiest welk model erachter zit. Deze pagina helpt bij die keuze: waar je actuele vergelijkingen van taalmodellen vindt, en waar je daarnaast op moet letten.

## Hoe werkt de keuze in GovChat-NL?

Alle verzoeken naar taalmodellen lopen via LiteLLM, een tussenlaag die veel aanbieders en modellen op dezelfde manier aanspreekt. Daardoor kan de beheerder van model wisselen zonder dat de rest van GovChat-NL verandert.

Gebruikers zien in de chat drie keuzes: **Luna**, **Terra** en **Sol** (zie [een model kiezen](./in-de-chat#een-model-kiezen)). De beheerder bepaalt in het beheerpaneel welk model achter elke naam zit. Je kunt dus bijvoorbeeld een snel en goedkoop model achter Luna zetten en een zwaarder model achter Sol.

Weten gebruikers niet welk model bij hun vraag past, dan kan de beheerder de keuze **Auto** aanzetten. GovChat-NL kiest dan per vraag: een licht model voor een korte vraag, een zwaarder model voor schrijfwerk, lange teksten, bijlagen en analyses. Dat gaat met vaste regels op kenmerken van het gesprek, zoals de lengte en bepaalde woorden, en dus zonder extra taalmodel. Auto kiest alleen uit de modellen die de beheerder toestaat en staat standaard uit. Stelt de beheerder in de ontwikkelversie een limiet per model in en heeft een gebruiker die bereikt, dan neemt Auto een model waar nog ruimte is.

De standaardinstellingen in de repository gaan uit van modellen via Azure OpenAI. Een ander model, ook een open model dat je zelf draait, sluit je aan via de configuratie van LiteLLM. Test zo'n model wel eerst met je eigen vragen, want niet elk model gaat even goed om met de hulpmiddelen van de assistent.

## Als een model niet reageert

Valt de aanbieder uit of bereikt een model zijn limiet, dan kan LiteLLM uitwijken naar een ander model dat je vooraf kiest. Standaard staat dat uit. Kies voor het uitwijkmodel bij voorkeur hetzelfde model bij dezelfde aanbieder, in dezelfde regio maar met een eigen quotum, zodat dezelfde afspraken over gegevens gelden. Zie [uitwijkmodel](./beheer#uitwijkmodel).

## Open of gesloten?

- **Gesloten modellen** (zoals die van OpenAI, Anthropic en Google) gebruik je via een clouddienst van de aanbieder. Je maakt afspraken over waar de gegevens worden verwerkt en wat er wordt bewaard.
- **Open modellen** (open weights, zoals die van Mistral, Meta, Alibaba of DeepSeek) kun je ook op eigen servers of bij een Europese hostingpartij draaien. Dan verlaten de gegevens je eigen omgeving niet. Daar staat tegenover dat je zelf rekenkracht (GPU's) moet regelen en beheren.

Het verschil in kwaliteit tussen de beste open en gesloten modellen is de afgelopen jaren kleiner geworden. Hoe groot het nu is, verandert snel. Kijk daarom in de live overzichten hieronder in plaats van op een vaste lijst.

## Live overzichten

Deze overzichten worden door anderen bijgehouden en regelmatig ververst. GovChat-NL heeft er geen invloed op.

| Overzicht | Wat je er ziet | Open tegenover gesloten |
|---|---|---|
| [Artificial Analysis](https://artificialanalysis.ai/models) | Kwaliteitsscore, snelheid en prijs per model, op basis van eigen metingen | Aparte weergave voor [open modellen](https://artificialanalysis.ai/models/open-source) en een [verloop door de tijd](https://artificialanalysis.ai/trends) |
| [Arena](https://arena.ai/leaderboard/text) (voorheen LMArena) | Ranglijst op basis van blinde vergelijkingen door gebruikers: welk antwoord vinden mensen beter? | Filter op licentie |
| [EuroEval, Nederlands](https://euroeval.com/leaderboards/dutch) | Hoe goed modellen Nederlandse taken doen, zoals samenvatten, vragen beantwoorden en kennis | Open en gesloten modellen in één lijst |

Voor Nederlandse taal zijn er ook de onderzoeksbenchmark [DUMB](https://github.com/wietsedv/dumb) en een [overzicht van Nederlandse benchmarks](https://cedanl.github.io/AI-Alignment/Dutch_Benchmarks.html).

## Waar zeggen benchmarks niets over?

Een hoge score is een aanwijzing, geen garantie. Benchmarks meten vooral algemene taken in het Engels. Ze zeggen niets over:

- **waar je gegevens heen gaan** en wat de aanbieder bewaart;
- **de afspraken** die je met een aanbieder kunt maken, zoals een verwerkersovereenkomst;
- **de kosten** bij jouw gebruik, en of het model beschikbaar is in een Europees datacentrum;
- **hoe goed het model werkt met de hulpmiddelen van GovChat-NL**, zoals zoeken in documenten of het maken van een grafiek;
- **jouw eigen soort vragen**, zoals Nederlandse beleidsteksten of ambtelijke taal.

Probeer een kandidaat-model daarom eerst een tijd uit met een kleine groep gebruikers, bijvoorbeeld achter de keuze Sol, en vraag hun oordeel via de [waardering in het beheerpaneel](./beheer). Neem de keuze mee in de beoordeling van privacy en beveiliging, zie [voor wie beslist](./voor-beslissers#waar-gaan-gegevens-heen).
