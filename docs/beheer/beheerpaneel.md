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

Startpagina met het inrichtingsoverzicht (per onderdeel ingesteld, nog standaard of bewust standaard gelaten), een tegel per onderdeel, en drie snelle instellingen: de standaardtaal van de microfoonknop, wat apps laten zien bij een gedeelde link (omschrijving, afbeelding en kleur) en of de rondleiding, de controlevragen en Wat is er nieuw aan staan.

![Het scherm Overzicht in GovChat Admin](/img/beheer/dashboard.png)

| Via het beheerpaneel | Via code (omgevingsvariabele) | Standaard in `.env.example` |
| --- | --- | --- |
| GovChat Admin → Overzicht | `APP_DESCRIPTION` | leeg (ingebouwde standaard) |
| GovChat Admin → Overzicht | `APP_IMAGE_URL` | leeg (ingebouwde standaard) |
| GovChat Admin → Overzicht | `APP_PREVIEW_COLOR` | leeg (ingebouwde standaard) |
| GovChat Admin → Overzicht | `APP_PREVIEW_IMAGE` | leeg (ingebouwde standaard) |
| GovChat Admin → Overzicht | `GOVCHAT_ADMIN_SETUP_ACCEPTED` | leeg (ingebouwde standaard) |
| GovChat Admin → Overzicht | `GOVCHAT_STT_DEFAULT_LANGUAGE` | leeg (ingebouwde standaard) |
| GovChat Admin → Overzicht | `GOVCHAT_TOUR_MODE` | leeg (ingebouwde standaard) |
| GovChat Admin → Overzicht | `GOVCHAT_TOUR_QUIZ` | leeg (ingebouwde standaard) |
| GovChat Admin → Overzicht | `GOVCHAT_TOUR_WHATS_NEW` | leeg (ingebouwde standaard) |

**Bewaard in** `admin-setup.json`, `private/speech-language.json`, `private/link-preview.json`, `private/tour.json` in de datamap. **Terug naar `.env`:** Terug naar standaard (bij gedeelde links: Terug naar serverinstellingen). **Werkt:** Spraaktaal en rondleiding na het herladen van de chatpagina; gedeelde links direct.

Meer: [beheerpaneel.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/beheerpaneel.md), [speech-to-text-language.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/speech-to-text-language.md), [LINK_PREVIEWS.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/LINK_PREVIEWS.md), [rondleiding.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/rondleiding.md).

### Dashboard

Een eigen dashboard met blokken over beveiliging, gebruik en kosten, in een licht of donker thema, met een periodekiezer, een tijdlijn, een wereldbol van verbindingen en mogelijke aanvallen met uitleg en advies. Elke beheerder kiest een voorinstelling (Overzicht, Cybersecurity, Gebruik, Kosten) of stelt zelf blokken, volgorde en grootte samen. Een beheerder kan een indeling opslaan als standaard voor iedereen en die vastzetten. Vanaf hier open je ook het maandrapport, dat je als PDF opslaat.

![Het scherm Dashboard in GovChat Admin](/img/beheer/mijn-dashboard.png)

| Via het beheerpaneel | Via code (omgevingsvariabele) | Standaard in `.env.example` |
| --- | --- | --- |
| GovChat Admin → Dashboard | `GOVCHAT_DASHBOARD_PRESET` | leeg (ingebouwde standaard) |
| GovChat Admin → Dashboard | `GOVCHAT_DASHBOARD_LOCKED` | leeg (ingebouwde standaard) |
| GovChat Admin → Dashboard | `GOVCHAT_DASHBOARD_HOME` | leeg (ingebouwde standaard) |

**Bewaard in** `private/dashboard-settings.json`, `private/dashboards.json` in de datamap. **Terug naar `.env`:** Terug naar de serverinstellingen; Mijn indeling verwijderen; Standaardindeling terug naar de voorinstelling. **Werkt:** Direct. De startpagina geldt bij de volgende aanmelding.

Meer: [dashboard.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/dashboard.md).

### Maandrapport

Een rapport over één maand met gebruik, kosten per model, kwaliteit en beveiliging, dat je via het afdrukvenster als PDF opslaat. Er is niets in te stellen.

![Het scherm Maandrapport in GovChat Admin](/img/beheer/maandrapport.png)

*Alleen lezen.* Alleen-lezen rapport. Het wordt in de browser gemaakt uit dezelfde gegevens als het dashboard en niet op de server bewaard.

Meer: [dashboard.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/dashboard.md).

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

De naam van de assistent in de chat, de modelkeuze (Luna, Terra en Sol, en Auto die per vraag kiest), de masterprompt, de limieten voor afbeeldingen, het uitwijkmodel voor als een model niet reageert of een limiet bereikt, de hulpmiddelen in de chat en welke workflows bewust uit blijven.

![Het scherm Assistent en modellen in GovChat Admin](/img/beheer/orchestrator-editor.png)

