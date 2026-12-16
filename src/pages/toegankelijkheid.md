---
title: Toegankelijkheidsverklaring
description: Hoe toegankelijk de website govchat-nl.github.io is, wat we nog niet goed doen en hoe je een probleem meldt.
---

# Toegankelijkheidsverklaring

We willen dat iedereen deze website kan gebruiken, ook met een schermlezer, alleen een toetsenbord of een vergroting. Daarom houden we ons aan de [Web Content Accessibility Guidelines (WCAG) 2.1](https://www.w3.org/TR/WCAG21/) op niveau AA, de norm die ook voor websites van de Nederlandse overheid geldt.

Deze verklaring gaat over de website **govchat-nl.github.io**. Ze gaat niet over de software GovChat-NL die organisaties zelf installeren. Elke organisatie die GovChat-NL inzet, is zelf verantwoordelijk voor de toegankelijkheid van haar eigen installatie.

## Stand van zaken

**Status: eerste maatregelen genomen.** Er is nog geen volledig onderzoek door een onafhankelijke, deskundige partij gedaan. Daarom zeggen we nog niet dat de website aan WCAG 2.1 AA voldoet.

Wat we wel hebben gedaan, in december 2026:

- De belangrijkste pagina's automatisch gecontroleerd met [axe-core](https://github.com/dequelabs/axe-core) op de regels van WCAG 2.1 A en AA.
- De gevonden problemen opgelost: links in lopende tekst zijn nu onderstreept, zodat ze niet alleen aan hun kleur herkenbaar zijn, en het contrast van gekleurde code in voorbeelden is verhoogd.
- De demonstratievideo op de startpagina heeft knoppen om te pauzeren. Heb je op je apparaat "minder beweging" ingesteld, dan speelt de video niet vanzelf af en schuiven er geen blokken in beeld.
- De website is gebouwd met [Docusaurus](https://docusaurus.io/), dat koppen, landmarks, een link "Ga naar hoofdinhoud" en bediening met het toetsenbord standaard regelt. De website werkt in een lichte en een donkere weergave en volgt de instelling van je apparaat.

Een automatische controle vindt maar een deel van de mogelijke problemen. Een handmatig onderzoek met een schermlezer en alleen het toetsenbord staat nog op de planning.

## Wat we weten dat nog niet goed is

- **Video op de startpagina.** De demonstratievideo heeft geen geluid en geen ondertiteling, en alleen een korte beschrijving als tekstalternatief. De inhoud ervan staat wel in tekst op de pagina's [Zo ziet het eruit](/docs/functies/zo-ziet-het-eruit) en [Wat kan GovChat-NL?](/docs/functies/overzicht).
- **Schema's en diagrammen.** Een deel van de architectuurplaatjes heeft een korte beschrijving, maar geen volledige uitleg in tekst. De tekst eromheen beschrijft meestal wel hetzelfde.
- **Brede tabellen.** Een tabel die breder is dan het scherm, zoals in de lijst met omgevingsvariabelen, schuift opzij. Met alleen het toetsenbord kun je die tabel nog niet opzij schuiven.
- **Pdf-bestanden.** De gedeelde DPIA van de Provincie Limburg is een pdf die niet op toegankelijkheid is gecontroleerd.

## Een probleem melden

Loop je tegen iets aan op deze website? Laat het ons weten, dan lossen we het op of zoeken we samen met je naar een andere manier om de informatie te krijgen.

- Meld het als [issue in de repository van deze website](https://github.com/GovChat-NL/GovChat-NL.github.io/issues/new/choose) en kies **Bug in documentatiesite**.
- Heb je geen GitHub-account, vraag dan je contactpersoon bij een van de [deelnemende organisaties](/docs/visie/governance) om het voor je te melden.

We streven ernaar binnen vijf werkdagen te reageren.

## Over deze verklaring

Deze verklaring is opgesteld op 16 december 2026 en wordt bijgewerkt na elk onderzoek naar de toegankelijkheid. De website wordt beheerd door de GovChat-NL-community; de Provincie Limburg beheert namens de [stuurgroep](/docs/visie/governance) de GitHub-organisatie.
