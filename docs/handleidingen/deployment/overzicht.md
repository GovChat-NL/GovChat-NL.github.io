---
title: "Deployment: wat er draait"
description: "Welke onderdelen GovChat-NL met Docker Compose start, hoe je kiest wat er draait, en wat je regelt voor productie."
---

# Deployment: wat er draait

GovChat-NL draait als één Compose-project uit [`docker-compose.yml`](https://github.com/GovChat-NL/GovChat-NL/blob/main/docker-compose.yml) in de hoofdrepository. Deze pagina volgt versie 2026.10.0. De stappen om te installeren staan in de [snelle start](../librechat-pre-release); alle Compose-bestanden en de Kubernetes-variant staan bij [deploymentopties](../../beheer/deployment).

## De kern en de profielen

GovChat-NL bestaat uit een kleine kern en onderdelen die je los aanzet met een Compose-profiel. Wat uit staat, draait ook echt niet.

| Wat | Onderdelen | Waarvoor |
| --- | --- | --- |
| **Kern** (altijd) | LibreChat met de proxy, MongoDB, Redis, Meilisearch, LiteLLM met PostgreSQL, het opruimen volgens de bewaartermijnen | Chatten met een taalmodel |
| `orkestrator` | n8n met de runners en de workflowbootstrap, en de bridge tussen LibreChat en n8n | De assistent met hulpmiddelen, de apps en het Beleidskompas |
| `tika` | Apache Tika | Tekst uit documenten halen |
| `openbesluitvorming` | Qdrant en de statistiekdienst | Zoeken en tellen in OpenBesluitvorming |
| `wetten-index` | Qdrant en de dienst die elke nacht de wettenindex bijwerkt | Wetsartikelen vinden zonder de wet te kennen |
| `govchat-admin` of `admin-overlay` | GovChat Admin | Het beheerpaneel, de apps en een deel van de hulpmiddelen |
| `volledig` | Alles wat GovChat-NL vóór de profielen altijd startte | De standaard in `.env.example` en voor bestaande installaties |

Je kiest de profielen met `COMPOSE_PROFILES` in `.env`. De oude profielnamen, zoals `admin-overlay`, starten de volledige stack mee, zodat bestaande opstartcommando's blijven werken. Welke functionaliteit welke profielen nodig heeft, staat in [functionaliteiten](https://github.com/GovChat-NL/GovChat-NL/blob/main/docs/functionaliteiten.md); de uitleg over profielen in [kern en profielen](https://github.com/GovChat-NL/GovChat-NL/blob/main/docs/kern-en-profielen.md).

De bridge wordt gebouwd uit een vaste commit van [n8n-openai-bridge](https://github.com/GovChat-NL/n8n-openai-bridge). Een eigen checkout naast de repository is niet meer nodig.

## Controleren en starten

```sh
docker compose --env-file .env config --quiet
docker compose --env-file .env up -d
docker compose --env-file .env ps
```

Bij de eerste start laadt `n8n-bootstrap` de workflows uit `agents/n8n/workflows/`. Controleer daarna in GovChat Admin onder **Status** of alle onderdelen bereikbaar zijn, en doe een gewone vraag en een vraag waarbij de assistent een hulpmiddel gebruikt.

## Voor productie

- **Geheimen**: vervang alle voorbeeldwaarden, gebruik waar het kan een secretmanager en commit `.env` nooit.
- **Netwerk**: zet een reverse proxy met TLS voor de chat. Publiceer databases, LiteLLM, n8n en de beheerpanelen niet op internet. Stel vertrouwde proxy's exact in.
- **Aanmelden**: [SSO met Entra ID](../sso-configuratie), met een app-rol voor toegang.
- **Back-up en herstel**: `make backup` en `make restore`, met een hersteltest.
- **Images**: gebruik bij voorkeur de ondertekende [images uit CI](https://github.com/GovChat-NL/GovChat-NL/blob/main/docs/images-uit-ci.md) en controleer ze met `make images-controleren`.
- **Eigen instellingen**: hostnamen, datamap, netwerk en extra Compose-bestanden horen in `.env` of een eigen `docker-compose.local.yml`, niet in de broncode. Zie [serverspecifieke instellingen](https://github.com/GovChat-NL/GovChat-NL/blob/main/docs/serverspecifieke-instellingen.md).
- **Toetsen**: doe je eigen beoordeling van privacy en beveiliging, zoals een DPIA, en een test met gebruikers. Een werkende start betekent nog niet dat de installatie klaar is voor productie.

## De vorige versie

De handleidingen voor Azure, AWS en een generieke VM gaan over de vorige versie op OpenWebUI en staan in het archief. Overstappen naar LibreChat vraagt een eigen plan voor gegevens en accounts; zie [GovChat-NL-legacy](https://github.com/GovChat-NL/GovChat-NL-legacy).