| Via het beheerpaneel | Via code (omgevingsvariabele) | Standaard in `.env.example` |
| --- | --- | --- |
| GovChat Admin → Assistent en modellen | `N8N_ORCHESTRATOR_DISPLAY_NAME` | leeg (ingebouwde standaard) |
| GovChat Admin → Assistent en modellen | `GOVCHAT_MODEL_CHOICE_ENABLED` | `true` |
| GovChat Admin → Assistent en modellen | `GOVCHAT_MODEL_DEFAULT` | `luna` |
| GovChat Admin → Assistent en modellen | `GOVCHAT_MODEL_AUTO_ENABLED` | `false` |
| GovChat Admin → Assistent en modellen | `GOVCHAT_MODEL_AUTO_DEFAULT` | `false` |
| GovChat Admin → Assistent en modellen | `GOVCHAT_MODEL_AUTO_MODELS` | `luna,terra,sol` |
| GovChat Admin → Assistent en modellen | `GOVCHAT_MODEL_AUTO_LABEL` | leeg (ingebouwde standaard) |
| GovChat Admin → Assistent en modellen | `GOVCHAT_MODEL_AUTO_DESCRIPTION` | leeg (ingebouwde standaard) |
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
| GovChat Admin → Assistent en modellen | `N8N_ORCHESTRATOR_ENABLE_WETTEN_INDEX` | `false` |
| GovChat Admin → Assistent en modellen | `N8N_ORCHESTRATOR_ENABLE_OVERHEIDSORGANISATIES` | `false` |
| GovChat Admin → Assistent en modellen | `N8N_ORCHESTRATOR_ENABLE_ALGORITMEREGISTER` | `false` |
| GovChat Admin → Assistent en modellen | `N8N_ORCHESTRATOR_ENABLE_RDW` | `false` |
| GovChat Admin → Assistent en modellen | `N8N_DISABLED_WORKFLOWS` | leeg (ingebouwde standaard) |
| GovChat Admin → Assistent en modellen | `N8N_ORCHESTRATOR_ENABLE_BEKENDMAKINGEN` | `false` |
| GovChat Admin → Assistent en modellen | `N8N_BEKENDMAKINGEN_OWN_ORGANISATIONS` | leeg (ingebouwde standaard) |
| GovChat Admin → Assistent en modellen | `N8N_BEKENDMAKINGEN_EXCLUDED_TYPES` | leeg (ingebouwde standaard) |
| GovChat Admin → Assistent en modellen | `N8N_BEKENDMAKINGEN_DEFAULT_MONTHS` | `12` |
| GovChat Admin → Assistent en modellen | `N8N_BEKENDMAKINGEN_MAX_RESULTS` | `10` |
| GovChat Admin → Assistent en modellen | `N8N_BEKENDMAKINGEN_MAX_READ_CHARS` | `20000` |
| GovChat Admin → Assistent en modellen | `N8N_BEKENDMAKINGEN_CACHE_SECONDS` | `300` |
| GovChat Admin → Assistent en modellen | `N8N_ORCHESTRATOR_ENABLE_LOKALE_REGELGEVING` | `false` |
| GovChat Admin → Assistent en modellen | `N8N_LOKALE_REGELGEVING_OWN_ORGANISATIONS` | leeg (ingebouwde standaard) |
| GovChat Admin → Assistent en modellen | `N8N_LOKALE_REGELGEVING_DEFAULT_OWN` | `true` |
| GovChat Admin → Assistent en modellen | `DOCUMENT_OCR_PROVIDER` | leeg (ingebouwde standaard) |
| GovChat Admin → Assistent en modellen | `DOCUMENT_OCR_MODEL` | leeg (ingebouwde standaard) |
| GovChat Admin → Assistent en modellen | `DOCUMENT_OCR_MAX_PAGES` | leeg (ingebouwde standaard) |
| GovChat Admin → Assistent en modellen | `DOCUMENT_OCR_TIMEOUT_MS` | leeg (ingebouwde standaard) |
| GovChat Admin → Assistent en modellen | `DOCUMENT_FIGURES_ENABLED` | leeg (ingebouwde standaard) |
| GovChat Admin → Assistent en modellen | `DOCUMENT_FIGURES_MODEL` | leeg (ingebouwde standaard) |
| GovChat Admin → Assistent en modellen | `DOCUMENT_FIGURES_MAX_PAGES` | leeg (ingebouwde standaard) |
| GovChat Admin → Assistent en modellen | `DOCUMENT_FIGURES_TIMEOUT_MS` | leeg (ingebouwde standaard) |
| GovChat Admin → Assistent en modellen | `N8N_ORCHESTRATOR_ENABLE_RECHTSPRAAK` | `false` |
| GovChat Admin → Assistent en modellen | `RECHTSPRAAK_MAX_RESULTS` | `10` |
| GovChat Admin → Assistent en modellen | `RECHTSPRAAK_DEFAULT_MONTHS` | `24` |
| GovChat Admin → Assistent en modellen | `RECHTSPRAAK_MAX_TEXT_CHARS` | `8000` |
| GovChat Admin → Assistent en modellen | `N8N_ORCHESTRATOR_ENABLE_KVK` | `false` |
| GovChat Admin → Assistent en modellen | `KVK_MAX_RESULTS` | `10` |
| GovChat Admin → Assistent en modellen | `N8N_ORCHESTRATOR_ENABLE_RUIMTELIJKE_PLANNEN` | `false` |
| GovChat Admin → Assistent en modellen | `RUIMTELIJKE_PLANNEN_MAX_RESULTS` | `10` |
| GovChat Admin → Assistent en modellen | `RUIMTELIJKE_PLANNEN_ADDRESS_LOOKUP` | `true` |
| GovChat Admin → Assistent en modellen | `N8N_ORCHESTRATOR_ENABLE_KNMI` | `false` |
| GovChat Admin → Assistent en modellen | `KNMI_DEFAULT_STATION` | leeg (ingebouwde standaard) |
| GovChat Admin → Assistent en modellen | `KNMI_MAX_YEARS` | `30` |
| GovChat Admin → Assistent en modellen | `N8N_ORCHESTRATOR_ENABLE_ERFGOED` | `false` |
| GovChat Admin → Assistent en modellen | `ERFGOED_MAX_RESULTS` | `20` |
| GovChat Admin → Assistent en modellen | `ERFGOED_ADDRESS_LOOKUP` | `true` |
| GovChat Admin → Assistent en modellen | `N8N_ORCHESTRATOR_ENABLE_TED` | `false` |
| GovChat Admin → Assistent en modellen | `TED_MAX_RESULTS` | `10` |
| GovChat Admin → Assistent en modellen | `TED_DEFAULT_COUNTRY` | leeg (ingebouwde standaard) |
| GovChat Admin → Assistent en modellen | `LITELLM_FALLBACKS` | leeg (ingebouwde standaard) |
| GovChat Admin → Assistent en modellen | `LITELLM_FALLBACK_RETRIES` | leeg (ingebouwde standaard) |

