---
title: "Het beheerpaneel, scherm voor scherm"
sidebar_position: 3
description: "Per scherm van GovChat Admin: wat je instelt, de omgevingsvariabele die de standaard levert, waar de waarde wordt bewaard en hoe je teruggaat naar .env."
---

{/* Deze pagina wordt gemaakt door scripts/sync-beheer.mjs uit docs/beheerpaneel-instellingen.json in de hoofdrepository. Pas die bron aan, niet deze pagina. */}

# Het beheerpaneel, scherm voor scherm

GovChat Admin is het beheerpaneel van GovChat-NL. Per scherm staat hieronder wat je er instelt, en voor elke instelling de twee manieren om haar te zetten: **via het beheerpaneel**, voor de dagelijkse beheerder, en **via een omgevingsvariabele** in `.env`, voor wie installeert of uitrolt. Waarom er twee manieren zijn en wat er gebeurt bij een herstart of upgrade, staat bij [instellingen](./instellingen).

:::info[Het beheerpaneel wint]

Een waarde die in het beheerpaneel is opgeslagen, gaat voor de omgevingsvariabele, ook na een herstart of upgrade. Verander je dan `.env`, dan zie je geen effect. Ga in het paneel terug naar de serverinstellingen met de knop die per scherm hieronder staat.

:::

Het paneel bewaart zijn waarden in de datamap van de container `govchat-overlay-admin`: `${GOVCHAT_DATA_ROOT}/overlay/data` op de server. Neem die map mee in de back-up. Na een wijziging in `.env` maak je de container opnieuw aan met `docker compose up -d govchat-overlay-admin`; alleen herstarten leest `.env` niet opnieuw.

De schermafbeeldingen zijn gemaakt met een lege datamap en zonder draaiende stack. Schermen die een andere dienst nodig hebben, zoals de status, de kennisbank en de crawler, laten daarom zien dat die dienst niet bereikbaar is.

## Algemeen

### Overzicht

Startpagina met het inrichtingsoverzicht (per onderdeel ingesteld, nog standaard of bewust standaard gelaten), een tegel per onderdeel, en twee snelle instellingen: de standaardtaal van de microfoonknop en of de rondleiding en de controlevragen aan staan.

![Het scherm Overzicht in GovChat Admin](/img/beheer/dashboard.png)

| Via het beheerpaneel | Via code (omgevingsvariabele) | Standaard in `.env.example` |
| --- | --- | --- |
| GovChat Admin → Overzicht | `GOVCHAT_ADMIN_SETUP_ACCEPTED` | leeg (ingebouwde standaard) |
| GovChat Admin → Overzicht | `GOVCHAT_STT_DEFAULT_LANGUAGE` | leeg (ingebouwde standaard) |
| GovChat Admin → Overzicht | `GOVCHAT_TOUR_MODE` | leeg (ingebouwde standaard) |
| GovChat Admin → Overzicht | `GOVCHAT_TOUR_QUIZ` | leeg (ingebouwde standaard) |

**Bewaard in** `admin-setup.json`, `private/speech-language.json`, `private/tour.json` in de datamap. **Terug naar `.env`:** Terug naar standaard. **Werkt:** Na het herladen van de chatpagina.

Meer: [beheerpaneel.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/beheerpaneel.md), [speech-to-text-language.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/speech-to-text-language.md), [rondleiding.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/rondleiding.md).

### Status

Of de chat, de taalmodellen, de workflows, de documentverwerking en de kennisbank bereikbaar zijn, en welke versie van GovChat-NL draait. Onder Eigen monitoring zet je de metrics voor Prometheus aan of uit.

![Het scherm Status in GovChat Admin](/img/beheer/status.png)

| Via het beheerpaneel | Via code (omgevingsvariabele) | Standaard in `.env.example` |
| --- | --- | --- |
| GovChat Admin → Status | `GOVCHAT_METRICS_ENABLED` | leeg (ingebouwde standaard) |

**Alleen in `.env`:** `GOVCHAT_METRICS_TOKEN`. De sleutel waarmee de monitoring /metrics opvraagt, is een geheim; die hoort niet in de datamap.

**Bewaard in** `private/metrics-settings.json` in de datamap. **Terug naar `.env`:** Terug naar de serverinstellingen. **Werkt:** Direct na opslaan.

Meer: [statuspagina.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/statuspagina.md), [monitoring.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/monitoring.md).

## Assistent

### Assistent en modellen

De naam van de assistent in de chat, de modelkeuze (Luna, Terra en Sol), de masterprompt, de limieten voor afbeeldingen, de hulpmiddelen in de chat en welke workflows bewust uit blijven.

![Het scherm Assistent en modellen in GovChat Admin](/img/beheer/orchestrator-editor.png)

