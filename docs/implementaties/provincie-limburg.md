---
sidebar_position: 1
title: "Provincie Limburg (LAICA)"
---

import PdfVoorbeeld from '@site/src/components/PdfVoorbeeld';

# Provincie Limburg (LAICA)

Provincie Limburg was de eerste organisatie die GovChat-NL in productie nam, onder de naam **LAICA** (Limburgse AI Chat Assistent). Met meer dan 1.000 actieve gebruikers was dit de grootste implementatie van de vorige versie, die op Open WebUI draaide.

Sinds **7 december 2026** draait de Provincie Limburg de nieuwe stack van GovChat-NL, met **LibreChat** als gebruikersinterface en **n8n** als workflow-engine. Via n8n haalt LAICA ook informatie uit interne kennisbanken, zoals TOPdesk voor P&O-regelingen, en uit openbare bronnen zoals OpenBesluitvorming.

## Privacy en DPIA

Voor de nieuwe stack heeft de Provincie Limburg een **Data Protection Impact Assessment (DPIA)** opgesteld en vastgesteld. Het document beschrijft de gegevensverwerkingen, de bewaartermijnen, de betrokken partijen, de privacyrisico's, de maatregelen en het advies van de functionaris gegevensbescherming (FG). Dat advies is positief, onder de voorwaarde dat de provincie nagaat of de gebruikte taalmodellen rechtmatig zijn getraind.

**[Download de DPIA van Provincie Limburg (PDF)](/documents/dpia/provincie-limburg-dpia.pdf)**

| Documentgegeven | Waarde |
|-----------------|--------|
| Versie | 1.2 |
| Versiedatum | 19 november 2026 |
| Status in het document | Definitief |
| Vastgesteld en FG-advies | 3 december 2026 |
| Beoordeelde omgeving | LAICA / GovChat-NL V4 met LibreChat en n8n |

De gepubliceerde versie is geanonimiseerd volgens de Wet open overheid. De naam van de FG en een handtekening zijn weggelakt op grond van artikel 5.1, tweede lid, onder e (eerbiediging van de persoonlijke levenssfeer). De DPIA staat ook in de [GitHub-repository](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/dpia.md).

### Bekijk de DPIA

Je kunt de DPIA hieronder lezen zonder hem te downloaden.

<PdfVoorbeeld src="/documents/dpia/provincie-limburg-dpia.pdf" titel="DPIA LAICA / GovChat-NL V4 van de Provincie Limburg" />

:::warning[Organisatiespecifieke beoordeling]
Deze DPIA wordt gedeeld als praktijkvoorbeeld. Het document is geen algemene goedkeuring van GovChat-NL en vervangt niet de beoordeling van de eigen gegevensverwerkingen, configuratie, leveranciers en privacyrisico's. Elke organisatie blijft zelf verantwoordelijk voor de eigen AVG-naleving en voor het bepalen of een eigen of geactualiseerde DPIA nodig is.
:::

## Overzicht

| Component | Product | Functie |
|-----------|---------|---------|
| Gebruikersinterface | LibreChat | Chat, bestanden uploaden en gesprekken beheren |
| Workflow-engine | n8n | Verwerkt vragen en koppelt ze aan hulpmiddelen en kennisbronnen |
| Modelrouter | LiteLLM | Stuurt verzoeken naar het juiste taalmodel |
| Taalmodellen | Microsoft Azure AI Foundry | Taalmodellen en embeddings, binnen de EER |
| Opslag | MongoDB en Qdrant | Gesprekken en bestanden, en de zoekindex |
| Documentverwerking | Apache Tika | Tekst uit documenten halen |
| Virtuele machine | Hetzner via Elestio | Hosting binnen de EER |
| Authenticatie | Microsoft Entra ID | SSO en beveiligde login |

## Vorige versie (Open WebUI)

:::note[Historisch voorbeeld]
Dit gedeelte beschrijft de eerdere Open WebUI-deployment, die tot 7 december 2026 in gebruik was. Zie [de huidige deploymenthandleiding](../handleidingen/deployment/overzicht) voor nieuwe installaties.
:::


### Onderdelen

| Component | Provider | Details |
|-----------|----------|---------|
| Taalmodellen | Microsoft Azure | GPT-4.1, GPT-4o, text-embeddings-3-large |
| Virtuele Machine | Hetzner via Elestio | Infrastructuur hosting |
| Authenticatie | Microsoft Entra ID | SSO en beveiligde login |

### Docker Stack

De productie-omgeving draaide als Docker Compose stack met vier containers:

| Container | Image | Functie |
|-----------|-------|---------|
| open-webui | `ghcr.io/open-webui/open-webui` | Web-interface |
| litellm | `ghcr.io/berriai/litellm` | LLM router |
| tika | `apache/tika` | Documentverwerking |
| postgres | `postgres` | Database |

### Docker Compose

De historische Docker Compose configuratie en environment template zijn onderdeel van de [legacy-repository](https://github.com/GovChat-NL/GovChat-NL-legacy):

- [`docker-compose.yml`](https://github.com/GovChat-NL/GovChat-NL-legacy/blob/main/docker-compose.yml)
- [`.env.example`](https://github.com/GovChat-NL/GovChat-NL-legacy/blob/main/.env.example)

:::info
Vervang alle `${...}` variabelen door je eigen waarden. Bewaar gevoelige gegevens in een `.env` bestand dat niet in versiebeheer staat.
:::