**Alleen in `.env`:** `LITELLM_URL`, `LITELLM_API_KEY`. Adres en sleutel van de modelkoppeling zijn geheim of omgevingsspecifiek en staan nooit in het paneel.

**Alleen in `.env`:** `DOCUMENT_OCR_LITELLM_URL`, `DOCUMENT_OCR_LITELLM_API_KEY`. Adres en sleutel waarmee de uitleesdienst het OCR-model via LiteLLM aanroept. Leeg betekent LITELLM_URL en LITELLM_API_KEY.

**Alleen in `.env`:** `WETTEN_INDEX_EMBEDDING_MODEL`, `WETTEN_INDEX_QDRANT_API_KEY`, `WETTEN_INDEX_TYPES`, `WETTEN_INDEX_INTERVAL_HOURS`, `WETTEN_INDEX_PAUSE_SECONDS`, `WETTEN_INDEX_MAX_LAWS_PER_RUN`. Instellingen van de dienst wetten-index, die buiten het paneel draait. Het embeddingmodel moet in de dienst en het paneel gelijk zijn; een wissel bouwt de index opnieuw op.

**Alleen in `.env`:** `N8N_MANUAL_TOOL_DESCRIPTION`, `N8N_TOPDESK_TOOL_DESCRIPTION`. Een toolbeschrijving is deel van de prompt van de assistent en wordt bij het laden van de workflows ingebakken. Na een wijziging maak je n8n opnieuw aan.

**Alleen in `.env`:** `KVK_API_KEY`, `RUIMTELIJKE_PLANNEN_API_KEY`, `KNMI_API_KEY`, `RECHTSPRAAK_API_BASE_URL`, `KVK_OPEN_DATA_BASE_URL`, `KVK_API_BASE_URL`, `RUIMTELIJKE_PLANNEN_API_BASE_URL`, `KNMI_EDR_BASE_URL`, `KNMI_EDR_COLLECTION`, `ERFGOED_API_BASE_URL`, `TED_API_BASE_URL`, `KOPPELINGEN_GEOCODER_URL`. Sleutels en bronadressen van de externe koppelingen zijn geheim of omgevingsspecifiek. Het paneel toont alleen of een sleutel is ingesteld en kan de verbinding testen.

**Bewaard in** `orchestrator-config.json`, `private/orchestrator-name.json`, `private/orchestrator-models.json`, `private/orchestrator-auto.json`, `private/orchestrator-prompt.json`, `private/n8n-disabled-workflows.json`, `private/document-ocr.json`, `private/model-fallbacks.json` in de datamap. **Terug naar `.env`:** Override verwijderen (modelkeuze en masterprompt), Naamoverride verwijderen (naam). **Werkt:** Vanaf het volgende verzoek; herlaad de chatpagina.