| Via het beheerpaneel | Via code (omgevingsvariabele) | Standaard in `.env.example` |
| --- | --- | --- |
| GovChat Admin → Assistent en modellen | `N8N_ORCHESTRATOR_DISPLAY_NAME` | leeg (ingebouwde standaard) |
| GovChat Admin → Assistent en modellen | `GOVCHAT_MODEL_CHOICE_ENABLED` | `true` |
| GovChat Admin → Assistent en modellen | `GOVCHAT_MODEL_DEFAULT` | `luna` |
| GovChat Admin → Assistent en modellen | `N8N_ORCHESTRATOR_MODEL_LUNA` | `gpt-5.4` |
| GovChat Admin → Assistent en modellen | `N8N_ORCHESTRATOR_MODEL_TERRA` | `govchat-terra` |
| GovChat Admin → Assistent en modellen | `N8N_ORCHESTRATOR_MODEL_SOL` | `govchat-sol` |
| GovChat Admin → Assistent en modellen | `N8N_ORCHESTRATOR_MASTER_PROMPT` | leeg (ingebouwde standaard) |
| GovChat Admin → Assistent en modellen | `N8N_ORCHESTRATOR_IMAGE_MAX_RESOLUTION_PX` | `1568` |
| GovChat Admin → Assistent en modellen | `N8N_ORCHESTRATOR_IMAGE_DATA_URL_MAX_CHARS` | `450000` |
| GovChat Admin → Assistent en modellen | `N8N_ORCHESTRATOR_DEFAULT_TIMEZONE` | `Europe/Amsterdam` |
| GovChat Admin → Assistent en modellen | `N8N_ORCHESTRATOR_ENABLE_CALCULATOR` | `true` |
| GovChat Admin → Assistent en modellen | `N8N_ORCHESTRATOR_ENABLE_NOS_NEWS` | `true` |
| GovChat Admin → Assistent en modellen | `N8N_ORCHESTRATOR_ENABLE_L1_NEWS` | `true` |
| GovChat Admin → Assistent en modellen | `N8N_ORCHESTRATOR_ENABLE_HOLIDAYS` | `true` |
| GovChat Admin → Assistent en modellen | `N8N_ORCHESTRATOR_ENABLE_TIME` | `true` |
| GovChat Admin → Assistent en modellen | `N8N_ORCHESTRATOR_ENABLE_CHART` | `true` |
| GovChat Admin → Assistent en modellen | `N8N_ORCHESTRATOR_ENABLE_DIAGRAM` | `true` |
| GovChat Admin → Assistent en modellen | `N8N_ORCHESTRATOR_ENABLE_WETTEN` | `false` |
| GovChat Admin → Assistent en modellen | `N8N_DISABLED_WORKFLOWS` | leeg (ingebouwde standaard) |

**Alleen in `.env`:** `LITELLM_URL`, `LITELLM_API_KEY`. Adres en sleutel van de modelkoppeling zijn geheim of omgevingsspecifiek en staan nooit in het paneel.

**Alleen in `.env`:** `N8N_MANUAL_TOOL_DESCRIPTION`, `N8N_TOPDESK_TOOL_DESCRIPTION`. Een toolbeschrijving is deel van de prompt van de assistent en wordt bij het laden van de workflows ingebakken. Na een wijziging maak je n8n opnieuw aan.

**Bewaard in** `orchestrator-config.json`, `private/orchestrator-name.json`, `private/orchestrator-models.json`, `private/orchestrator-prompt.json`, `private/n8n-disabled-workflows.json` in de datamap. **Terug naar `.env`:** Override verwijderen (modelkeuze en masterprompt), Naamoverride verwijderen (naam). **Werkt:** Vanaf het volgende verzoek; herlaad de chatpagina.

Meer: [orchestrator-display-name.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/orchestrator-display-name.md), [orchestrator-model-choice.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/orchestrator-model-choice.md), [orchestrator-prompt-management.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/orchestrator-prompt-management.md), [orchestrator-utility-tools.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/orchestrator-utility-tools.md), [workflows-gericht-laden.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/workflows-gericht-laden.md).

### Apps

Welke apps in het app-menu en op het startscherm staan, in welke volgorde, en wat het startscherm toont.

![Het scherm Apps in GovChat Admin](/img/beheer/apps-editor.png)

