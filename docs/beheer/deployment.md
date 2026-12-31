---
title: "Deploymentopties"
sidebar_position: 5
description: "Welke Compose-bestanden en profielen er zijn, wanneer je ze gebruikt, wat er na een installatie aan en uit staat en welke onderdelen verkeer naar buiten hebben."
---

# Deploymentopties

GovChat-NL draait met Docker Compose. De basis staat in `docker-compose.yml`; extra onderdelen zet je aan met een **profiel** of een **extra Compose-bestand**. Leg de lijst met bestanden vast met `COMPOSE_FILE` in `.env`, zodat elk commando dezelfde configuratie gebruikt. Zie [serverspecifieke instellingen](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/serverspecifieke-instellingen.md).

```sh
# in .env
COMPOSE_FILE=docker-compose.yml:docker-compose.override.yml:docker-compose.local.yml
```

## Altijd

| Bestand | Waarvoor |
| --- | --- |
| `docker-compose.yml` | De kern: chat, assistent, taalmodellen, opslag, documentverwerking. Welke containers erin zitten, staat in [containers](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/services.md). |
| `docker-compose.override.yml` | De huisstijl, de Nederlandse vertalingen en de zichtbaarheid van instellingen in LibreChat. Compose leest dit bestand vanzelf, tenzij je `-f` of `COMPOSE_FILE` gebruikt; zet het dan zelf in de lijst. |
| `docker-compose.local.yml` | Jouw serverspecifieke aanvullingen, zoals een extra volume. Staat niet in Git. Voorbeeld: `docker-compose.local.example.yml`. Geheugengrenzen zet je niet hier maar in `.env`; zie hieronder. |

## Profielen

| Profiel | Wat het start | Wanneer |
| --- | --- | --- |
| `admin-overlay` | GovChat Admin en de backend van de apps | Bijna altijd: nodig voor het beheerpaneel, de apps en de hulpmiddelen van de assistent |
| `rag` | `pgvector` en `rag-api` | Optionele documentzoekfunctie van LibreChat |
| `admin` | `pgadmin` | Beheer van de RAG-database |
| `openbesluitvorming-ingest` | De ingest van raadsinformatie | Eenmalig of gepland vullen van OpenBesluitvorming |
| `openbesluitvorming-test` | Testdata terugzetten | Alleen op een testomgeving |

Zet profielen in `.env` met `COMPOSE_PROFILES=admin-overlay`, of geef ze mee met `--profile`.

## Extra Compose-bestanden

| Bestand | Wat het toevoegt | Document |
| --- | --- | --- |
| `docker-compose.sso-only.yml` | Alleen aanmelden via SSO, zonder lokale accounts | [SSO-configuratie](../handleidingen/sso-configuratie) |
| `docker-compose.document-library.yml` | De kennisbank (centrale documentenbibliotheek) | [documentbibliotheek](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/document-library.md) |
| `docker-compose.document-library-watch.yml` | De kennisbank leest een map op de server | idem |
| `docker-compose.tika-upload.yml` | Uploads in de chat via Tika verwerken | [uploads via Tika](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/tika-upload-processing.md) |
| `docker-compose.anonimiseren.yml` | De detectieservice van Anonimiseren | [anonimiseren](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/anonimiseren.md) |
| `docker-compose.librechat-v0.8.9.yml` | LibreChat v0.8.9 met projecten | [projecten](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/librechat-v0.8.9-projects.md) |
| `docker-compose.librechat-v0.9.0.yml` | LibreChat v0.9.0, met projecten die je kunt delen en een prullenbak voor bestanden | [LibreChat v0.9.0](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/librechat-v0.9.0.md) |
| `docker-compose.projects-rag.yml` | Zoeken in projectbestanden (na de Tika-overlay) | [projecten in productie](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/projects-rag-production-runbook.md) |
| `docker-compose.topdesk-company-graph.yml` | Autorisatie voor TOPdesk-kennisitems via Microsoft Graph | [TOPdesk-autorisatie](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/topdesk-company-graph-security.md) |
| `docker-compose.mcp-registry-file.yml` | Een lokaal register van MCP-servers | [intern beleid en MCP](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/internal-company-deployment.md) |
| `docker-compose.management.yml` | Beheeradapters achter een eigen, geauthenticeerde proxy | [deploymentconfiguratie](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/deployment-configuration.md) |
| `docker-compose.ingest-history.yml` | Het scherm Ingesthistorie in GovChat Admin | [ingesthistorie](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/ingest-history-insights.md) |
| `docker-compose.admin-panel-build.yml` | Het beheerportaal van LibreChat zelf bouwen, met een eigen pad | [deploymentconfiguratie](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/deployment-configuration.md) |

Bestanden voor ontwikkelaars en eenmalige tests (`docker-compose.manual-native-build.yml`, `docker-compose.openbesluitvorming-local.yml`, `docker-compose.openbesluitvorming-statistics-state.yml`, `docker-compose.tika-local-app.yml`) staan hier niet; hun document zegt wanneer je ze nodig hebt.

## Gezondheid, logboeken en geheugen

Elke dienst die blijft draaien heeft een **healthcheck**. `docker compose ps` toont dan `healthy` of `unhealthy` in plaats van alleen `running`, en een dienst die op een andere wacht, start pas als die gezond is: de proxy wacht bijvoorbeeld op een gezonde chat. Controleer na installeren en bijwerken dat alles `healthy` is.

