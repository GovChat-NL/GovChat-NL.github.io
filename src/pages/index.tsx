import {useState, type KeyboardEvent, type ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {useInView} from '../hooks/useInView';

import styles from './index.module.css';

/* -----------------------------------------------------------------------
   SVG icons — compact, 24×24
   ----------------------------------------------------------------------- */

function IconGrid(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </svg>
  );
}

function IconDocument(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
    </svg>
  );
}

function IconBlocks(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" />
      <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
      <line x1="12" y1="22.08" x2="12" y2="12" />
    </svg>
  );
}

function IconShield(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <polyline points="9 12 11 14 15 10" />
    </svg>
  );
}

function IconBook(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z" />
      <path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z" />
    </svg>
  );
}

function IconBuilding(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="4" y="2" width="16" height="20" rx="2" />
      <line x1="9" y1="6" x2="9" y2="6.01" />
      <line x1="15" y1="6" x2="15" y2="6.01" />
      <line x1="9" y1="10" x2="9" y2="10.01" />
      <line x1="15" y1="10" x2="15" y2="10.01" />
      <line x1="9" y1="14" x2="9" y2="14.01" />
      <line x1="15" y1="14" x2="15" y2="14.01" />
      <path d="M9 22v-4h6v4" />
    </svg>
  );
}

/* -----------------------------------------------------------------------
   Data
   ----------------------------------------------------------------------- */

type FeatureItem = {
  title: string;
  Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  description: ReactNode;
  link: string;
};

const FeatureList: FeatureItem[] = [
  {
    title: 'Bestaande open source',
    Icon: IconBlocks,
    description: 'Gebouwd op bewezen open-source onderdelen: LibreChat voor de chat, n8n voor de hulpmiddelen en LiteLLM voor de verbinding met taalmodellen.',
    link: '/docs/architectuur/librechat',
  },
  {
    title: 'In eigen beheer',
    Icon: IconShield,
    description: 'Draait in de eigen omgeving van de organisatie. Je kiest zelf de aanbieder van het taalmodel, ook een eigen model. Medewerkers melden aan met hun bestaande account.',
    link: '/docs/architectuur/infrastructuur',
  },
  {
    title: 'Ervaring uit de praktijk',
    Icon: IconBuilding,
    description: 'De vorige versie, op basis van OpenWebUI, was bij meerdere organisaties in gebruik, samen met meer dan 1.250 medewerkers. De huidige versie op LibreChat bouwt op die ervaring voort.',
    link: '/docs/implementaties/provincie-limburg',
  },
  {
    title: 'AI-geletterdheid',
    Icon: IconBook,
    description: 'Een ingebouwde handleiding en een rondleiding met controlevragen helpen medewerkers verantwoord met AI te werken, zoals de AI-verordening vraagt.',
    link: '/docs/functies/handleiding-en-rondleiding',
  },
  {
    title: 'Apps voor één taak',
    Icon: IconGrid,
    description: 'Versimpelaar, Transcriptie, Vertaler, Anonimiseren en Beleidskompas: eigen apps naast de chat, waarin de medewerker zelf het resultaat controleert.',
    link: '/docs/apps/overzicht',
  },
  {
    title: 'Voor beheerders',
    Icon: IconDocument,
    description: 'Een beheerpaneel voor de dagelijkse instellingen, en documentatie over installatie, alle omgevingsvariabelen en bijwerken.',
    link: '/docs/functies/beheer',
  },
  {
    title: 'Snel uitproberen',
    Icon: IconBook,
    description: 'Zie de chat binnen tien minuten werken op je eigen laptop met make demo: alleen Docker, geen sleutels of modelaanbieder.',
    link: '/docs/handleidingen/probeer-het',
  },
];

type ShowcaseItem = {
  title: string;
  description: string;
  image: string;
  alt: string;
  link: string;
  status: string;
};

