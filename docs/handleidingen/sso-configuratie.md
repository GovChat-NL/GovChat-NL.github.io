---
sidebar_position: 5
title: "Aanmelden met Microsoft Entra ID"
description: "Medewerkers laten inloggen met hun account van de organisatie, voor de chat en voor het beheerpaneel."
---

# Aanmelden met Microsoft Entra ID

Medewerkers melden zich in GovChat-NL aan met hun bestaande account van de organisatie (single sign-on, SSO). De chat gebruikt daarvoor OpenID Connect met Microsoft Entra ID. Deze pagina volgt versie 2026.10.0; de bronnen staan onderaan.

## 1. Registreer de app in Entra ID

1. Maak in het Microsoft Entra-beheercentrum onder **App-registraties** een nieuwe registratie, voor accounts in je eigen organisatie.
2. Voeg als omleidings-URI (type *Web*) het adres van de chat toe met `/oauth/openid/callback`, bijvoorbeeld `https://govchat.voorbeeld.nl/oauth/openid/callback`.
3. Noteer de **client-id** en de **tenant-id**, en maak onder **Certificaten en geheimen** een clientgeheim.
4. Maak onder **App-rollen** een rol met de waarde `LibreChat.Access` en wijs die toe aan de groepen die GovChat-NL mogen gebruiken. Zonder die rol kan niemand inloggen.

Gebruik je het beheerpaneel van LibreChat met SSO, voeg dan ook `/api/admin/oauth/openid/callback` toe als omleidings-URI.

## 2. Zet de waarden in `.env`

| Variabele | Waarde |
| --- | --- |
| `ENTRA_TENANT_ID` | De tenant-id. De uitgever wordt daaruit gemaakt: `https://login.microsoftonline.com/<tenant-id>/v2.0/` |
| `OPENID_CLIENT_ID` | De client-id |
| `OPENID_CLIENT_SECRET` | Het clientgeheim |
| `OPENID_SESSION_SECRET` | Een eigen `openssl rand -hex 32` |
| `OPENID_REQUIRED_ROLE` | De app-rol die toegang geeft. Standaard `LibreChat.Access` |

Optioneel:

| Variabele | Wat het doet |
| --- | --- |
| `OPENID_NAME_CLAIM` | Welke claim als naam wordt gebruikt. Met `given_name` begroet het startscherm met de voornaam. Leeg: de volledige naam |
| `OPENID_ADMIN_ROLE` | Een app-rol die in LibreChat beheerrechten geeft. Leeg: niet gebruikt |
| `OPENID_SCOPE` | Leeg: `openid profile email offline_access` |

De knop op het inlogscherm heet *Inloggen met Microsoft*. Herstart de chat na een wijziging: `docker compose up -d librechat`.

## 3. Alleen nog via SSO

Standaard staan registreren en inloggen met e-mail en wachtwoord al uit, tenzij je `DEV_SEED_ADMIN_ENABLED` hebt aangezet. Wil je dat de server lokale accounts helemaal weigert, ook in het beheerpaneel van LibreChat, start dan met het extra Compose-bestand `docker-compose.sso-only.yml`:

```sh
docker compose --env-file .env \
  -f docker-compose.yml -f docker-compose.override.yml \
  -f docker-compose.sso-only.yml up -d
```

Neem `docker-compose.override.yml` altijd mee: daarin staan de huisstijl en de Nederlandse teksten. Leg de lijst bestanden vast met `COMPOSE_FILE` in `.env`, zodat je hem niet elke keer hoeft te typen.

## 4. Beheerders in GovChat Admin

Ook het beheerpaneel van GovChat-NL kan met de accounts van de organisatie werken, met vier rollen: volledig beheer, teksten en mededelingen, apps en toegang, en alleen lezen. Je kunt dezelfde app-registratie gebruiken; voeg dan het adres van GovChat Admin met `/auth/callback` toe als omleidings-URI. De instellingen beginnen met `GOVCHAT_ADMIN_OIDC_` en `GOVCHAT_ADMIN_GROUPS_`, en zijn daarna aan te passen in **GovChat Admin → Toegang en controle → Beheerders en rollen**.

Gebruik bij Entra ID bij voorkeur app-rollen in plaats van groepen: bij meer dan 200 groepen zet Entra ID geen groepen meer in het token, en kan niemand aanmelden.

## Als het niet werkt

- **De omleidings-URI moet precies kloppen**: `https` of `http`, de hostnaam en geen extra schuine streep. Hij hoort bij het adres uit `PUBLIC_BASE_URL`.
- **Na het inloggen komt iemand niet verder**: meestal heeft de gebruiker de app-rol uit `OPENID_REQUIRED_ROLE` niet. Wijs de rol toe aan de gebruiker of zijn groep.
- **Meer details**: zet tijdelijk `DEBUG_OPENID_REQUESTS=true` en bekijk het log van de container `librechat`. Zet het daarna weer uit.

## Bronnen

- [Deploymentconfiguratie](https://github.com/GovChat-NL/GovChat-NL/blob/main/docs/deployment-configuration.md#sso-only-als-samenhangend-opt-in-beleid) en [beheerders en rollen](https://github.com/GovChat-NL/GovChat-NL/blob/main/docs/beheerders-en-rollen.md) in de hoofdrepository.
- De instellingen zelf staan in [alle omgevingsvariabelen](../beheer/omgevingsvariabelen).