| Via het beheerpaneel | Via code (omgevingsvariabele) | Standaard in `.env.example` |
| --- | --- | --- |
| GovChat Admin → Apps | `GOVCHAT_START_ENABLED` | leeg (ingebouwde standaard) |
| GovChat Admin → Apps | `GOVCHAT_START_TITLE` | leeg (ingebouwde standaard) |
| GovChat Admin → Apps | `GOVCHAT_START_SUBTITLE` | leeg (ingebouwde standaard) |
| GovChat Admin → Apps | `GOVCHAT_START_PROMPT_ENABLED` | leeg (ingebouwde standaard) |
| GovChat Admin → Apps | `GOVCHAT_START_SUGGESTIONS` | leeg (ingebouwde standaard) |
| GovChat Admin → Apps | `GOVCHAT_START_RECENT_ENABLED` | leeg (ingebouwde standaard) |
| GovChat Admin → Apps | `GOVCHAT_START_SAVED_PROMPTS_ENABLED` | leeg (ingebouwde standaard) |
| GovChat Admin → Apps | `GOVCHAT_START_DOCUMENTS_ENABLED` | leeg (ingebouwde standaard) |
| GovChat Admin → Apps | `GOVCHAT_START_TOPICS_ENABLED` | leeg (ingebouwde standaard) |
| GovChat Admin → Apps | `GOVCHAT_START_TOPICS_PROMPT` | leeg (ingebouwde standaard) |
| GovChat Admin → Apps | `GOVCHAT_START_ACTION_LISTS_ENABLED` | leeg (ingebouwde standaard) |

**Alleen in het beheerpaneel.** De lijst met apps zelf heeft geen omgevingsvariabele: de standaardlijst staat in overlay/defaults/apps.json in de repository. Voegt een nieuwe versie een app toe, dan komt die één keer achteraan bij een opgeslagen lijst.

**Bewaard in** `apps.json`, `apps-customized.json` in de datamap. **Terug naar `.env`:** Standaard herstellen. **Werkt:** Direct na opslaan.

Meer: [apps-en-startscherm.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/apps-en-startscherm.md).

## Voor gebruikers

### Handleiding

De handleiding en de transparantieverklaring die gebruikers in de chat zien, met concept, publicatie en eerdere versies.

![Het scherm Handleiding in GovChat Admin](/img/beheer/help-editor.png)

| Via het beheerpaneel | Via code (omgevingsvariabele) | Standaard in `.env.example` |
| --- | --- | --- |
| GovChat Admin → Handleiding | `GOVCHAT_MANUAL_HARD_DISABLED` | `false` |
| GovChat Admin → Handleiding | `GOVCHAT_MANUAL_USER_CONTEXT` | `true` |
| GovChat Admin → Handleiding | `GOVCHAT_MANUAL_CONFIG_FILE` | leeg (ingebouwde standaard) |

**Alleen in het beheerpaneel.** De teksten van de handleiding zijn te lang en te gestructureerd voor een omgevingsvariabele. De standaardtekst komt uit de repository of uit het bestand in GOVCHAT_MANUAL_CONFIG_FILE.

**Bewaard in** `manual/state.json` in de datamap. **Werkt:** Na Publiceren.

Meer: [configurable-manual.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/configurable-manual.md).

### Rondleiding

De teksten van de rondleiding voor nieuwe gebruikers en de controlevragen over werken met AI.

![Het scherm Rondleiding in GovChat Admin](/img/beheer/tour-editor.png)

**Alleen in het beheerpaneel.** De teksten zijn te lang voor een omgevingsvariabele; de standaardteksten komen uit de repository. Of de rondleiding aan staat, stel je in op het Overzicht of met GOVCHAT_TOUR_MODE en GOVCHAT_TOUR_QUIZ.

**Bewaard in** `private/tour-content.json` in de datamap. **Werkt:** Na het herladen van de chatpagina.

Meer: [rondleiding.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/rondleiding.md).

### Mededeling

Een korte mededeling boven de chat, het startscherm en de apps, met soort, begin- en eindtijd en een link.

![Het scherm Mededeling in GovChat Admin](/img/beheer/mededeling-editor.png)

| Via het beheerpaneel | Via code (omgevingsvariabele) | Standaard in `.env.example` |
| --- | --- | --- |
| GovChat Admin → Mededeling | `GOVCHAT_ANNOUNCEMENT_ENABLED` | leeg, ingebouwd: `false` |
| GovChat Admin → Mededeling | `GOVCHAT_ANNOUNCEMENT_LEVEL` | leeg (ingebouwde standaard) |
| GovChat Admin → Mededeling | `GOVCHAT_ANNOUNCEMENT_TEXT` | leeg (ingebouwde standaard) |
| GovChat Admin → Mededeling | `GOVCHAT_ANNOUNCEMENT_LINK_LABEL` | leeg (ingebouwde standaard) |
| GovChat Admin → Mededeling | `GOVCHAT_ANNOUNCEMENT_LINK_URL` | leeg (ingebouwde standaard) |
| GovChat Admin → Mededeling | `GOVCHAT_ANNOUNCEMENT_FROM` | leeg (ingebouwde standaard) |
| GovChat Admin → Mededeling | `GOVCHAT_ANNOUNCEMENT_UNTIL` | leeg (ingebouwde standaard) |
| GovChat Admin → Mededeling | `GOVCHAT_ANNOUNCEMENT_DISMISSIBLE` | leeg (ingebouwde standaard) |

