---
sidebar_position: 1
title: "Snelle start"
description: "Van een lege server naar een werkende GovChat-NL met Docker Compose, in vijf stappen."
---

# Snelle start

Deze handleiding brengt je van een lege Linux-server naar een werkende chat met Docker Compose. Ze volgt de stappen uit de [README van de hoofdrepository](https://github.com/GovChat-NL/GovChat-NL#hoe-installeer-je-het), versie 26.12.0. Draait je organisatie Kubernetes volgens Haven, kijk dan bij [deploymentopties](../beheer/deployment#kubernetes-haven).

:::tip[Eerst even kijken?]
Met `make demo` draait de chat binnen tien minuten op je laptop, zonder taalmodel of sleutels. Zie [Probeer het in tien minuten](./probeer-het).
:::

:::warning[Productie]
Dit is een referentie-installatie. Voor productie komen er keuzes bij over HTTPS, aanmelden, back-ups en bewaartermijnen; zie [voordat je in productie gaat](#voordat-je-in-productie-gaat). Zet geheimen nooit in versiebeheer.
:::

## Wat je nodig hebt

- Een Linux-server of werkstation met Docker Engine en de Compose-plugin, `git`, `make` en internettoegang.
- Een taalmodel bij een aanbieder naar keuze. De meegeleverde configuratie gaat uit van Azure OpenAI; zie ook [modellen kiezen](../functies/modellen-kiezen).

Bij de eerste start bouwt Compose een paar images zelf. Dat duurt enkele minuten. Met [images uit CI](https://github.com/GovChat-NL/GovChat-NL/blob/main/docs/images-uit-ci.md) hoeft dat niet.

## 1. Haal de code op en maak de datamap

```sh
git clone https://github.com/GovChat-NL/GovChat-NL.git
cd GovChat-NL
git checkout main
sudo mkdir -p /opt/librechat/{data/mongodb,data/meilisearch,data/redis,data/litellm-postgres,uploads,logs/n8n,images,overlay/data,overlay/publish}
```

Gebruik in productie `main` of een releasetag op `main`, nooit `dev`. Een andere datamap stel je in met `GOVCHAT_DATA_ROOT`.

## 2. Maak een `.env`

`make env` kopieert `.env.example` naar `.env`; een bestaande `.env` blijft staan. Vul daarna in:

- **`PUBLIC_BASE_URL`**: het adres waarop gebruikers de chat openen, bijvoorbeeld `http://servernaam:3080`. De chat weigert elk ander adres.
- **Geheimen**: `CREDS_KEY` (`openssl rand -hex 32`), `CREDS_IV` (`openssl rand -hex 16`), en een eigen `openssl rand -hex 32` voor `JWT_SECRET`, `JWT_REFRESH_SECRET`, `SESSION_SECRET`, `MEILI_MASTER_KEY`, `N8N_ENCRYPTION_KEY`, `ADMIN_SESSION_SECRET` en `LITELLM_SALT_KEY`.
- **Wachtwoorden en tokens**: een lange, unieke waarde voor elk veld dat met `change_me` begint, zoals `MONGO_ROOT_PASS`, `N8N_WEBHOOK_TOKEN`, `N8N_OPENAI_BRIDGE_BEARER_TOKEN` en `GOVCHAT_ADMIN_PASSWORD`.
- **n8n en LiteLLM**: `N8N_OWNER_EMAIL` en `N8N_OWNER_PASSWORD`, `LITELLM_UI_PASSWORD`, `LITELLM_MASTER_KEY` en `LITELLM_API_KEY`. Bij een nieuwe installatie mag `LITELLM_API_KEY` gelijk zijn aan de master key; vervang hem later door een eigen sleutel uit LiteLLM.
- **Het taalmodel**: `AZURE_OPENAI_API_BASE` en `AZURE_OPENAI_API_KEY`. Heet je deployment anders, of gebruik je een andere aanbieder, pas dan de regels `model:` aan in `litellm/config.yaml`. Laat de namen onder `model_name` staan, want de chat en de apps verwijzen ernaar.

Alle variabelen staan in [alle omgevingsvariabelen](../beheer/omgevingsvariabelen).

Draai daarna:

```sh
make migraties FASE=voor-start
```

Dat geeft elke interne functie een eigen token en maakt de bestanden leesbaar voor de containers. Bewaar `N8N_ENCRYPTION_KEY` en `CREDS_KEY` op een veilige plek: zonder die sleutels zijn opgeslagen inloggegevens na een herstel niet meer te lezen.

## 3. Regel hoe de eerste gebruiker inlogt

Standaard staan registreren en inloggen met e-mail en wachtwoord uit. Kies een van twee:

- **Lokaal uitproberen**: zet `DEV_SEED_ADMIN_ENABLED='true'` met een eigen `DEV_SEED_ADMIN_EMAIL` en `DEV_SEED_ADMIN_PASSWORD`. Zolang dit aan staat, kan iedereen die de chat bereikt een account maken. Niet voor productie.
- **Met de accounts van de organisatie**: richt [SSO met Microsoft Entra ID](./sso-configuratie) in.

## 4. Controleer en start

```sh
docker compose --env-file .env config --quiet
docker compose --env-file .env --profile admin-overlay up -d
```

Het eerste commando controleert alleen of de Compose-bestanden geldig zijn, niet of een geheim leeg is. In de ontwikkelversie is er daarvoor `make controleer-config`: dat meldt welke waarden uit stap 2 ontbreken, nog op de voorbeeldwaarde staan of een ongeldig formaat hebben, zonder de waarden te tonen. `make up` draait die controle dan eerst.

Het profiel `admin-overlay` start GovChat Admin mee. Daarop draaien de apps en een deel van de hulpmiddelen van de assistent, zoals grafieken, diagrammen en Office-documenten. Zonder dat profiel werken die niet; `make up` start zonder.

Een nieuwe installatie begint met alle functionaliteiten uit. Zet ze aan in GovChat Admin onder **Functionaliteiten**, of met `GOVCHAT_FUNCTIONALITEITEN` in `.env`. Wil je alleen chatten, zonder de assistent met hulpmiddelen, start dan de kern met `make up-kern`. Welke onderdelen bij welk profiel horen, staat bij [deploymentopties](../beheer/deployment).

## 5. Open de chat

Open het adres uit `PUBLIC_BASE_URL`, standaard `http://localhost:3080`. `make help` toont de andere gebruikelijke commando's.

### Waar log je in als beheerder?

| Ingang | Standaardadres | Waarvoor |
| --- | --- | --- |
| GovChat Admin | `http://127.0.0.1:3002` | De assistent, de apps, de handleiding, de bronnen en de bewaartermijnen. Met `GOVCHAT_ADMIN_PASSWORD`, of met een eigen account en rol |
| Beheerpaneel van LibreChat | `http://127.0.0.1:3100` | Gebruikers en instellingen van LibreChat zelf |
| LiteLLM | `http://127.0.0.1:4000` | Modellen, sleutels en verbruik |
| n8n | standaard geen adres | Workflows bekijken, met het optionele `docker-compose.management.yml` |

Deze adressen luisteren alleen op de server zelf. Bereik ze via een SSH-tunnel of een reverse proxy met eigen authenticatie. Na de installatie laat het blok **Inrichting** op het overzicht van GovChat Admin zien wat nog op de standaard staat; zie [het beheerpaneel](../beheer/beheerpaneel).

## Voordat je in productie gaat

- **HTTPS en toegang**: zet een reverse proxy met TLS voor de chat en publiceer databases, n8n en LiteLLM niet op internet.
- **Aanmelden**: gebruik [SSO](./sso-configuratie) en zet `DEV_SEED_ADMIN_ENABLED` uit.
- **Back-ups**: plan `make backup` elke nacht in en test `make restore`.
- **Bewaartermijnen en privacy**: stel het bewaarbeleid in en leg met de modelaanbieder vast wat die bewaart. De hoofdrepository heeft een [compliancepakket](https://github.com/GovChat-NL/GovChat-NL/tree/main/docs/compliance) met sjablonen voor de DPIA, het Algoritmeregister en de BIO2.
- **Bijwerken**: volg [bijwerken en terugdraaien](../beheer/bijwerken).

## Overstappen vanaf de vorige versie

Gesprekken, accounts en instellingen uit de vorige versie (OpenWebUI) worden niet automatisch overgezet naar LibreChat. Behandel dat als een apart traject, met een back-up en een testherstel, en houd de oude installatie tot de overstap is goedgekeurd. De oude handleidingen staan in het [archief](./snelle-start) en in [GovChat-NL-legacy](https://github.com/GovChat-NL/GovChat-NL-legacy).