Meer: [orchestrator-display-name.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/orchestrator-display-name.md), [orchestrator-model-choice.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/orchestrator-model-choice.md), [orchestrator-prompt-management.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/orchestrator-prompt-management.md), [orchestrator-utility-tools.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/orchestrator-utility-tools.md), [officiele-bekendmakingen.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/officiele-bekendmakingen.md), [lokale-regelgeving.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/lokale-regelgeving.md), [workflows-gericht-laden.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/workflows-gericht-laden.md), [tekstherkenning.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/tekstherkenning.md), [externe-koppelingen.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/externe-koppelingen.md), [rechtspraak.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/rechtspraak.md), [kvk-handelsregister.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/kvk-handelsregister.md), [ruimtelijke-plannen.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/ruimtelijke-plannen.md), [knmi.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/knmi.md), [erfgoed.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/erfgoed.md), [ted-aanbestedingen.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/ted-aanbestedingen.md), [uitwijkmodel.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/uitwijkmodel.md).

### Apps

Welke apps in het app-menu en op het startscherm staan, in welke volgorde, en wat het startscherm toont.

![Het scherm Apps in GovChat Admin](/img/beheer/apps-editor.png)

| Via het beheerpaneel | Via code (omgevingsvariabele) | Standaard in `.env.example` |
| --- | --- | --- |
| GovChat Admin → Apps | `GOVCHAT_START_ENABLED` | leeg (ingebouwde standaard) |
| GovChat Admin → Apps | `GOVCHAT_START_TITLE` | leeg (ingebouwde standaard) |
| GovChat Admin → Apps | `GOVCHAT_START_SUBTITLE` | leeg (ingebouwde standaard) |
| GovChat Admin → Apps | `GOVCHAT_START_GREETING_ENABLED` | leeg (ingebouwde standaard) |
| GovChat Admin → Apps | `GOVCHAT_START_TOOLS_ENABLED` | leeg (ingebouwde standaard) |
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

De teksten van de rondleiding voor nieuwe gebruikers, de controlevragen over werken met AI, de teksten en voorbeeldvragen van Wat is er nieuw, en de teksten van de rondleidingen van het startscherm en de apps.

![Het scherm Rondleiding in GovChat Admin](/img/beheer/tour-editor.png)

**Alleen in het beheerpaneel.** De teksten zijn te lang voor een omgevingsvariabele; de standaardteksten komen uit de repository. Of de rondleiding aan staat, stel je in op het Overzicht of met GOVCHAT_TOUR_MODE, GOVCHAT_TOUR_QUIZ en GOVCHAT_TOUR_WHATS_NEW.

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

### Vectordatabases

Gevulde Qdrant-collecties delen tussen prod en dev via releases in een private GitHub-repository. Toont de rol van deze server, de laatste ronde en de actieve versie, start een ronde met de hand, zet op dev terug naar de vorige versie, en stelt het schema en de bewaartermijnen in.

![Het scherm Vectordatabases in GovChat Admin](/img/beheer/vector-sync.png)

| Via het beheerpaneel | Via code (omgevingsvariabele) | Standaard in `.env.example` |
| --- | --- | --- |
| GovChat Admin → Vectordatabases | `VECTOR_SYNC_SCHEDULE` | `off` |
| GovChat Admin → Vectordatabases | `VECTOR_SYNC_HOUR` | `5` |
| GovChat Admin → Vectordatabases | `VECTOR_SYNC_WEEKDAY` | `7` |
| GovChat Admin → Vectordatabases | `VECTOR_SYNC_KEEP_RELEASES` | `4` |
| GovChat Admin → Vectordatabases | `VECTOR_SYNC_KEEP_COLLECTIONS` | `1` |
| GovChat Admin → Vectordatabases | `VECTOR_SYNC_PIN_TAG` | leeg (ingebouwde standaard) |

**Alleen in `.env`:** `VECTOR_SYNC_MODE`, `VECTOR_SYNC_REPO`, `VECTOR_SYNC_GITHUB_TOKEN`, `VECTOR_SYNC_COLLECTIONS`, `VECTOR_SYNC_STATE_ACCESS`, `VECTOR_SYNC_REPLACE_EXISTING`. Deze bepalen welke data de server verlaat of overschrijft, en het token is een geheim. Ze staan daarom alleen in .env. De dienst vector-sync bewaart de paneelinstellingen in zijn eigen volume (settings.json), niet in de datamap van het paneel.

**Terug naar `.env`:** Terug naar de serverinstellingen. **Werkt:** Direct: de dienst kijkt elke minuut of er een ronde moet starten.

Meer: [vectordatabases-synchroniseren.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/vectordatabases-synchroniseren.md).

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

### Vergelijken

De app aanzetten, de koppen van de was-wordt-tabel, de toelichting door AI, limieten en bewaartermijn.