const showcase: ShowcaseItem[] = [
  {
    title: 'Cijfers in beeld',
    description:
      'De assistent tekent een grafiek of een blok met kerncijfers, met tabel en download erbij.',
    image: '/img/functies/grafiek-kerncijfers.png',
    alt: 'Kerncijfers en een ringdiagram in de chat',
    link: '/docs/functies/in-de-chat#grafieken-en-kerncijfers',
    status: 'Beschikbaar',
  },
  {
    title: 'Documenten in de huisstijl',
    description:
      'Laat een Word-document, presentatie of werkmap maken, in het sjabloon van de organisatie. Met watermerk als dat moet.',
    image: '/img/functies/office-word.png',
    alt: 'Voorbeeld van een Word-document in de chat',
    link: '/docs/functies/in-de-chat#word-powerpoint-en-excel-laten-maken',
    status: 'Beschikbaar',
  },
  {
    title: 'Antwoorden met bron',
    description:
      'Open een aangehaald document naast het gesprek, met de passage gemarkeerd.',
    image: '/img/functies/kennisbank-bron.png',
    alt: 'Het leespaneel met de aangehaalde passage',
    link: '/docs/functies/in-de-chat#klikbare-bronnen-uit-de-kennisbank',
    status: 'Beschikbaar',
  },
  {
    title: 'Wetten opzoeken',
    description:
      'De assistent haalt de geldende tekst van een wetsartikel op, met link naar wetten.overheid.nl.',
    image: '/img/functies/wat-is-er-nieuw-rondleiding.png',
    alt: 'Wetten en regelingen opzoeken, met de voorbeeldvraag over artikel 5.1 van de Woo',
    link: '/docs/functies/koppelingen#wet--en-regelgeving',
    status: 'Beschikbaar',
  },
  {
    title: 'Teksten in gewone taal',
    description:
      'De Versimpelaar herschrijft een tekst of document naar B1 of B2, en laat woorden staan die moeten blijven.',
    image: '/img/functies/versimpelaar.png',
    alt: 'Een tekst herschreven naar taalniveau B1 in de Versimpelaar',
    link: '/docs/apps/versimpelaar',
    status: 'Beschikbaar',
  },
  {
    title: 'Vertalen met controle',
    description:
      'Vertaal een tekst of document. De app controleert getallen en beschermde woorden.',
    image: '/img/functies/vertaler.png',
    alt: 'Een vertaling met aandachtspunten',
    link: '/docs/apps/vertaler',
    status: 'Beschikbaar',
  },
  {
    title: 'Vergaderingen notuleren',
    description:
      'Neem een vergadering op, lees de tekst mee en laat notulen en een actielijst maken.',
    image: '/img/functies/transcriptie-notulen.png',
    alt: 'Notulen in de app Transcriptie',
    link: '/docs/apps/live-transcriptie',
    status: 'Beschikbaar',
  },
  {
    title: 'Lakken voor de Woo',
    description:
      'De app stelt voor wat gelakt moet worden; de behandelaar beslist per passage, en de app controleert het resultaat.',
    image: '/img/functies/anonimiseren-beoordelen.png',
    alt: 'Voorstellen beoordelen in de app Anonimiseren',
    link: '/docs/apps/anonimiseren',
    status: 'Beschikbaar',
  },
  {
    title: 'Beleid in vier stappen',
    description:
      'Het Beleidskompas helpt bij een beleidsafweging, van publiek belang tot de keuze van instrumenten.',
    image: '/img/home/beleidskompas-kaart.png',
    alt: 'De vier stappen van het Beleidskompas',
    link: '/docs/apps/beleidskompas',
    status: 'Beschikbaar',
  },
  {
    title: 'Wegwijs in de chat',
    description:
      'Een ingebouwde handleiding en een rondleiding met controlevragen over werken met AI.',
    image: '/img/functies/handleiding.png',
    alt: 'De ingebouwde handleiding met de inhoudsopgave',
    link: '/docs/functies/handleiding-en-rondleiding',
    status: 'Beschikbaar',
  },
  {
    title: 'Wat is er nieuw',
    description:
      'Na een update ziet iedereen de nieuwe functies die voor hem gelden, met een voorbeeld om te proberen.',
    image: '/img/functies/startscherm-wat-is-er-nieuw.png',
    alt: 'Wat is er nieuw op het startscherm, met twee nieuwe apps',
    link: '/docs/functies/handleiding-en-rondleiding#wat-is-er-nieuw',
    status: 'Beschikbaar',
  },
  {
    title: 'Eén beheerpaneel',
    description:
      'Assistent, apps, teksten, bronnen en toegang instellen zonder op de server te werken. Het overzicht toont wat nog op de standaard staat.',
    image: '/img/beheer/dashboard.png',
    alt: 'Het overzicht van het beheerpaneel met het blok Inrichting',
    link: '/docs/functies/beheer#het-beheerpaneel',
    status: 'Beschikbaar',
  },
];