**Bewaard in** `private/announcement-settings.json` in de datamap. **Terug naar `.env`:** Serverwaarde gebruiken (één keuze) of Alles terug naar de serverinstellingen. **Werkt:** Binnen ongeveer vijf minuten bij alle gebruikers.

Meer: [mededelingen.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/mededelingen.md).

## Kennis en bronnen

### Documenten

De centrale documentenbibliotheek (de kennisbank) vullen en bijhouden, en of bronnen in de chat klikbaar zijn en het originele bestand tonen.

![Het scherm Documenten in GovChat Admin](/img/beheer/document-library.png)

| Via het beheerpaneel | Via code (omgevingsvariabele) | Standaard in `.env.example` |
| --- | --- | --- |
| GovChat Admin → Documenten | `DOCUMENT_LIBRARY_SOURCE_LINKS` | leeg (ingebouwde standaard) |
| GovChat Admin → Documenten | `DOCUMENT_LIBRARY_SOURCE_ORIGINALS` | leeg (ingebouwde standaard) |

**Alleen in `.env`:** `DOCUMENT_LIBRARY_URL`, `DOCUMENT_LIBRARY_ADMIN_TOKEN`, `DOCUMENT_LIBRARY_TOOL_TOKEN`. Adres en tokens van de bibliotheekdienst zijn geheim of omgevingsspecifiek.

**Bewaard in** `private/document-library-source-links.json`, `private/document-library-source-originals.json` in de datamap. **Terug naar `.env`:** Terug naar standaard. **Werkt:** Direct na opslaan.

Meer: [document-library.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/document-library.md), [kennisbank-bronnen-in-chat.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/kennisbank-bronnen-in-chat.md).

### Overheidscrawler

Welke openbare overheidswebsites automatisch worden ingelezen, hoe vaak, en een run met de hand starten.

![Het scherm Overheidscrawler in GovChat Admin](/img/beheer/crawler-editor.png)

**Alleen in het beheerpaneel.** De lijst met toegestane websites is een keuze van de functioneel beheerder en wordt alleen in het paneel bijgehouden.

**Alleen in `.env`:** `CRAWLER_N8N_WEBHOOK_URL`, `CRAWLER_N8N_WEBHOOK_TOKEN`, `CRAWLER_INTERNAL_TOKEN`, `CRAWLER_EMBEDDING_MODEL`, `CRAWLER_RUNS_LIMIT`. Adres, tokens, model en bewaarlimiet van de crawler horen bij de inrichting van de server.

**Bewaard in** `crawler-config.json` in de datamap. **Werkt:** Bij de volgende run.

Meer: [document-library.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/document-library.md).

### Ingesthistorie

Wat er 's nachts aan bronnen is verwerkt, per run.

![Het scherm Ingesthistorie in GovChat Admin](/img/beheer/ingest-history.png)

*Alleen lezen.* Alleen-lezen overzicht. Het verschijnt alleen met de overlay docker-compose.ingest-history.yml.

Meer: [ingest-history-insights.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/ingest-history-insights.md).

### Beleidskompas

De stappen, hulpvragen, brondocumenten en prompts van het Beleidskompas, met concept, publicatie en eerdere versies.

![Het scherm Beleidskompas in GovChat Admin](/img/beheer/beleidskompas-editor.png)

**Alleen in het beheerpaneel.** De inhoud van het Beleidskompas is te groot en te gestructureerd voor omgevingsvariabelen. De standaard komt uit de repository; elke publicatie krijgt een versie waarnaar je terug kunt.

**Alleen in `.env`:** `BELEIDSKOMPAS_N8N_BASE_URL`. Het adres van n8n hoort bij de inrichting van de server.

**Bewaard in** `beleidskompas-config.json` in de datamap. **Werkt:** Na Publiceren.

Meer: [beleidskompas.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/beleidskompas.md).

## Toepassingen

### Functionaliteiten

Welke functionaliteiten aan staan, zoals de Versimpelaar, de Vertaler en Transcriptie. Staat er een uit, dan verdwijnt de app uit het menu, geeft de API 404 en biedt de assistent de tools niet meer aan. De pagina toont ook welke Compose-profielen de server daarvoor nodig heeft.

![Het scherm Functionaliteiten in GovChat Admin](/img/beheer/functionaliteiten.png)

| Via het beheerpaneel | Via code (omgevingsvariabele) | Standaard in `.env.example` |
| --- | --- | --- |
| GovChat Admin → Functionaliteiten | `GOVCHAT_FUNCTIONALITEITEN` | leeg (ingebouwde standaard) |

**Alleen in `.env`:** `COMPOSE_PROFILES`. Welke containers draaien, bepaalt Docker Compose bij het starten. Het paneel kan geen containers starten of stoppen; het toont welke profielen nodig zijn.