![Het scherm Vergelijken in GovChat Admin](/img/beheer/vergelijken-editor.png)

| Via het beheerpaneel | Via code (omgevingsvariabele) | Standaard in `.env.example` |
| --- | --- | --- |
| GovChat Admin → Vergelijken | `VERGELIJKEN_ENABLED` | leeg, ingebouwd: `false` |
| GovChat Admin → Vergelijken | `VERGELIJKEN_ORCHESTRATOR_HINT` | leeg, ingebouwd: `true` |
| GovChat Admin → Vergelijken | `VERGELIJKEN_LABEL_OLD` | leeg, ingebouwd: `Was` |
| GovChat Admin → Vergelijken | `VERGELIJKEN_LABEL_NEW` | leeg, ingebouwd: `Wordt` |
| GovChat Admin → Vergelijken | `VERGELIJKEN_AI_ENABLED` | leeg, ingebouwd: `true` |
| GovChat Admin → Vergelijken | `VERGELIJKEN_AI_DEFAULT` | leeg, ingebouwd: `false` |
| GovChat Admin → Vergelijken | `VERGELIJKEN_MODEL` | leeg, ingebouwd: `govchat-default` |
| GovChat Admin → Vergelijken | `VERGELIJKEN_MAX_EXPLAIN_ROWS` | leeg, ingebouwd: `200` |
| GovChat Admin → Vergelijken | `VERGELIJKEN_CONCURRENCY` | leeg, ingebouwd: `2` |
| GovChat Admin → Vergelijken | `VERGELIJKEN_TIMEOUT_MS` | leeg, ingebouwd: `120000` |
| GovChat Admin → Vergelijken | `VERGELIJKEN_MAX_CHARS` | leeg, ingebouwd: `200000` |
| GovChat Admin → Vergelijken | `VERGELIJKEN_MAX_UPLOAD_BYTES` | leeg, ingebouwd: `10485760` |
| GovChat Admin → Vergelijken | `VERGELIJKEN_RETENTION_DAYS` | leeg, ingebouwd: `30` |
| GovChat Admin → Vergelijken | `VERGELIJKEN_HISTORY_LIMIT` | leeg, ingebouwd: `25` |

**Alleen in `.env`:** `VERGELIJKEN_LITELLM_URL`, `VERGELIJKEN_LITELLM_API_KEY`, `VERGELIJKEN_EXTRACTOR_URL`. Adressen en sleutels staan nooit in het paneel.

**Bewaard in** `private/vergelijken-settings.json` in de datamap. **Terug naar `.env`:** Alles terug naar de serverinstellingen. **Werkt:** Direct na opslaan.

Meer: [vergelijken.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/vergelijken.md).

### Anonimiseren

De app aanzetten, persoonsgegevens verbergen in de chat, welke gegevens worden voorgesteld om te lakken, tekstherkenning, de vorm van de gelakte PDF en de bewaartermijn.

![Het scherm Anonimiseren in GovChat Admin](/img/beheer/anonimiseren-editor.png)

| Via het beheerpaneel | Via code (omgevingsvariabele) | Standaard in `.env.example` |
| --- | --- | --- |
| GovChat Admin → Anonimiseren | `ANONIMISEREN_ENABLED` | leeg, ingebouwd: `false` |
| GovChat Admin → Anonimiseren | `ANONIMISEREN_CHAT_MASK_ENABLED` | leeg, ingebouwd: `false` |
| GovChat Admin → Anonimiseren | `ANONIMISEREN_CHAT_MASK_DEFAULT_ON` | leeg, ingebouwd: `true` |
| GovChat Admin → Anonimiseren | `ANONIMISEREN_CHAT_MASK_ALWAYS_ON` | leeg, ingebouwd: `false` |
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

### Alt-teksten

De app aanzetten, het model en de schrijfwijzer, welke bestanden zijn toegestaan, de limieten en de bewaartermijn.

![Het scherm Alt-teksten in GovChat Admin](/img/beheer/alt-teksten-editor.png)

