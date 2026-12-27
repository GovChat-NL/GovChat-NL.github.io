---
sidebar_position: 4
title: "Beheer"
description: "Hoe beheerders GovChat-NL instellen: het beheerpaneel met alle schermen, omgevingsvariabelen, mededelingen en de statuspagina."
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

GovChat Admin is het beheerpaneel van GovChat-NL. Hier stelt een functioneel beheerder de organisatie in zonder op de server te hoeven werken: de assistent, de apps, de teksten voor gebruikers, de bronnen, en wie wat mag. Elke wijziging komt in het wijzigingslogboek. Alle schermen met hun instellingen staan op [het beheerpaneel, scherm voor scherm](../beheer/beheerpaneel).

![Het overzicht van het beheerpaneel met het blok Inrichting](/img/beheer/dashboard.png)

Het paneel begint met een **overzicht**. Bovenaan staat het blok **Inrichting**: per onderdeel, zoals de naam van de assistent, de handleiding en de rondleiding, zie je of het al is ingesteld of nog op de standaard staat, met een link naar de pagina waar je het regelt. Zo loop je voor de livegang na wat je organisatie nog moet invullen.

Elke pagina heeft dezelfde zijbalk:

| Groep | Pagina | Wat stel je er in |
| --- | --- | --- |
| | Overzicht en Status | De startpagina, en of alle onderdelen bereikbaar zijn |
| Assistent | Assistent en modellen | Naam in de chat, modelkeuze, de vaste instructie voor de assistent, limieten, het [uitwijkmodel](#uitwijkmodel) en de hulpmiddelen in de chat |
| Assistent | Apps | De apps in het appmenu en wat het startscherm toont |
| Voor gebruikers | Handleiding | De [handleiding](./handleiding-en-rondleiding#de-handleiding) en de transparantieverklaring, met concept en publicatie |
| Voor gebruikers | Rondleiding | De teksten van de [rondleiding](./handleiding-en-rondleiding#de-rondleiding-voor-nieuwe-gebruikers) en de controlevragen |
| Voor gebruikers | Mededeling | Een korte mededeling boven de chat en de apps |
| Kennis en bronnen | Documenten | De kennisbank en de bronnen in de chat |
| Kennis en bronnen | Overheidscrawler | Welke openbare overheidswebsites worden ingelezen, met voorgestelde bronnen |
| Kennis en bronnen | Ingesthistorie | Wat er 's nachts aan bronnen is verwerkt |
| Kennis en bronnen | Beleidskompas | Stappen, documenten, versies en publicatie |
| Toepassingen | Functionaliteiten | Een app of hulpmiddel met één schakelaar helemaal aan of uit |
| Toepassingen | Transcriptie, Vertaler, Anonimiseren, Alt-teksten, Office-documenten | De instellingen per app, zoals bewaartermijnen, talen en sjablonen |
| Inzicht | Waardering en Gebruik | Hoe gebruikers antwoorden waarderen, en het gebruik per maand, app en hulpmiddel. In de ontwikkelversie ook de kwaliteit van apps, de responstijd per model, een budgetmeter en hoeveel aanroepen van de hulpmiddelen van de assistent slaagden of mislukten, met de foutcodes |
| Inzicht | Foutmeldingen | Een fout opzoeken met de referentiecode die een gebruiker doorgeeft. In de ontwikkelversie ook hoe vaak elke soort fout voorkwam, per foutcode en onderdeel |
| Toegang en controle | Toegang tot apps | Per app welke groepen of gebruikers hem mogen gebruiken |
| Toegang en controle | Limieten | In de ontwikkelversie: hoeveel vragen en afbeeldingen een gebruiker of groep per dag en per maand mag gebruiken, ook per model. Groepen komen uit het inlogtoken, bijvoorbeeld van Microsoft Entra ID |
| Toegang en controle | Beheerders en rollen | Welke groepen welke beheerrol krijgen |
| Toegang en controle | AVG-verzoeken | Alle gegevens van één medewerker exporteren of verwijderen |
| Toegang en controle | Archief en bewaartermijnen (ontwikkelversie) | Hoe lang gesprekken, uploads, prompts en afbeeldingen blijven staan, de gegevens die mee gaan naar het archief, en de verantwoording van wat is vernietigd |
| Toegang en controle | Wijzigingslogboek | Aanmeldingen en elke wijziging in het paneel |
| Toegang en controle | Beveiliging (ontwikkelversie) | Mislukte aanmeldingen, actieve sessies, een controle van de instellingen en toegestane netwerken |
| Toegang en controle | Signalering (ontwikkelversie) | Meldingen per mail of webhook, het logboek naar een SIEM en de leeftijd van sleutels |
| Toegang en controle | Dashboard en maandrapport (ontwikkelversie) | Een eigen dashboard met blokken over beveiliging, gebruik en kosten, mogelijke aanvallen en een wereldbol van verbindingen, vier voorinstellingen, en een maandrapport dat je als PDF opslaat |

Het paneel is alleen bereikbaar voor beheerders en staat los van de chat. Een beheerder meldt zich aan met één beheerderswachtwoord, of met het eigen account van de organisatie, met vier rollen: volledig beheer, teksten en mededelingen, apps en toegang, en alleen lezen. Een beheerder ziet dan alleen de pagina's die bij zijn rol horen.

## Dashboard en maandrapport

*Status: Ontwikkelversie.*

Naast het overzicht heeft elke beheerder een eigen **dashboard**. Je kiest een voorinstelling (Overzicht, Cybersecurity, Gebruik of Kosten) of stelt zelf samen welke blokken je ziet, in welke volgorde en hoe groot. Een indeling kun je opslaan als standaard voor iedereen, en desgewenst vastzetten. Er zijn ook blokken voor fouten per soort en voor de geslaagde en mislukte aanroepen van de hulpmiddelen van de assistent. Het dashboard gebruikt de cijfers die het paneel al heeft; het telt alleen aantallen en foutcodes, nooit vragen of antwoorden.

Het dashboard heeft een licht en een donker thema en een stand om het schermvullend te presenteren. Met de periodekiezer kies je snel *Vandaag*, *Laatste 7 dagen*, *Vorige maand* of een eigen periode, en op de tijdlijn sleep je een periode bij elkaar. De blokken vergelijken die periode met de periode ervoor.

Het blok **Mogelijke aanvallen** herkent patronen zoals wachtwoord raden, een geslaagde aanmelding na raden, wachtwoorden proberen vanaf veel adressen, een onmogelijke reis en pieken in mislukte aanmeldingen. Bij elke vondst staat waarom het paneel hem herkent en wat je kunt doen. Het paneel blokkeert zelf niets, en het zegt eerlijk wat het niet kan zien, zoals verkeer via een VPN. Een **wereldbol** toont uit welke plaatsen verbindingen en mislukte pogingen komen: alleen plaatsen, nooit adressen.

![Het dashboard met de voorinstelling Overzicht (verzonnen gegevens)](/img/beheer/mijn-dashboard.png)

Het **maandrapport** zet gebruik, kosten per model, kwaliteit en beveiliging van één maand bij elkaar, met de verandering ten opzichte van de maand ervoor. Met "Afdrukken of opslaan als PDF" bewaar of deel je het. Het rapport bevat alleen aantallen, geen gespreksinhoud en geen namen.

De standaardvoorinstelling, het vastzetten en of het dashboard na het aanmelden opent, stel je in met `GOVCHAT_DASHBOARD_PRESET`, `GOVCHAT_DASHBOARD_LOCKED` en `GOVCHAT_DASHBOARD_HOME`, of in het paneel zelf (dat wint).

## Mededelingen aan gebruikers

*Status: Beschikbaar.*

Een beheerder toont een korte mededeling aan alle gebruikers, bijvoorbeeld bij gepland onderhoud of een storing. De mededeling staat als smalle balk boven de chat, het appmenu, de apps en de inlogpagina. Er zijn drie soorten: mededeling, let op en storing.

![Een mededeling over onderhoud boven de chat](/img/functies/mededeling.png)

## Statuspagina

*Status: Beschikbaar.*

De statuspagina laat zien of de onderdelen waar GovChat-NL op draait bereikbaar zijn: de chat, de taalmodellen, de workflows, de documentverwerking en de kennisbank. Het is de eerste plek om te kijken als een gebruiker meldt dat iets niet werkt.

![De statuspagina met alle onderdelen in orde](/img/functies/statuspagina.png)

Is er een [uitwijkmodel](#uitwijkmodel) ingesteld, dan staat er ook een regel **Uitwijkmodel**. Die staat op *Uitgeweken* als een model de afgelopen 24 uur niet reageerde of zijn limiet bereikte en LiteLLM het uitwijkmodel gebruikte, met hoe vaak en van welk naar welk model.

## Uitwijkmodel

*Status: Ontwikkelversie, optioneel.*

Reageert een taalmodel niet, of zit het aan zijn limiet, dan krijgen gebruikers normaal een foutmelding: in de chat, bij de assistent en in de apps. Met een uitwijkmodel stuurt LiteLLM het verzoek dan naar een ander model dat de organisatie vooraf heeft gekozen, zodat het werk doorgaat. Standaard staat dit uit: er gaat nooit ongemerkt een verzoek naar een ander model of een andere aanbieder.

Je kiest het uitwijkmodel per model in het beheerpaneel onder **Assistent en modellen → Uitwijkmodel**, of met de omgevingsvariabele `LITELLM_FALLBACKS`. Het paneel gaat voor. Een uitwijkmodel verwerkt dezelfde gesprekken als het hoofdmodel. Kies daarom bij voorkeur dezelfde aanbieder in dezelfde regio, en leg de keuze vast in de DPIA. Embeddings van de kennisbank, spraak en tekstherkenning wijken nooit uit. Zie [uitwijkmodel](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/uitwijkmodel.md).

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
| Alt-teksten | 7 dagen |

In de ontwikkelversie stelt de beheerder ook de termijnen van de chat zelf in, onder **Archief en bewaartermijnen**: gesprekken (standaard 30 dagen), uploads (30 dagen), opgeslagen prompts (2 jaar) en gemaakte afbeeldingen (30 dagen). Een waarde in het paneel gaat voor de waarde in `.env`.

### De Archiefwet

GovChat-NL is een werkomgeving, geen archief. Wat bewaard moet blijven, gaat naar het eigen documentmanagementsysteem (DMS). Daarvoor is er in de ontwikkelversie:

- een knop **Bewaar voor archief** bij een gesprek in de chat en een casus in Beleidskompas, en de exportkeuze **Voor het archief** in Transcriptie. Die geven een zip met het document en metagegevens volgens de standaard MDTO van het Nationaal Archief;
- een **verantwoording van vernietiging**: elke opruimronde legt vast hoeveel gesprekken, uploads, prompts en afbeeldingen zijn verwijderd, met welke termijn. De beheerder downloadt dat per maand of jaar als CSV of JSON, zonder namen of inhoud.

Welke informatie archiefwaardig is en welke selectielijst geldt, bepaalt de organisatie zelf. Meer staat in [archief en bewaartermijnen](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/archief.md) en de [toelichting op de Archiefwet](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/compliance/archiefwet.md).

Tekst die naar een taalmodel gaat, loopt via LiteLLM naar de aanbieder die de organisatie zelf heeft gekozen. De afspraken met die aanbieder over logboeken en bewaartermijnen regelt de organisatie zelf.

## Installeren en bijwerken

- [Snelle start](../handleidingen/librechat-pre-release): de stack starten met Docker Compose.
- [Omgevingsvariabelen](../beheer/omgevingsvariabelen): de configuratiereferentie.
- [Deployment](../handleidingen/deployment/overzicht): overwegingen voor productie.
- [SSO-configuratie](../handleidingen/sso-configuratie): aanmelden met Microsoft Entra ID.
- [Bijwerken](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/bijwerken.md): een nieuwe versie uitrollen, stap voor stap. Handelingen die bij een nieuwe versie nodig zijn, staan als script in de map `migraties` en draaien met `make migraties`.
- [Serverspecifieke instellingen](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/serverspecifieke-instellingen.md): eigen Compose-instellingen van een server staan op één vaste plek, zodat ze een update overleven.