**Bewaard in** `private/functionaliteiten.json` in de datamap. **Terug naar `.env`:** Terug naar de serverinstellingen. **Werkt:** Het app-menu en de API direct na opslaan; de workflows en tools van de assistent bij de volgende herlaad van n8n-bootstrap.

Meer: [functionaliteiten.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/functionaliteiten.md), [kern-en-profielen.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/kern-en-profielen.md).

### Transcriptie

Bewaartermijn, standaardtaal, sjablonen, knippen bij stilte, de naam bij AI-uitwerkingen en de stukken bij een vergadering.

![Het scherm Transcriptie in GovChat Admin](/img/beheer/transcriptie-editor.png)

| Via het beheerpaneel | Via code (omgevingsvariabele) | Standaard in `.env.example` |
| --- | --- | --- |
| GovChat Admin → Transcriptie | `TRANSCRIPTIE_RETENTION_DAYS` | `30` |
| GovChat Admin → Transcriptie | `TRANSCRIPTIE_LIVE_PREVIEW` | `off` |
| GovChat Admin → Transcriptie | `TRANSCRIPTIE_CHUNK_MIN_MS` | `4000` |
| GovChat Admin → Transcriptie | `TRANSCRIPTIE_CHUNK_PAUSE_MS` | `350` |
| GovChat Admin → Transcriptie | `TRANSCRIPTIE_AI_LABEL` | leeg (ingebouwde standaard) |
| GovChat Admin → Transcriptie | `TRANSCRIPTIE_DOCUMENTS_ENABLED` | `true` |
| GovChat Admin → Transcriptie | `TRANSCRIPTIE_DOCUMENTS_MAX_COUNT` | `5` |
| GovChat Admin → Transcriptie | `TRANSCRIPTIE_DOCUMENTS_MAX_BYTES` | `10485760` |
| GovChat Admin → Transcriptie | `TRANSCRIPTIE_DOCUMENTS_MAX_CHARS` | `40000` |

**Alleen in `.env`:** `TRANSCRIPTIE_LITELLM_URL`, `TRANSCRIPTIE_LITELLM_API_KEY`, `TRANSCRIPTIE_STT_MODEL`, `TRANSCRIPTIE_LLM_MODEL`, `TRANSCRIPTIE_STT_CONCURRENCY`, `TRANSCRIPTIE_LLM_CONCURRENCY`, `TRANSCRIPTIE_RETENTION_DAYS_MAX`. Adressen, sleutels, modellen en capaciteit horen bij de inrichting van de server. De maximale bewaartermijn is een grens die de beheerder in het paneel niet mag overschrijden.

**Bewaard in** `transcriptie/admin-settings.json` in de datamap. **Werkt:** Direct na opslaan.

Meer: [transcriptie.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/transcriptie.md).

### Vertaler

Talen, standaardtaal en -toon, woorden die niet vertaald worden, limieten en bewaartermijn.

![Het scherm Vertaler in GovChat Admin](/img/beheer/vertaler-editor.png)

| Via het beheerpaneel | Via code (omgevingsvariabele) | Standaard in `.env.example` |
| --- | --- | --- |
| GovChat Admin → Vertaler | `VERTALER_ENABLED` | leeg, ingebouwd: `true` |
| GovChat Admin → Vertaler | `VERTALER_LANGUAGES` | leeg, ingebouwd: `nl,en,de,fr,es,it,pl,tr,ar,uk` |
| GovChat Admin → Vertaler | `VERTALER_DEFAULT_TARGET_LANGUAGE` | leeg, ingebouwd: `en` |
| GovChat Admin → Vertaler | `VERTALER_DEFAULT_TONE` | leeg, ingebouwd: `neutraal` |
| GovChat Admin → Vertaler | `VERTALER_DEFAULT_PRESERVED_WORDS` | leeg, ingebouwd: `[]` |
| GovChat Admin → Vertaler | `VERTALER_MODEL` | leeg, ingebouwd: `govchat-default` |
| GovChat Admin → Vertaler | `VERTALER_MAX_CHARS` | leeg, ingebouwd: `100000` |
| GovChat Admin → Vertaler | `VERTALER_MAX_UPLOAD_BYTES` | leeg, ingebouwd: `10485760` |
| GovChat Admin → Vertaler | `VERTALER_RETENTION_DAYS` | leeg, ingebouwd: `30` |
| GovChat Admin → Vertaler | `VERTALER_HISTORY_LIMIT` | leeg, ingebouwd: `50` |

**Alleen in `.env`:** `VERTALER_LITELLM_URL`, `VERTALER_LITELLM_API_KEY`, `VERTALER_EXTRACTOR_URL`. Adressen en sleutels staan nooit in het paneel.