/* -----------------------------------------------------------------------
   Section 1 — Hero (two-column, video rechts)
   ----------------------------------------------------------------------- */

function HomepageHero() {
  const {siteConfig} = useDocusaurusContext();
  const logoUrl = useBaseUrl('/img/govchat-logo.png');
  const startUrl = useBaseUrl('/img/home/startscherm.png');
  const chatUrl = useBaseUrl('/img/home/chat.png');
  return (
    <header className={styles.hero}>
      <div className={clsx('container', styles.heroGrid)}>
        <div className={styles.heroContent}>
          <img src={logoUrl} alt="" className={styles.heroLogo} />
          <Heading as="h1" className={styles.heroTitle}>
            {siteConfig.title}
          </Heading>
          <p className={styles.heroSubtitle}>{siteConfig.tagline}</p>
          <p className={styles.heroLead}>
            Een AI-assistent en apps voor één taak, zoals vertalen, notuleren
            en lakken, in de eigen omgeving van de organisatie.
          </p>
          <div className={styles.heroButtons}>
            <Link className={styles.heroCta} to="/docs/functies/zo-ziet-het-eruit">
              Bekijk wat het kan
            </Link>
            <Link className={styles.heroCtaOutline} to="/docs/functies/voor-beslissers">
              Voor wie beslist
            </Link>

          </div>
          <p className={styles.heroSmall}>
            Open source, op{' '}
            <Link to="https://github.com/GovChat-NL/GovChat-NL">GitHub</Link>.
          </p>
        </div>
        <figure className={styles.heroShots}>
          <img
            src={startUrl}
            alt="Het nieuwe startscherm van GovChat-NL met een begroeting, een vraagveld en de apps"
            className={styles.heroShotMain}
          />
          <img
            src={chatUrl}
            alt="De chat van GovChat-NL met een rekenvoorbeeld"
            className={styles.heroShotSide}
          />
          <figcaption className={styles.heroCaption}>
            Het nieuwe startscherm en de chat, met verzonnen gegevens.
          </figcaption>
        </figure>
      </div>
      <div className={styles.heroWave}>
        <svg
          viewBox="0 0 1440 60"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none">
          <path
            d="M0,40 C480,60 960,20 1440,40 L1440,60 L0,60 Z"
            fill="var(--ifm-background-color)"
          />
        </svg>
      </div>
    </header>
  );
}

/* -----------------------------------------------------------------------
   Section 3 — "Waarom GovChat-NL?" feature grid
   ----------------------------------------------------------------------- */

function Feature({title, Icon, description, link}: FeatureItem) {
  return (
    <Link to={link} className={styles.featureLink}>
      <div className={styles.featureCard}>
        <div className={styles.featureIconCircle}>
          <Icon />
        </div>
        <Heading as="h3" className={styles.featureTitle}>
          {title}
        </Heading>
        <p className={styles.featureDescription}>{description}</p>
      </div>
    </Link>
  );
}