| Via het beheerpaneel | Via code (omgevingsvariabele) | Standaard in `.env.example` |
| --- | --- | --- |
| GovChat Admin → Alt-teksten | `ALT_TEKSTEN_ENABLED` | leeg, ingebouwd: `false` |
| GovChat Admin → Alt-teksten | `ALT_TEKSTEN_ORCHESTRATOR_HINT` | leeg, ingebouwd: `true` |
| GovChat Admin → Alt-teksten | `ALT_TEKSTEN_MODEL` | leeg, ingebouwd: `govchat-default` |
| GovChat Admin → Alt-teksten | `ALT_TEKSTEN_EXTERNAL_MODEL` | leeg, ingebouwd: `true` |
| GovChat Admin → Alt-teksten | `ALT_TEKSTEN_INSTRUCTION` | leeg (ingebouwde standaard) |
| GovChat Admin → Alt-teksten | `ALT_TEKSTEN_DEFAULT_CONTEXT` | leeg, ingebouwd: `website` |
| GovChat Admin → Alt-teksten | `ALT_TEKSTEN_MAX_ALT_CHARS` | leeg, ingebouwd: `150` |
| GovChat Admin → Alt-teksten | `ALT_TEKSTEN_DOCX_ENABLED` | leeg, ingebouwd: `true` |
| GovChat Admin → Alt-teksten | `ALT_TEKSTEN_PDF_ENABLED` | leeg, ingebouwd: `true` |
| GovChat Admin → Alt-teksten | `ALT_TEKSTEN_MAX_UPLOAD_BYTES` | leeg, ingebouwd: `26214400` |
| GovChat Admin → Alt-teksten | `ALT_TEKSTEN_MAX_IMAGES` | leeg, ingebouwd: `100` |
| GovChat Admin → Alt-teksten | `ALT_TEKSTEN_MAX_PAGES` | leeg, ingebouwd: `300` |
| GovChat Admin → Alt-teksten | `ALT_TEKSTEN_CONCURRENCY` | leeg, ingebouwd: `2` |
| GovChat Admin → Alt-teksten | `ALT_TEKSTEN_IMAGE_CONCURRENCY` | leeg, ingebouwd: `3` |
| GovChat Admin → Alt-teksten | `ALT_TEKSTEN_TIMEOUT_MS` | leeg, ingebouwd: `90000` |
| GovChat Admin → Alt-teksten | `ALT_TEKSTEN_RETENTION_DAYS` | leeg, ingebouwd: `7` |
| GovChat Admin → Alt-teksten | `ALT_TEKSTEN_HISTORY_LIMIT` | leeg, ingebouwd: `25` |

**Alleen in `.env`:** `ALT_TEKSTEN_LITELLM_URL`, `ALT_TEKSTEN_LITELLM_API_KEY`. Adressen en sleutels staan nooit in het paneel.

**Bewaard in** `private/alt-teksten-settings.json` in de datamap. **Terug naar `.env`:** Alles terug naar de serverinstellingen. **Werkt:** Direct na opslaan.

Meer: [alt-teksten.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/alt-teksten.md).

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
| GovChat Admin → Waardering | `GOVCHAT_FEEDBACK_SUGGESTIONS_ENABLED` | leeg (ingebouwde standaard) |
| GovChat Admin → Waardering | `GOVCHAT_FEEDBACK_SUGGESTIONS_MAX` | leeg (ingebouwde standaard) |

**Alleen in `.env`:** `GOVCHAT_INSIGHTS_MONGO_URI`. Het adres bevat het wachtwoord van het leesaccount voor de gesprekkendatabase. Dat hoort niet in de datamap; de migratie 20261217-inzicht-leesaccount vult het.

**Bewaard in** `private/insights-settings.json` in de datamap. **Terug naar `.env`:** Terug naar de serverinstellingen. **Werkt:** Direct na opslaan.

Meer: [inzicht-waardering.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/inzicht-waardering.md), [feedbacksuggesties.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/feedbacksuggesties.md).

### Gebruik

Per maand het aantal actieve gebruikers, gesprekken en vragen, het gebruik per app en hulpmiddel, en tokens en geschatte kosten per model uit LiteLLM, te downloaden als CSV. Daarnaast adoptie, kosten per actieve gebruiker en het maandbudget, het gebruik van de apps buiten de chat (taken, mislukt, duur), de responstijd per model met een waarschuwing als een model trager wordt, en uploads per week en soort. Alleen totalen, zonder gespreksinhoud.

![Het scherm Gebruik in GovChat Admin](/img/beheer/gebruik.png)

| Via het beheerpaneel | Via code (omgevingsvariabele) | Standaard in `.env.example` |
| --- | --- | --- |
| GovChat Admin → Gebruik | `GOVCHAT_USAGE_INSIGHTS_ENABLED` | leeg (ingebouwde standaard) |
| GovChat Admin → Gebruik | `GOVCHAT_USAGE_INSIGHTS_MONTHS` | leeg (ingebouwde standaard) |
| GovChat Admin → Gebruik | `GOVCHAT_INSIGHTS_MIN_GROUP` | leeg (ingebouwde standaard) |
| GovChat Admin → Gebruik | `GOVCHAT_USAGE_SLOW_FACTOR` | leeg (ingebouwde standaard) |
| GovChat Admin → Gebruik | `GOVCHAT_USAGE_TARGET_USERS` | leeg (ingebouwde standaard) |
| GovChat Admin → Gebruik | `GOVCHAT_USAGE_MONTHLY_BUDGET` | leeg (ingebouwde standaard) |