**Bewaard in** `private/vertaler-settings.json` in de datamap. **Terug naar `.env`:** Alles terug naar de serverinstellingen. **Werkt:** Direct na opslaan.

Meer: [vertaler.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/vertaler.md).

### Anonimiseren

De app aanzetten, welke gegevens worden voorgesteld om te lakken, tekstherkenning, de vorm van de gelakte PDF en de bewaartermijn.

![Het scherm Anonimiseren in GovChat Admin](/img/beheer/anonimiseren-editor.png)

| Via het beheerpaneel | Via code (omgevingsvariabele) | Standaard in `.env.example` |
| --- | --- | --- |
| GovChat Admin → Anonimiseren | `ANONIMISEREN_ENABLED` | leeg, ingebouwd: `false` |
| GovChat Admin → Anonimiseren | `ANONIMISEREN_DETECT_KINDS` | leeg, ingebouwd: `naam,adres,telefoon,email,bsn,iban,kenteken,geboortedatum,nummer` |
| GovChat Admin → Anonimiseren | `ANONIMISEREN_KEEP_TERMS` | leeg, ingebouwd: `[]` |
| GovChat Admin → Anonimiseren | `ANONIMISEREN_OCR_ENABLED` | leeg, ingebouwd: `true` |
| GovChat Admin → Anonimiseren | `ANONIMISEREN_OCR_LANGUAGES` | leeg, ingebouwd: `nld+eng` |
| GovChat Admin → Anonimiseren | `ANONIMISEREN_OFFICE_ENABLED` | leeg, ingebouwd: `true` |
| GovChat Admin → Anonimiseren | `ANONIMISEREN_LLM_ENABLED` | leeg, ingebouwd: `false` |
| GovChat Admin → Anonimiseren | `ANONIMISEREN_MODEL` | leeg, ingebouwd: `govchat-default` |
| GovChat Admin → Anonimiseren | `ANONIMISEREN_OUTPUT_MODE` | leeg, ingebouwd: `hybride` |
| GovChat Admin → Anonimiseren | `ANONIMISEREN_OUTPUT_DPI` | leeg, ingebouwd: `200` |
| GovChat Admin → Anonimiseren | `ANONIMISEREN_BAR_STYLE` | leeg, ingebouwd: `zwart` |
| GovChat Admin → Anonimiseren | `ANONIMISEREN_SHOW_GROUND` | leeg, ingebouwd: `true` |
| GovChat Admin → Anonimiseren | `ANONIMISEREN_LEGEND_PAGE` | leeg, ingebouwd: `true` |
| GovChat Admin → Anonimiseren | `ANONIMISEREN_FINAL_CHECK_OCR_PAGES` | leeg, ingebouwd: `20` |
| GovChat Admin → Anonimiseren | `ANONIMISEREN_MAX_UPLOAD_BYTES` | leeg, ingebouwd: `26214400` |
| GovChat Admin → Anonimiseren | `ANONIMISEREN_MAX_PAGES` | leeg, ingebouwd: `200` |
| GovChat Admin → Anonimiseren | `ANONIMISEREN_RETENTION_DAYS` | leeg, ingebouwd: `14` |
| GovChat Admin → Anonimiseren | `ANONIMISEREN_HISTORY_LIMIT` | leeg, ingebouwd: `25` |

**Alleen in `.env`:** `ANONIMISEREN_SERVICE_URL`, `ANONIMISEREN_SERVICE_TOKEN`, `ANONIMISEREN_LITELLM_URL`, `ANONIMISEREN_LITELLM_API_KEY`. Adressen en sleutels van de detectieservice en het taalmodel staan nooit in het paneel.

**Bewaard in** `private/anonimiseren-settings.json` in de datamap. **Terug naar `.env`:** Alles terug naar de serverinstellingen. **Werkt:** Direct na opslaan.

Meer: [anonimiseren.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/anonimiseren.md).

### Office-documenten

Of de assistent Word, PowerPoint en Excel mag maken, met welke sjablonen, en hoe lang een gemaakt bestand te downloaden is.

![Het scherm Office-documenten in GovChat Admin](/img/beheer/office-editor.png)

| Via het beheerpaneel | Via code (omgevingsvariabele) | Standaard in `.env.example` |
| --- | --- | --- |
| GovChat Admin → Office-documenten | `GOVCHAT_OFFICE_WORD_ENABLED` | leeg (ingebouwde standaard) |
| GovChat Admin → Office-documenten | `GOVCHAT_OFFICE_WORD_TEMPLATE_MODE` | leeg (ingebouwde standaard) |
| GovChat Admin → Office-documenten | `GOVCHAT_OFFICE_POWERPOINT_ENABLED` | leeg (ingebouwde standaard) |
| GovChat Admin → Office-documenten | `GOVCHAT_OFFICE_POWERPOINT_TEMPLATE_MODE` | leeg (ingebouwde standaard) |
| GovChat Admin → Office-documenten | `GOVCHAT_OFFICE_EXCEL_ENABLED` | leeg (ingebouwde standaard) |
| GovChat Admin → Office-documenten | `GOVCHAT_OFFICE_EXCEL_TEMPLATE_MODE` | leeg (ingebouwde standaard) |
| GovChat Admin → Office-documenten | `GOVCHAT_OFFICE_FILE_TTL_HOURS` | leeg (ingebouwde standaard) |