Alle containers delen één **logconfiguratie** met een vaste grootte en een vast aantal bestanden, zodat containerlogs de schijf niet vullen. Standaard is dat hooguit 50 MB per container (`GOVCHAT_LOG_MAX_SIZE`, `GOVCHAT_LOG_MAX_FILES`).

Elke dienst heeft een **geheugengrens** (`GOVCHAT_MEM_<DIENST>` in `.env`, `0` is geen grens). Zo kan één dienst, bijvoorbeeld Tika bij een groot document, de rest van de server niet vertragen. De standaarden passen bij een server met 16 GB geheugen of meer. Kijk met `docker stats --no-stream` wat elke dienst gebruikt en zet de grens ruim daarboven. Bij het bijwerken kijkt een migratie of een dienst al dicht bij zijn nieuwe grens zit, en neemt een grens uit je eigen `docker-compose.local.yml` over in `.env`.

Alle variabelen, de standaard per dienst en wanneer een dienst meer nodig heeft, staan in [gezondheid, logboeken en geheugen](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/deployment-configuration.md#gezondheid-logboeken-en-geheugen) en in [alle omgevingsvariabelen](./omgevingsvariabelen).

## Kubernetes (Haven)

Voor wie al een Kubernetes-cluster heeft, bijvoorbeeld volgens de [Haven-standaard](https://haven.commonground.nl/), is er een Helm-chart met de kern van GovChat-NL: de chat, de assistent, de modelverbinding en het beheerpaneel. De chart gebruikt dezelfde instellingen, namen en standaardwaarden als Docker Compose; geheimen komen uit een Kubernetes Secret. Optionele onderdelen zoals Tika, de kennisbank en Anonimiseren zitten er nog niet in. Docker Compose blijft de standaard voor één server. De uitleg staat in [Kubernetes](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/kubernetes.md).

## Wat er na een installatie aan staat

Een functionaliteit hoort na installatie uit te staan, zodat de organisatie haar eerst kan toetsen (zie [hoe het werkt](./hoe-het-werkt)). Voor de huidige versie geldt:

| Staat aan | Staat uit |
| --- | --- |
| Chat, assistent, modelkeuze | Afbeeldingen maken (`N8N_ENABLE_IMAGE_TOOL`, `IMAGE_JOBS_ENABLED`) |
| Versimpelaar, Vertaler, Transcriptie (met het profiel `admin-overlay`) | Anonimiseren (`ANONIMISEREN_ENABLED`), Alt-teksten (`ALT_TEKSTEN_ENABLED`) |
| Hulpmiddelen: rekenmachine, tijd, feestdagen, NOS- en L1-nieuws, grafieken, diagrammen | TOPdesk (`N8N_ENABLE_TOPDESK_SEARCH`) |
| Office-documenten (Word, PowerPoint, Excel) | De kennisbank en uploads via Tika (eigen Compose-bestand) |
| | Mededeling, projecten (v0.8.9 of v0.9.0), SSO-only |

Dat Versimpelaar, Vertaler, Transcriptie en de nieuwshulpmiddelen nog aan staan, is een overblijfsel van vóór deze afspraak. Zet ze uit tot ze bij jou getoetst zijn. Alle schakelaars staan in [omgevingsvariabelen](./omgevingsvariabelen).

## Verkeer naar buiten

Alles draait in je eigen omgeving. Deze onderdelen maken verbinding met iets buiten de server:

| Onderdeel | Gaat naar | Uitzetten |
| --- | --- | --- |
| Taalmodellen (LiteLLM) | De modelaanbieders die je in de LiteLLM-configuratie zet | Kies een aanbieder die past bij je beleid, of een eigen model |
| NOS- en L1-nieuws | De RSS-feeds van NOS en L1 | `N8N_ORCHESTRATOR_ENABLE_NOS_NEWS`, `N8N_ORCHESTRATOR_ENABLE_L1_NEWS`, of in het beheerpaneel |
| Feestdagen | Een openbare API met feestdagen | `N8N_ORCHESTRATOR_ENABLE_HOLIDAYS` |
| Overheidscrawler | De openbare websites die je zelf toestaat | Geen websites toestaan in het beheerpaneel |
| OpenBesluitvorming | De openbare API van OpenBesluitvorming, bij het vullen | Het profiel niet starten |
| Wet- en regelgeving | `zoekservice.overheid.nl` en `repository.officiele-overheidspublicaties.nl`, alleen met de naam van de regeling, het artikel of zoekwoord en de datum | Staat standaard uit (`N8N_ORCHESTRATOR_ENABLE_WETTEN`) |
| TOPdesk | Je eigen TOPdesk-omgeving | `N8N_ENABLE_TOPDESK_SEARCH=false` |
| Afbeeldingen maken | Het beeldmodel dat je instelt | Staat standaard uit |
| Images ophalen | De container-registries, bij het installeren en bijwerken | Gebruik [images uit CI](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/images-uit-ci.md) of een eigen registry |

De detectieservice van Anonimiseren heeft juist **geen** route naar buiten: documentinhoud kan via die container niet weg. Wat je op de reverse proxy afschermt, staat in [beveiliging van de reverse proxy](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/nginx-security.md).
