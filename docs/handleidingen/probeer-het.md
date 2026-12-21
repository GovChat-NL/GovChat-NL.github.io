---
sidebar_position: 0
title: "Probeer het in tien minuten"
description: "GovChat-NL op je eigen laptop zien werken met alleen Docker, zonder modelaanbieder, sleutels of eigen gegevens."
---

# Probeer het in tien minuten

Wil je GovChat-NL zien werken voordat je een echte installatie inricht? Met één opdracht draait de chat op je eigen laptop. Je hebt alleen Docker nodig: geen modelaanbieder, geen sleutels en geen eigen gegevens.

:::info[Ontwikkelversie]
De demo zit in de ontwikkelversie (de `dev`-branch) en komt met de volgende release in de huidige versie.
:::

:::warning[Alleen om rond te kijken]
De demo heeft één verzonnen gebruiker en een nepmodel dat vaste voorbeeldantwoorden geeft. Hij is niet voor productie: voer er geen echte gegevens in. Een echte installatie begint bij de [snelle start](./librechat-pre-release).
:::

## Starten

Je hebt Docker Desktop (of Docker Engine met de Compose-plugin), `git` en `make` nodig.

```sh
git clone https://github.com/GovChat-NL/GovChat-NL.git
cd GovChat-NL
make demo
```

De eerste keer haalt Docker de images op; dat duurt een paar minuten. Daarna toont `make demo` het adres (`http://localhost:3080`), het e-mailadres en het wachtwoord. Log in en stel een vraag, bijvoorbeeld "Vat dit memo samen" of "Geef een tabel met cijfers".

![De demo op een laptop: een vraag om een memo samen te vatten en het voorbeeldantwoord van het nepmodel, met onderaan de melding dat het een demo is](/img/probeer-het/demo-laptop.jpg)

## Wat je ziet

- **De chat zelf**, zoals gebruikers die krijgen: gesprekken, de zijbalk en het invoerveld.
- **Een nepmodel** in plaats van een taalmodel. Het geeft vaste antwoorden met verzonnen gegevens, zodat je de werking ziet zonder sleutel of kosten. Elk antwoord zegt dat er geen echt taalmodel draait.
- **Duidelijk een demo**: de titel heet *GovChat-NL demo* en onder de chat staat dat het niet voor productie is.

De assistent met hulpmiddelen, de apps (zoals de Versimpelaar en Anonimiseren) en het beheerpaneel zitten niet in de demo, want die hebben een echt taalmodel nodig. Hoe die eruitzien, staat op [Zo ziet het eruit](../functies/zo-ziet-het-eruit).

<img src="/img/probeer-het/demo-telefoon.jpg" alt="Dezelfde demo op een telefoon" width="320" />

## Met een klein lokaal model

Wil je echte antwoorden zien zonder aanbieder? Draai dan een klein model op je laptop, bijvoorbeeld met Ollama, en wijs de demo ernaartoe:

```sh
DEMO_MODEL_URL=http://host.docker.internal:11434/v1 DEMO_MODEL_NAAM=llama3.2:1b make demo
```

Een klein model is traag en maakt meer fouten dan een groot model; het is alleen om te kijken.

## Stoppen en opruimen

| Opdracht | Wat het doet |
| --- | --- |
| `make demo-stop` | Stopt de demo; je gesprekken blijven bewaard |
| `make demo` | Start hem weer |
| `make demo-wissen` | Verwijdert alles: gesprekken, het account en de geheimen |

## Veilig

De chat luistert alleen op je eigen laptop, zodat anderen op het netwerk er niet bij kunnen. De demo maakt eigen willekeurige wachtwoorden en raakt een bestaande `.env` niet aan. Alle details staan in [Demo zonder sleutels](https://github.com/GovChat-NL/GovChat-NL/blob/dev/docs/demo.md) in de hoofdrepository.

## Daarna

Bevalt het? Ruim de demo op met `make demo-wissen` en volg de [snelle start](./librechat-pre-release) voor een echte installatie met een eigen taalmodel en inloggen via je organisatie.