**Bewaard in** `office-config.json` in de datamap. **Terug naar `.env`:** Terug naar serverinstellingen. **Werkt:** Direct na opslaan.

Meer: [office-documenten.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/office-documenten.md).

## Inzicht

### Waardering

Hoe vaak gebruikers een antwoord met duim omhoog of omlaag waarderen, per week en per model, app en hulpmiddel, met een markering bij elke wijziging aan de assistent. Alleen tellingen, zonder gespreksinhoud.

![Het scherm Waardering in GovChat Admin](/img/beheer/waardering.png)

| Via het beheerpaneel | Via code (omgevingsvariabele) | Standaard in `.env.example` |
| --- | --- | --- |
| GovChat Admin → Waardering | `GOVCHAT_FEEDBACK_INSIGHTS_ENABLED` | leeg (ingebouwde standaard) |
| GovChat Admin → Waardering | `GOVCHAT_INSIGHTS_MIN_GROUP` | leeg (ingebouwde standaard) |
| GovChat Admin → Waardering | `GOVCHAT_FEEDBACK_INSIGHTS_WEEKS` | leeg (ingebouwde standaard) |

**Alleen in `.env`:** `GOVCHAT_INSIGHTS_MONGO_URI`. Het adres bevat het wachtwoord van het leesaccount voor de gesprekkendatabase. Dat hoort niet in de datamap; de migratie 20261217-inzicht-leesaccount vult het.

**Bewaard in** `private/insights-settings.json` in de datamap. **Terug naar `.env`:** Terug naar de serverinstellingen. **Werkt:** Direct na opslaan.

Meer: [inzicht-waardering.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/inzicht-waardering.md).

### Gebruik

Per maand het aantal actieve gebruikers, gesprekken en vragen, het gebruik per app en hulpmiddel, en tokens en geschatte kosten per model uit LiteLLM, te downloaden als CSV. Alleen totalen, zonder gespreksinhoud.

![Het scherm Gebruik in GovChat Admin](/img/beheer/gebruik.png)

| Via het beheerpaneel | Via code (omgevingsvariabele) | Standaard in `.env.example` |
| --- | --- | --- |
| GovChat Admin → Gebruik | `GOVCHAT_USAGE_INSIGHTS_ENABLED` | leeg (ingebouwde standaard) |
| GovChat Admin → Gebruik | `GOVCHAT_USAGE_INSIGHTS_MONTHS` | leeg (ingebouwde standaard) |
| GovChat Admin → Gebruik | `GOVCHAT_INSIGHTS_MIN_GROUP` | leeg (ingebouwde standaard) |

**Alleen in `.env`:** `GOVCHAT_INSIGHTS_MONGO_URI`, `GOVCHAT_USAGE_LITELLM_KEY`. Het adres van de gesprekkendatabase en de leessleutel voor LiteLLM zijn geheimen; die horen niet in de datamap. De migraties 20261217-inzicht-leesaccount en 20261218-gebruik-kostensleutel vullen ze.

**Bewaard in** `private/insights-settings.json` in de datamap. **Terug naar `.env`:** Terug naar de serverinstellingen. **Werkt:** Direct na opslaan.

Meer: [inzicht-gebruik.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/inzicht-gebruik.md).

### Foutmeldingen

Een fout terugvinden met de referentiecode die een gebruiker bij een melding noemt, de laatste fouten bekijken, en instellen of gebruikers de code zien en hoe lang het foutregister fouten bewaart.

![Het scherm Foutmeldingen in GovChat Admin](/img/beheer/foutmeldingen.png)

| Via het beheerpaneel | Via code (omgevingsvariabele) | Standaard in `.env.example` |
| --- | --- | --- |
| GovChat Admin → Foutmeldingen | `GOVCHAT_ERROR_REFERENCE_ENABLED` | leeg (ingebouwde standaard) |
| GovChat Admin → Foutmeldingen | `GOVCHAT_ERROR_REFERENCE_RETENTION_DAYS` | leeg (ingebouwde standaard) |

**Bewaard in** `private/error-reference-settings.json` in de datamap. **Terug naar `.env`:** Terug naar de serverinstellingen. **Werkt:** Direct na opslaan; in de chat na het herladen van de pagina.

Meer: [referentiecodes.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/referentiecodes.md).

## Toegang en controle

### Toegang tot apps