**Alleen in `.env`:** `GOVCHAT_INSIGHTS_MONGO_URI`, `GOVCHAT_USAGE_LITELLM_KEY`. Het adres van de gesprekkendatabase en de leessleutel voor LiteLLM zijn geheimen; die horen niet in de datamap. De migraties 20261217-inzicht-leesaccount en 20261218-gebruik-kostensleutel vullen ze.

**Bewaard in** `private/insights-settings.json`, `private/app-usage.json`, `private/tool-calls.json` in de datamap. **Terug naar `.env`:** Terug naar de serverinstellingen. **Werkt:** Direct na opslaan.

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

### Beveiliging

Aanmeldingen op het beheerpaneel (ook mislukte en vanaf nieuwe adressen), een kaart per plaats van aanmeldingen en bezoek, een controle van de beveiligingsinstellingen, gevoelige wijzigingen van de laatste 30 dagen en de actieve sessies, met een knop om een sessie af te melden. Hier stel je ook in vanaf welke netwerken het paneel bereikbaar is.

![Het scherm Beveiliging in GovChat Admin](/img/beheer/beveiliging.png)

| Via het beheerpaneel | Via code (omgevingsvariabele) | Standaard in `.env.example` |
| --- | --- | --- |
| GovChat Admin → Beveiliging | `GOVCHAT_SECURITY_OVERVIEW_ENABLED` | leeg (ingebouwde standaard) |
| GovChat Admin → Beveiliging | `GOVCHAT_SECURITY_MAP_ENABLED` | leeg (ingebouwde standaard) |
| GovChat Admin → Beveiliging | `GOVCHAT_SECURITY_MAP_MIN_GROUP` | leeg (ingebouwde standaard) |
| GovChat Admin → Beveiliging | `GOVCHAT_SECURITY_MAP_ADMIN_FAILURE_CITIES` | leeg (ingebouwde standaard) |
| GovChat Admin → Beveiliging | `GOVCHAT_SECURITY_MAP_RETENTION_DAYS` | leeg (ingebouwde standaard) |
| GovChat Admin → Beveiliging | `GOVCHAT_ADMIN_ALLOWED_NETWORKS` | leeg (ingebouwde standaard) |

**Alleen in `.env`:** `GOVCHAT_ADMIN_TRUSTED_PROXIES`, `GOVCHAT_VISIT_LOG_PORT`, `GOVCHAT_VISIT_LOG_ENABLED`, `GOVCHAT_VISIT_LOG_TARGET`. Deze waarden bepalen hoe de server en de proxy zijn opgebouwd. Een verkeerd ingestelde vertrouwde proxy laat bezoekers hun adres vervalsen, en nginx leest zijn instellingen alleen bij het starten.

**Bewaard in** `private/security-settings.json` in de datamap. **Terug naar `.env`:** Serverwaarde gebruiken. Het paneel weigert een lijst met netwerken waar je eigen adres niet in staat.. **Werkt:** Direct. Een nieuwe lijst met netwerken geldt meteen, ook voor wie al is aangemeld.

Meer: [beveiliging.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/beveiliging.md).

### Signalering

Signalen die aandacht vragen (mislukte aanmeldingen, geweigerde toegang, fouten, teksten die het filter van de AI-aanbieder tegenhield, kostenpieken, de back-up), de leeftijd en vervaldatum van sleutels en tokens, de meldkanalen (mail, webhook, SIEM) met een knop voor een testmelding, en de geschiedenis van meldingen. Hier stel je de grenzen, de ontvangers en de vervaldatums in.

![Het scherm Signalering in GovChat Admin](/img/beheer/signalering.png)

| Via het beheerpaneel | Via code (omgevingsvariabele) | Standaard in `.env.example` |
| --- | --- | --- |
| GovChat Admin → Signalering | `GOVCHAT_ALERTS_ENABLED` | leeg (ingebouwde standaard) |
| GovChat Admin → Signalering | `GOVCHAT_ALERT_RECIPIENTS` | leeg (ingebouwde standaard) |
| GovChat Admin → Signalering | `GOVCHAT_ALERT_MIN_SEVERITY` | leeg (ingebouwde standaard) |
| GovChat Admin → Signalering | `GOVCHAT_ALERT_FAILED_LOGINS_PER_HOUR` | leeg (ingebouwde standaard) |
| GovChat Admin → Signalering | `GOVCHAT_ALERT_NEW_COUNTRY_LOGIN` | leeg (ingebouwde standaard) |
| GovChat Admin → Signalering | `GOVCHAT_ALERT_SENSITIVE_CHANGES` | leeg (ingebouwde standaard) |
| GovChat Admin → Signalering | `GOVCHAT_ALERT_ERRORS_PER_HOUR` | leeg (ingebouwde standaard) |
| GovChat Admin → Signalering | `GOVCHAT_ALERT_FILTER_BLOCKS_PER_DAY` | leeg (ingebouwde standaard) |
| GovChat Admin → Signalering | `GOVCHAT_ALERT_COST_FACTOR` | leeg (ingebouwde standaard) |
| GovChat Admin → Signalering | `GOVCHAT_ALERT_COOLDOWN_MINUTES` | leeg (ingebouwde standaard) |
| GovChat Admin → Signalering | `GOVCHAT_SECRET_MAX_AGE_DAYS` | leeg (ingebouwde standaard) |
| GovChat Admin → Signalering | `GOVCHAT_SECRET_EXPIRY_WARN_DAYS` | leeg (ingebouwde standaard) |
| GovChat Admin → Signalering | `GOVCHAT_SECRET_EXPIRY` | leeg (ingebouwde standaard) |
| GovChat Admin → Signalering | `GOVCHAT_SIEM_ENABLED` | leeg (ingebouwde standaard) |

