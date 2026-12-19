---
sidebar_position: 5
title: "LiteLLM"
---

# LiteLLM

**LiteLLM** is een open-source LLM router die fungeert als tussenlaag tussen GovChat-NL en de diverse AI-modellen. Het biedt een uniforme OpenAI-compatibele API, ongeacht welke provider of model er achter zit.

## Het probleem

Overheidsorganisaties gebruiken vaak meerdere LLM-providers naast elkaar:

- **Azure OpenAI** — Voor GPT-modellen binnen de Europese cloud
- **Google Vertex AI** — Voor Gemini-modellen
- **Ollama** — Voor lokale, open-source modellen
- **Andere providers** — Anthropic, AWS Bedrock, etc.

Elke provider heeft een eigen API-formaat, authenticatiemethode en SDK. Zonder tussenlaag moet de applicatie voor elke provider apart geïntegreerd worden.

## Hoe LiteLLM dit oplost

```mermaid
flowchart LR
  Client[LibreChat / n8n] -->|OpenAI-compatible API| LiteLLM[LiteLLM]
  LiteLLM --> Azure[Azure OpenAI]
  LiteLLM --> Other[Other configured providers]
```

LiteLLM vertaalt OpenAI-compatibele API-aanroepen naar het formaat van de betreffende provider. LibreChat en n8n kunnen daardoor met modelaliassen communiceren zonder provider-specifieke endpointcode in iedere client/workflow.

## Kernfunctionaliteit

### Multi-provider routing

Configureer meerdere providers en modellen in één configuratiebestand. Gebruikers kiezen een model in de chat-interface; LiteLLM routeert het verzoek naar de juiste provider.

### Load balancing

Verdeel verkeer over meerdere endpoints van dezelfde provider:

![LiteLLM load balancing](../img/diagrams/litellm-loadbalance.png)

Dit verhoogt de beschikbaarheid en voorkomt rate limiting bij één endpoint.

### Uitwijken bij een storing

Heeft één modelnaam meer dan één deployment, dan verdeelt LiteLLM het verkeer en slaat het tijdelijk een deployment over die steeds faalt:

```yaml
model_list:
  - model_name: gpt-4
    litellm_params:
      model: azure/gpt-4
      api_base: https://eu-west.openai.azure.com
  - model_name: gpt-4
    litellm_params:
      model: azure/gpt-4
      api_base: https://eu-north.openai.azure.com
```

Meerdere entries met dezelfde `model_name` worden automatisch gebruikt voor load balancing.

Naar een **ander** model uitwijken doet GovChat-NL alleen als de organisatie dat kiest. Een kleine callback in LiteLLM (`litellm/govchat_uitwijkmodel.py`) geeft een verzoek dan de LiteLLM-instellingen `fallbacks` en `num_retries` mee, en legt vast wanneer er is uitgeweken. De statuspagina van het beheerpaneel toont dat. Je stelt het in met `LITELLM_FALLBACKS` of in het beheerpaneel; standaard staat het uit. Zie [uitwijkmodel](../functies/beheer#uitwijkmodel).

### Monitoring

LiteLLM biedt inzicht in:

- **Gebruik per model** — Welke modellen worden het meest gebruikt
- **Kosten** — Geschatte kosten per model en per gebruiker
- **Latency** — Responstijden per provider/endpoint
- **Fouten** — Overzicht van mislukte aanroepen

## Configuratie

### litellm_config.yaml

Het hoofdconfiguratiebestand definieert de beschikbare modellen:

```yaml
model_list:
  - model_name: gpt-4.1-nano
    litellm_params:
      model: azure_ai/gpt-4.1-nano
      api_base: os.environ/AZURE_API_BASE
      api_key: os.environ/AZURE_API_KEY
      api_version: os.environ/AZURE_API_VERSION

  - model_name: azure-gpt-4.1
    litellm_params:
      model: azure_ai/gpt-4.1
      api_base: os.environ/AZURE_API_BASE
      api_key: os.environ/AZURE_API_KEY
      api_version: os.environ/AZURE_API_VERSION
```

:::info
`os.environ/VARIABLE_NAME` is LiteLLM-syntax voor het uitlezen van omgevingsvariabelen. De werkelijke waarden worden ingesteld via het `.env` bestand of Docker environment variables.
:::

### Docker

LiteLLM draait als container binnen de GovChat-NL stack. De volledige service-configuratie staat in [`docker-compose.yml`](https://github.com/GovChat-NL/GovChat-NL/blob/main/docker-compose.yml) in de GovChat-NL repository.

### Omgevingsvariabelen

| Variabele | Beschrijving | Voorbeeld |
|-----------|-------------|-----------|
| `AZURE_API_BASE` | Azure OpenAI endpoint URL | `https://my-resource.openai.azure.com` |
| `AZURE_API_KEY` | Azure OpenAI API key | `sk-...` |
| `AZURE_API_VERSION` | Azure API versie | `2024-06-01` |

### Koppeling met LibreChat en n8n

LibreChat en n8n gebruiken LiteLLM als interne OpenAI-compatibele modelgateway. LibreChat gebruikt de geconfigureerde model-endpoints; n8n-agentnodes gebruiken de modelaliases uit de workflow en [`litellm/config.yaml`](https://github.com/GovChat-NL/GovChat-NL/blob/main/litellm/config.yaml):

```bash
OPENAI_API_BASE_URL=http://litellm:4000/v1
OPENAI_API_KEY=${LITELLM_API_KEY}
```

## Voorbeeld: model toevoegen

Om een nieuw model beschikbaar te maken in GovChat-NL:

1. **Voeg het model toe** aan `litellm_config.yaml`:

```yaml
model_list:
  # Bestaande modellen...

  - model_name: gemini-pro
    litellm_params:
      model: vertex_ai/gemini-pro
      vertex_project: my-gcp-project
      vertex_location: europe-west4
```

2. **Herstart de LiteLLM container**:

```bash
docker compose restart litellm
```

3. **Het model is beschikbaar** aan de geconfigureerde LibreChat endpoint en n8n modelnodes nadat de service is herladen en eventuele workflows opnieuw zijn gepubliceerd

## Meer informatie

- [Componenten & Stack](componenten) — Alle componenten op een rij
- [Infrastructuur](infrastructuur) — Docker stack en deployment
- [Omgevingsvariabelen](../beheer/omgevingsvariabelen) — Alle configureerbare variabelen
- [LiteLLM documentatie](https://docs.litellm.ai/) — Officieel LiteLLM documentatie
