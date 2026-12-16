---
sidebar_position: 4
title: "Licenties"
---

# Licenties

GovChat-NL is open source. De broncode staat in de [GovChat-NL-repository](https://github.com/GovChat-NL/GovChat-NL) en valt onder de [European Union Public Licence v1.2](https://joinup.ec.europa.eu/collection/eupl/eupl-text-eupl-12) (EUPL-1.2). Een paar onderdelen hebben een andere licentie, omdat ze van elders komen. Die staan hieronder.

## De hoofdlicentie: EUPL-1.2

Alles in de repository valt onder de EUPL-1.2, tenzij hieronder anders staat. Dat geldt dus ook voor de documentatie in `docs/`, de beheeromgeving, de aanpassingen op LibreChat in `overlay/`, de diensten in `services/`, de configuratie en de scripts.

De EUPL is een Europese open-sourcelicentie van de Europese Commissie. In het kort:

- Je mag de software gebruiken, bestuderen, aanpassen en verspreiden, ook binnen je eigen organisatie.
- Verspreid je een aangepaste versie, dan moet die ook open source zijn onder de EUPL of een licentie die daarmee verenigbaar is.
- De licentie is in alle officiële talen van de EU beschikbaar en heeft in elke lidstaat dezelfde juridische waarde.

## Uitzonderingen

| Onderdeel | Licentie | Waarom |
|---|---|---|
| `agents/`: de n8n-workflows, waaronder de orkestrator en Beleidskompas, en de bijbehorende prompts | [Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0) | Deze map kwam uit een eigen repository met die licentie en houdt haar. |
| Het Nederlandse OCR-taalmodel in `services/tika/` | Apache-2.0 | Het komt uit tesseract-ocr/tessdata. |
| De patches op LibreChat in `overlay/native/` | [MIT](https://opensource.org/license/mit) | Het zijn aanpassingen op de broncode van LibreChat, die onder MIT valt. |
| De bestanden `scripts/n8n-*.patched.js` | [Sustainable Use License van n8n](https://docs.n8n.io/sustainable-use-license/) | Het zijn aangepaste kopieën van n8n-bestanden. |

De Sustainable Use License van n8n is geen open-sourcelicentie. Ze staat gebruik binnen je eigen organisatie toe, maar beperkt het commercieel aanbieden van n8n aan anderen. Wil een partij GovChat-NL als dienst voor meerdere organisaties hosten, laat dat dan juridisch toetsen.

## Hoe je per bestand ziet welke licentie geldt

De repository volgt de [REUSE-standaard](https://reuse.software). In het bestand [`REUSE.toml`](https://github.com/GovChat-NL/GovChat-NL/blob/main/REUSE.toml) staat per map of bestand welke licentie geldt, en de volledige licentieteksten staan in de map [`LICENSES/`](https://github.com/GovChat-NL/GovChat-NL/tree/main/LICENSES). Bij elke wijziging controleert de CI met `reuse lint` dat geen bestand zonder licentie blijft.

## Wat niet onder de GovChat-NL-licenties valt

- **De onderliggende software.** LibreChat, n8n, LiteLLM, Qdrant, MongoDB, PostgreSQL en de andere onderdelen die de stack als container ophaalt, hebben elk hun eigen licentie. De vorige versie van GovChat-NL, op basis van OpenWebUI, staat in [GovChat-NL-legacy](https://github.com/GovChat-NL/GovChat-NL-legacy) en heeft daar haar eigen licentievoorwaarden.
- **De taalmodellen.** Voor het gebruik van een model gelden de voorwaarden van de aanbieder of van het model zelf.
- **Je eigen gegevens en inrichting.** Documenten, configuratie en gegevens van je organisatie blijven van je organisatie.

:::note
Deze pagina is een samenvatting. Bij verschil gaan `REUSE.toml` en de licentieteksten in de repository voor.
:::