Per app welke groepen of losse gebruikers hem mogen gebruiken.

![Het scherm Toegang tot apps in GovChat Admin](/img/beheer/app-access-editor.png)

| Via het beheerpaneel | Via code (omgevingsvariabele) | Standaard in `.env.example` |
| --- | --- | --- |
| GovChat Admin → Toegang tot apps | `GOVCHAT_APP_ACCESS_RULES` | leeg (ingebouwde standaard) |
| GovChat Admin → Toegang tot apps | `GOVCHAT_APP_ACCESS_USERS` | leeg (ingebouwde standaard) |
| GovChat Admin → Toegang tot apps | `GOVCHAT_APP_ACCESS_CLAIMS` | leeg, ingebouwd: `groups,roles` |

**Bewaard in** `private/app-access.json` in de datamap. **Terug naar `.env`:** Terug naar de serverinstellingen. **Werkt:** Direct na opslaan.

Meer: [toegang-tot-apps.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/toegang-tot-apps.md).

### Beheerders en rollen

Welke groepen bij de identiteitsprovider welke rol in GovChat Admin krijgen (volledig beheer, teksten en mededelingen, apps en toegang, alleen lezen), en of het gedeelde wachtwoord nog werkt. De pagina toont ook of aanmelden via de identiteitsprovider goed is ingesteld.

![Het scherm Beheerders en rollen in GovChat Admin](/img/beheer/beheerders.png)

| Via het beheerpaneel | Via code (omgevingsvariabele) | Standaard in `.env.example` |
| --- | --- | --- |
| GovChat Admin → Beheerders en rollen | `GOVCHAT_ADMIN_GROUPS_BEHEER` | leeg (ingebouwde standaard) |
| GovChat Admin → Beheerders en rollen | `GOVCHAT_ADMIN_GROUPS_TEKSTEN` | leeg (ingebouwde standaard) |
| GovChat Admin → Beheerders en rollen | `GOVCHAT_ADMIN_GROUPS_APPS` | leeg (ingebouwde standaard) |
| GovChat Admin → Beheerders en rollen | `GOVCHAT_ADMIN_GROUPS_LEZEN` | leeg (ingebouwde standaard) |
| GovChat Admin → Beheerders en rollen | `GOVCHAT_ADMIN_PASSWORD_LOGIN` | leeg (ingebouwde standaard) |

**Alleen in `.env`:** `GOVCHAT_ADMIN_OIDC_ISSUER`, `GOVCHAT_ADMIN_OIDC_CLIENT_ID`, `GOVCHAT_ADMIN_OIDC_CLIENT_SECRET`, `GOVCHAT_ADMIN_OIDC_REDIRECT_URI`, `GOVCHAT_ADMIN_OIDC_GROUPS_CLAIM`, `GOVCHAT_ADMIN_OIDC_SCOPE`, `GOVCHAT_ADMIN_OIDC_NAME_CLAIM`, `GOVCHAT_ADMIN_OIDC_BUTTON_LABEL`. De koppeling met de identiteitsprovider bepaalt hoe je bij het paneel zelf aanmeldt. Een fout in het paneel zou iedereen buitensluiten, en het clientgeheim hoort niet in de datamap.

**Bewaard in** `admin-accounts.json` in de datamap. **Terug naar `.env`:** Serverwaarde gebruiken. Het paneel weigert het gedeelde wachtwoord uit te zetten als je er zelf mee bent aangemeld of als geen groep volledig beheer heeft.. **Werkt:** Vanaf de volgende aanmelding; wie al is aangemeld, houdt hooguit 24 uur zijn oude rol.

Meer: [beheerders-en-rollen.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/beheerders-en-rollen.md).

### AVG-verzoeken

Een medewerker opzoeken, zien wat GovChat-NL van die persoon bewaart, en een export maken voor inzage of alles verwijderen. Alleen met de rol Volledig beheer.

![Het scherm AVG-verzoeken in GovChat Admin](/img/beheer/avg-verzoeken.png)

*Alleen lezen.* Geen instelling maar een handeling. Verzoeken en uitkomsten staan tijdelijk in $\{GOVCHAT_DATA_ROOT\}/privacy en worden na een uur opgeruimd; elke export en verwijdering komt in het wijzigingslogboek.

Meer: [avg-verzoeken.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/avg-verzoeken.md).

### Wijzigingslogboek

Aanmeldingen, mislukte aanmeldingen en elke wijziging in het paneel, zonder de inhoud van prompts, teksten of wachtwoorden.

![Het scherm Wijzigingslogboek in GovChat Admin](/img/beheer/audit.png)

*Alleen lezen.* Alleen-lezen. Het logboek is een vastlegging, geen instelling.

**Bewaard in** `admin-audit.jsonl` in de datamap.

Meer: [wijzigingslogboek.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/wijzigingslogboek.md).

