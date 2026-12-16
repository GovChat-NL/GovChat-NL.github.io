# GovChat-NL Documentatie

**Bekijk de documentatie op [govchat-nl.github.io](https://govchat-nl.github.io/)**

De documentatiesite van [GovChat-NL](https://github.com/GovChat-NL/GovChat-NL), gebouwd met [Docusaurus](https://docusaurus.io/).

## Issues indienen

Heb je feedback op de documentatie? Je kunt een issue aanmaken via GitHub:

1. Ga naar [Issues](https://github.com/GovChat-NL/GovChat-NL.github.io/issues/new/choose)
2. Kies een van de templates:
   - **Inhoud reviewen of corrigeren** — Fout gevonden, informatie mist of is onduidelijk
   - **Nieuwe documentatiepagina** — Voorstel voor een pagina die nog niet bestaat
   - **Bug in documentatiesite** — Kapotte link, weergavefout of ander technisch probleem
3. Vul het formulier in en klik op **Submit new issue**

## Lokaal draaien

```sh
npm ci
npm start        # ontwikkelserver
npm test         # tests van de roadmapverwerking
npm run build    # volledige build, faalt op kapotte links
```

## Roadmap

De [roadmappagina](https://govchat-nl.github.io/docs/visie/roadmap) leest `src/data/roadmap.json`. De deploy-workflow draait bij elke wijziging op `main` en daarnaast elke zes uur, en ververst dat bestand dan eerst uit het GitHub Project van de community. Alleen de titel, het thema, de horizon en de status van een item worden overgenomen; een item zonder thema, horizon of status komt niet op de website.

Stel daarvoor eenmalig in bij **Settings → Secrets and variables → Actions**:

| Naam | Soort | Waarde |
| --- | --- | --- |
| `ROADMAP_TOKEN` | Secret | Token met alleen leesrecht op Projects van de organisatie |
| `ROADMAP_ORG` | Variable | Naam van de organisatie waar het Project staat |
| `ROADMAP_PROJECT_NUMBER` | Variable | Nummer van het Project |

Zonder deze instellingen, of als het verversen mislukt, toont de website de momentopname die in de repository staat. De workflow geeft dan een waarschuwing en gaat door. Lokaal verversen kan met dezelfde drie omgevingsvariabelen en `npm run roadmap:sync`.

GitHub zet geplande workflows uit als er zestig dagen niets in de repository is gewijzigd. Zet de workflow dan weer aan op het tabblad Actions.