function WhySection() {
  const {ref, isInView} = useInView();
  return (
    <section className={styles.whySection} ref={ref}>
      <div className="container">
        <div
          className={clsx(
            styles.whySectionHeader,
            styles.fadeInUp,
            isInView && styles.visible,
          )}>
          <Heading as="h2" className={styles.sectionTitle}>
            Waarom GovChat-NL?
          </Heading>
          <p className={styles.sectionSubtitle}>
            Een open-source AI-platform, ontwikkeld voor en{' '}
            <strong>door</strong> Nederlandse overheidsorganisaties. Van een
            chat tot apps voor één taak, en in te zetten binnen de eigen
            organisatie.
          </p>
        </div>
        <div
          className={clsx(
            styles.whyGrid,
            styles.fadeInUp,
            isInView && styles.visible,
          )}
          style={{transitionDelay: '150ms'}}>
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* -----------------------------------------------------------------------
   Section 3b — Wat je ermee doet
   ----------------------------------------------------------------------- */

function ShowcaseCard({item}: {item: ShowcaseItem}) {
  const image = useBaseUrl(item.image);
  return (
    <Link to={item.link} className={styles.showcaseCard}>
      <div className={styles.showcaseImageWrapper}>
        <img
          src={image}
          alt={item.alt}
          className={styles.showcaseImage}
          loading="lazy"
        />
      </div>
      <div className={styles.showcaseText}>
        <span className={styles.showcaseStatus}>{item.status}</span>
        <Heading as="h3" className={styles.showcaseTitle}>
          {item.title}
        </Heading>
        <p className={styles.showcaseDescription}>{item.description}</p>
      </div>
    </Link>
  );
}

function ShowcaseSection() {
  const {ref, isInView} = useInView({threshold: 0.05});
  return (
    <section className={styles.showcaseSection} ref={ref}>
      <div className="container">
        <div
          className={clsx(
            styles.whySectionHeader,
            styles.fadeInUp,
            isInView && styles.visible,
          )}>
          <Heading as="h2" className={styles.sectionTitle}>
            Wat je ermee doet
          </Heading>
          <p className={styles.sectionSubtitle}>
            Meer dan een chatvenster: de assistent gebruikt hulpmiddelen en
            bronnen, en voor een afgebakende taak is er een eigen app. Bij elke
            functie staat de status.
          </p>
        </div>
        <div
          className={clsx(
            styles.showcaseGrid,
            styles.fadeInUp,
            isInView && styles.visible,
          )}
          style={{transitionDelay: '150ms'}}>
          {showcase.map((item) => (
            <ShowcaseCard key={item.title} item={item} />
          ))}
        </div>
        <p className={styles.showcaseMore}>
          <Link to="/docs/functies/overzicht">Bekijk alle functies</Link>
          {' · '}
          <Link to="/docs/functies/voor-beslissers">Voor wie beslist</Link>
          {' · '}
          <Link to="/docs/visie/roadmap">Bekijk de roadmap</Link>
        </p>
      </div>
    </section>
  );
}

/* -----------------------------------------------------------------------
   Bronnen die de assistent raadpleegt
   ----------------------------------------------------------------------- */

type SourceItem = {
  name: string;
  what: string;
  question: string;
  anchor: string;
};

const sources: SourceItem[] = [
  {
    name: 'Kennisbank',
    what: 'Documenten van de eigen organisatie',
    question: 'Wat staat er in ons woonbeleid over starterswoningen?',
    anchor: 'kennisbank',
  },
  {
    name: 'TOPdesk',
    what: 'Kennisitems van de servicedesk',
    question: 'Hoe meld ik een kapotte laptop?',
    anchor: 'topdesk',
  },
  {
    name: 'OpenBesluitvorming',
    what: 'Raads- en Statenstukken',
    question: 'Welke moties over woningbouw zijn er in 2025 ingediend?',
    anchor: 'openbesluitvorming',
  },
  {
    name: 'Wet- en regelgeving',
    what: 'Geldende wetten en regelingen',
    question: 'Wat zegt artikel 5.1 van de Woo?',
    anchor: 'wet--en-regelgeving',
  },
  {
    name: 'Lokale regelgeving',
    what: 'Verordeningen en beleidsregels',
    question: 'Wat zegt onze subsidieverordening over voorschotten?',
    anchor: 'lokale-regelgeving',
  },
  {
    name: 'CBS StatLine',
    what: 'Officiële cijfers van het CBS',
    question: 'Hoeveel inwoners hadden Maastricht en Venlo in de laatste vijf jaar?',
    anchor: 'cbs-statline',
  },
  {
    name: 'PDOK',
    what: 'Adressen, wijken en percelen',
    question: 'In welke wijk en buurt ligt Limburglaan 10 in Maastricht?',
    anchor: 'pdok',
  },
  {
    name: 'Officiële bekendmakingen',
    what: 'Besluiten, vergunningen en Kamerstukken',
    question: 'Welke omgevingsvergunningen rond het Vrijthof zijn dit jaar bekendgemaakt?',
    anchor: 'officiële-bekendmakingen',
  },
  {
    name: 'Omgevingsloket (DSO)',
    what: 'Omgevingsvisies en omgevingsplannen',
    question: 'Welke omgevingsdocumenten gelden op Limburglaan 10 in Maastricht?',
    anchor: 'omgevingsloket-dso',
  },
  {
    name: 'Rechtspraak',
    what: 'Uitspraken van de hoogste bestuursrechters',
    question: 'Hoe oordeelde de Raad van State over windturbines?',
    anchor: 'rechtspraak',
  },
  {
    name: 'KVK Handelsregister',
    what: 'Rechtsvorm en activiteiten van bedrijven',
    question: 'Is de onderneming met KVK-nummer 17085815 nog actief?',
    anchor: 'kvk-handelsregister',
  },
  {
    name: 'Ruimtelijke plannen',
    what: 'Bestemmingsplan op een adres',
    question: 'Welk bestemmingsplan geldt op Markt 1 in Sittard?',
    anchor: 'ruimtelijke-plannen',
  },
  {
    name: 'KNMI',
    what: 'Gemeten weer en klimaatgemiddelden',
    question: 'Hoeveel neerslag viel er in juli 2024 in Maastricht?',
    anchor: 'knmi',
  },
  {
    name: 'Erfgoed',
    what: 'Rijksmonumenten en beschermde gezichten',
    question: 'Is Vrijthof 47 in Maastricht een rijksmonument?',
    anchor: 'erfgoed',
  },
  {
    name: 'Europese aanbestedingen (TED)',
    what: 'Aanbestedingen boven de Europese drempels',
    question: 'Welke provincies hebben laadpalen aanbesteed?',
    anchor: 'europese-aanbestedingen-ted',
  },
  {
    name: 'Register van Overheidsorganisaties',
    what: 'Adressen van overheidsorganisaties',
    question: 'Wat is het postadres van de RDW?',
    anchor: 'register-van-overheidsorganisaties',
  },
  {
    name: 'Algoritmeregister',
    what: 'Geregistreerde algoritmes van overheden',
    question: 'Welke algoritmes heeft de provincie Limburg geregistreerd?',
    anchor: 'algoritmeregister',
  },
  {
    name: 'Voertuiggegevens (RDW)',
    what: 'Openbare gegevens bij een kenteken',
    question: 'Welke emissieklasse heeft kenteken QQ-555-Q?',
    anchor: 'voertuiggegevens-rdw',
  },
];

function SourcesSection() {
  const {ref, isInView} = useInView({threshold: 0.05});
  return (
    <section className={styles.sourcesSection} ref={ref}>
      <div className="container">
        <div
          className={clsx(
            styles.whySectionHeader,
            styles.fadeInUp,
            isInView && styles.visible,
          )}>
          <Heading as="h2" className={styles.sectionTitle}>
            Bronnen die de assistent raadpleegt
          </Heading>
          <p className={styles.sectionSubtitle}>
            De assistent zoekt het op in de bron en noemt die in het antwoord.
            Twee bronnen van de eigen organisatie en zestien openbare bronnen
            van de overheid en de EU. De beheerder kiest welke aan staan.
          </p>
        </div>
        <ul
          className={clsx(
            styles.sourcesGrid,
            styles.fadeInUp,
            isInView && styles.visible,
          )}
          style={{transitionDelay: '150ms'}}>
          {sources.map((source) => (
            <li key={source.anchor}>
              <Link
                className={styles.sourceCard}
                to={`/docs/functies/koppelingen#${source.anchor}`}>
                <span className={styles.sourceName}>{source.name}</span>
                <span className={styles.sourceWhat}>{source.what}</span>
                <span className={styles.sourceQuestion}>
                  “{source.question}”
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className={styles.showcaseMore}>
          <Link to="/docs/functies/koppelingen#overzicht">
            Per bron: wat kan en wat niet
          </Link>
        </p>
      </div>
    </section>
  );
}

/* -----------------------------------------------------------------------
   Het beheerpaneel — carrousel van schermen
   ----------------------------------------------------------------------- */

type AdminSlide = {
  id: string;
  label: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  link: string;
  status: string;
  fit?: 'cover' | 'contain';
  dark?: boolean;
};

const adminSlides: AdminSlide[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    title: 'Een dashboard dat je zelf samenstelt',
    description:
      'Kerncijfers over gebruik, kosten, fouten en beveiliging op één scherm, met wat aandacht vraagt bovenaan. Kies een voorinstelling of stel zelf de blokken samen.',
    image: '/img/home/beheer/dashboard.png',
    alt: 'Het dashboard met een tijdlijn, kerncijfers en punten die aandacht vragen (verzonnen gegevens)',
    link: '/docs/functies/beheer#dashboard-en-maandrapport',
    status: 'Ontwikkelversie',
  },
  {
    id: 'wereldbol',
    label: 'Wereldbol',
    title: 'Zien waar verbindingen vandaan komen',
    description:
      'Een wereldbol met de plaatsen van aanmeldingen en bezoek, en lijnen naar Nederland. Alleen plaatsen, nooit adressen. De kaart is optioneel.',
    image: '/img/home/beheer/dashboard-wereldbol.png',
    alt: 'Een wereldbol met plaatsen van mislukte en gelukte aanmeldingen, in het donkere thema (verzonnen gegevens)',
    link: '/docs/functies/beheer#dashboard-en-maandrapport',
    status: 'Ontwikkelversie',
    fit: 'contain',
    dark: true,
  },
  {
    id: 'aanvallen',
    label: 'Mogelijke aanvallen',
    title: 'Mogelijke aanvallen in gewone taal',
    description:
      'Het paneel herkent patronen zoals wachtwoorden raden of een onmogelijke reis, legt uit wat er aan de hand kan zijn en wat je kunt doen. Het blokkeert zelf niets; de beheerder beslist.',
    image: '/img/home/beheer/dashboard-aanvallen.png',
    alt: 'Het blok Mogelijke aanvallen met een ernstige melding en drie waarschuwingen (verzonnen gegevens)',
    link: '/docs/beheer/beheerpaneel#beveiliging',
    status: 'Ontwikkelversie',
  },
  {
    id: 'kaart',
    label: 'Kaart',
    title: 'Aanmeldingen en bezoek op de kaart',
    description:
      'Op de pagina Beveiliging staat een kaart van Nederland, Europa of de wereld, met lagen voor mislukte en gelukte aanmeldingen. IP-adressen worden niet bewaard.',
    image: '/img/home/beheer/beveiliging-kaart.png',
    alt: 'Een wereldkaart met plaatsen van mislukte aanmeldingen op het beheerpaneel en in de chat (verzonnen gegevens)',
    link: '/docs/beheer/beheerpaneel#beveiliging',
    status: 'Ontwikkelversie',
    fit: 'contain',
  },
  {
    id: 'gebruik-apps',
    label: 'Gebruik van apps',
    title: 'Hoeveel de apps gebruikt worden',
    description:
      'Per app het aantal taken, hoeveel er mislukten en hoe lang een taak duurt. Alleen totalen: geen vragen, antwoorden of namen.',
    image: '/img/home/beheer/gebruik-apps.png',
    alt: 'Een tabel met taken, mislukte taken en duur per app (verzonnen gegevens)',
    link: '/docs/beheer/beheerpaneel#gebruik',
    status: 'Ontwikkelversie',
    fit: 'contain',
  },
  {
    id: 'gebruik-hulpmiddelen',
    label: 'Hulpmiddelen',
    title: 'Welke hulpmiddelen de assistent gebruikt',
    description:
      'Per hulpmiddel hoeveel aanroepen slaagden of mislukten, met de foutcodes. Zo zie je snel of een bron vaak niet bereikbaar is.',
    image: '/img/home/beheer/gebruik-hulpmiddelen.png',
    alt: 'Een tabel met aanroepen, geslaagd, mislukt en foutcodes per hulpmiddel (verzonnen gegevens)',
    link: '/docs/beheer/beheerpaneel#gebruik',
    status: 'Ontwikkelversie',
    fit: 'contain',
  },
  {
    id: 'inrichting',
    label: 'Inrichting',
    title: 'Zien wat nog op de standaard staat',
    description:
      'Het overzicht laat per onderdeel zien of het al is ingesteld, met een link naar de pagina waar je het regelt. Zo loop je voor de livegang na wat nog moet.',
    image: '/img/beheer/dashboard.png',
    alt: 'Het overzicht van het beheerpaneel met het blok Inrichting',
    link: '/docs/functies/beheer#het-beheerpaneel',
    status: 'Beschikbaar',
  },
  {
    id: 'assistent',
    label: 'Assistent en modellen',
    title: 'De assistent en de modellen instellen',
    description:
      'Kies de naam van de assistent, welk taalmodel achter Luna, Terra en Sol zit, de vaste instructie en de limieten. Zonder op de server te werken.',
    image: '/img/beheer/orchestrator-editor.png',
    alt: 'De pagina Assistent en modellen met de naam in de chat en de modelkeuze',
    link: '/docs/beheer/beheerpaneel#assistent-en-modellen',
    status: 'Beschikbaar',
  },
  {
    id: 'functionaliteiten',
    label: 'Functionaliteiten',
    title: 'Een functie aan of uit met één schakelaar',
    description:
      'Zet een app of hulpmiddel van de assistent in één keer helemaal aan of uit, en regel per app welke groepen hem mogen gebruiken.',
    image: '/img/beheer/functionaliteiten.png',
    alt: 'De pagina Functionaliteiten met een schakelaar per app en hulpmiddel',
    link: '/docs/beheer/beheerpaneel#functionaliteiten',
    status: 'Beschikbaar',
  },
];

function AdminSection() {
  const {ref, isInView} = useInView({threshold: 0.05});
  const [active, setActive] = useState(0);
  const slide = adminSlides[active];
  const count = adminSlides.length;
  const go = (index: number) => setActive((index + count) % count);
  const focusTab = (index: number) => {
    const next = (index + count) % count;
    setActive(next);
    document.getElementById(`beheer-tab-${adminSlides[next].id}`)?.focus();
  };
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      focusTab(active + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      focusTab(active - 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      focusTab(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      focusTab(count - 1);
    }
  };
  return (
    <section className={styles.adminSection} ref={ref}>
      <div className="container">
        <div
          className={clsx(
            styles.whySectionHeader,
            styles.fadeInUp,
            isInView && styles.visible,
          )}>
          <Heading as="h2" className={styles.sectionTitle}>
            Het beheerpaneel
          </Heading>
          <p className={clsx(styles.sectionSubtitle, styles.adminSubtitle)}>
            Een functioneel beheerder stelt GovChat-NL in zonder op de server
            te werken: de assistent, de apps, de teksten, de bronnen en wie wat
            mag. Blader door de schermen.
          </p>
        </div>
        <div
          className={clsx(
            styles.adminCarousel,
            styles.fadeInUp,
            isInView && styles.visible,
          )}
          style={{transitionDelay: '150ms'}}>
          <div
            className={styles.adminTabs}
            role="tablist"
            aria-label="Schermen van het beheerpaneel"
            onKeyDown={onKeyDown}>
            {adminSlides.map((item, index) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`beheer-tab-${item.id}`}
                aria-selected={index === active}
                aria-controls="beheer-paneel"
                tabIndex={index === active ? 0 : -1}
                className={clsx(
                  styles.adminTab,
                  index === active && styles.adminTabActive,
                )}
                onClick={() => setActive(index)}>
                {item.label}
              </button>
            ))}
          </div>
          <div
            className={styles.adminPanel}
            role="tabpanel"
            id="beheer-paneel"
            aria-labelledby={`beheer-tab-${slide.id}`}>
            <div
              className={clsx(
                styles.adminFrame,
                slide.dark && styles.adminFrameDark,
              )}>
              <div className={styles.adminFrameBar} aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <img
                key={slide.id}
                src={useBaseUrl(slide.image)}
                alt={slide.alt}
                className={clsx(
                  styles.adminImage,
                  slide.fit === 'contain' && styles.adminImageContain,
                )}
                loading="lazy"
              />
            </div>
            <div className={styles.adminText}>
              <span className={styles.showcaseStatus}>{slide.status}</span>
              <Heading as="h3" className={styles.adminTitle}>
                {slide.title}
              </Heading>
              <p className={styles.adminDescription}>{slide.description}</p>
              <Link to={slide.link} className={styles.legoLink}>
                Lees meer over dit scherm
              </Link>
              <div className={styles.adminNav}>
                <button
                  type="button"
                  className={styles.adminNavButton}
                  onClick={() => go(active - 1)}
                  aria-label="Vorig scherm">
                  ‹
                </button>
                <span className={styles.adminCount} aria-live="polite">
                  {active + 1} van {count}
                </span>
                <button
                  type="button"
                  className={styles.adminNavButton}
                  onClick={() => go(active + 1)}
                  aria-label="Volgend scherm">
                  ›
                </button>
              </div>
            </div>
          </div>
        </div>
        <p className={styles.showcaseMore}>
          <Link to="/docs/functies/beheer">Alles over beheer</Link>
          {' · '}
          <Link to="/docs/beheer/beheerpaneel">
            Het beheerpaneel, scherm voor scherm
          </Link>
        </p>
      </div>
    </section>
  );
}

/* -----------------------------------------------------------------------
   Section 5 — Het LEGO-concept
   ----------------------------------------------------------------------- */

function LegoConceptSection() {
  const {ref, isInView} = useInView();
  const diorama = useBaseUrl('/img/lego/diorama-toekomstbeeld.png');
  const bouwstappen = useBaseUrl('/img/lego/handleiding-bouwstappen.png');

  const items = [
    {
      image: diorama,
      alt: 'LEGO diorama — toekomstbeeld',
      title: 'Modulair bouwpakket',
      description:
        'Elke organisatie stelt haar eigen AI-platform samen uit herbruikbare, open componenten — net als LEGO.',
      link: '/docs/visie/wat-is-govchat-nl',
      linkText: 'Lees meer over de visie \u2192',
    },
    {
      image: bouwstappen,
      alt: 'LEGO bouwstappen — modulair platform',
      title: 'Stap voor stap bouwen',
      description:
        'Begin met de gedeelde LibreChat-stack; breid uit met organisatie-eigen modellen, agents en workflows.',
      link: '/docs/handleidingen/librechat-pre-release',
      linkText: 'Bekijk de handleidingen \u2192',
    },
  ];

  return (
    <section className={styles.legoSection} ref={ref}>
      <div className="container">
        <div
          className={clsx(
            styles.legoSectionHeader,
            styles.fadeInUp,
            isInView && styles.visible,
          )}>
          <Heading as="h2" className={styles.sectionTitle}>
            Het LEGO-concept
          </Heading>
          <p className={styles.sectionSubtitle}>
            Bouw je eigen AI-platform met herbruikbare, open componenten.
          </p>
        </div>
        {items.map((item, i) => (
          <div
            key={i}
            className={clsx(
              styles.legoItem,
              styles.fadeInUp,
              isInView && styles.visible,
              i % 2 === 1 && styles.legoItemReverse,
            )}
            style={{transitionDelay: `${150 + i * 150}ms`}}>
            <div className={styles.legoImageWrapper}>
              <img
                src={item.image}
                alt={item.alt}
                className={styles.legoImage}
                loading="lazy"
              />
            </div>
            <div className={styles.legoText}>
              <Heading as="h3" className={styles.legoTitle}>
                {item.title}
              </Heading>
              <p className={styles.legoDescription}>{item.description}</p>
              <Link to={item.link} className={styles.legoLink}>
                {item.linkText}
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}


/* -----------------------------------------------------------------------
   Page
   ----------------------------------------------------------------------- */

export default function Home(): ReactNode {
  return (
    <Layout
      title="Open-source AI platform voor de Nederlandse overheid"
      description="GovChat-NL is een open-source platform voor en door Nederlandse overheidsorganisaties dat ondersteunt bij het implementeren en beheren van AI-oplossingen.">
      <HomepageHero />
      <main>
        <WhySection />
        <ShowcaseSection />
        <SourcesSection />
        <AdminSection />
        <LegoConceptSection />
      </main>
    </Layout>
  );
}