**Alleen in `.env`:** `GOVCHAT_ALERT_WEBHOOK_URL`, `GOVCHAT_SMTP_HOST`, `GOVCHAT_SMTP_PORT`, `GOVCHAT_SMTP_SECURE`, `GOVCHAT_SMTP_FROM`, `GOVCHAT_SMTP_USER`, `GOVCHAT_SMTP_PASSWORD`, `GOVCHAT_SMTP_ALLOW_PLAIN`, `GOVCHAT_SIEM_SYSLOG`, `GOVCHAT_SIEM_PROTOCOL`. Waar meldingen en het logboek naartoe gaan, staat bewust alleen in de serverinstellingen. Zo kan niemand die het paneel overneemt meldingen of het wijzigingslogboek naar een eigen adres omleiden, en blijft het wachtwoord van de mailserver uit het paneel.

**Bewaard in** `private/alert-settings.json` in de datamap. **Terug naar `.env`:** Serverwaarde gebruiken.. **Werkt:** Direct. Nieuwe grenzen gelden bij de volgende berekening (elke vijf minuten) en bij de volgende gebeurtenis in het logboek.

Meer: [signalering.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/signalering.md).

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

### Archief en bewaartermijnen

De bewaartermijnen van gesprekken, uploads, prompts en gemaakte afbeeldingen, de gegevens voor de MDTO-metagegevens van een pakket voor het archief (archiefvormer, selectielijst en categorie), de knop Bewaren voor het archief, en de verantwoording van vernietiging per opruimronde, te downloaden als CSV of JSON.

![Het scherm Archief en bewaartermijnen in GovChat Admin](/img/beheer/archief.png)

| Via het beheerpaneel | Via code (omgevingsvariabele) | Standaard in `.env.example` |
| --- | --- | --- |
| GovChat Admin → Archief en bewaartermijnen | `GOVCHAT_CHAT_RETENTION_HOURS` | `720` |
| GovChat Admin → Archief en bewaartermijnen | `GOVCHAT_UPLOAD_RETENTION_DAYS` | `30` |
| GovChat Admin → Archief en bewaartermijnen | `GOVCHAT_PROMPT_RETENTION_DAYS` | `730` |
| GovChat Admin → Archief en bewaartermijnen | `GOVCHAT_GENERATED_IMAGE_RETENTION_DAYS` | `30` |
| GovChat Admin → Archief en bewaartermijnen | `GOVCHAT_ARCHIEF_KNOP` | leeg (ingebouwde standaard) |
| GovChat Admin → Archief en bewaartermijnen | `GOVCHAT_ARCHIEF_ARCHIEFVORMER` | leeg (ingebouwde standaard) |
| GovChat Admin → Archief en bewaartermijnen | `GOVCHAT_ARCHIEF_ARCHIEFVORMER_ID` | leeg (ingebouwde standaard) |
| GovChat Admin → Archief en bewaartermijnen | `GOVCHAT_ARCHIEF_SELECTIELIJST` | leeg (ingebouwde standaard) |
| GovChat Admin → Archief en bewaartermijnen | `GOVCHAT_ARCHIEF_CATEGORIE` | leeg (ingebouwde standaard) |

**Bewaard in** `private/archief-settings.json` in de datamap. **Terug naar `.env`:** Serverwaarde gebruiken (één keuze) of Alles terug naar de serverinstellingen. **Werkt:** Bewaartermijnen bij de volgende opruimronde (standaard binnen een uur); de gegevens voor het archief en de knop direct.

Meer: [archief.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/archief.md), [compliance/archiefwet.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/compliance/archiefwet.md), [retention-policy.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/retention-policy.md).

### Wijzigingslogboek

Aanmeldingen, mislukte aanmeldingen en elke wijziging in het paneel, zonder de inhoud van prompts, teksten of wachtwoorden.

![Het scherm Wijzigingslogboek in GovChat Admin](/img/beheer/audit.png)

*Alleen lezen.* Alleen-lezen. Het logboek is een vastlegging, geen instelling.

**Bewaard in** `admin-audit.jsonl` in de datamap.

Meer: [wijzigingslogboek.md](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/wijzigingslogboek.md).

