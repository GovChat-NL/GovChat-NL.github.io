import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// Het lichte GitHub-thema van Prism gebruikt een paar kleuren die op de grijze
// achtergrond van codeblokken te weinig contrast hebben (WCAG 1.4.3, minimaal
// 4,5:1). Die maken we donkerder; de rest van het thema blijft gelijk.
const donkerder: Record<string, string> = {
  '#999988': '#6a6a5e', // commentaar
  '#e3116c': '#c3105f', // tekst tussen aanhalingstekens
  '#36acaa': '#1f7a78', // variabelen, getallen
  '#00a4db': '#00749c', // sleutelwoorden
  '#d73a49': '#b31d28', // functies
};
const lightCodeTheme = {
  ...prismThemes.github,
  styles: prismThemes.github.styles.map((style) => {
    const kleur = style.style.color && donkerder[style.style.color];
    return kleur ? {...style, style: {...style.style, color: kleur}} : style;
  }),
};

const config: Config = {
  title: 'GovChat-NL',
  tagline: 'Open-source AI platform voor en door de Nederlandse overheid',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  clientModules: ['./src/clientModules/mermaidResize.js'],

  url: 'https://govchat-nl.github.io',
  baseUrl: '/',

  organizationName: 'GovChat-NL',
  projectName: 'GovChat-NL.github.io',

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'nl',
    locales: ['nl'],
  },

  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },
  themes: ['@docusaurus/theme-mermaid'],
  // Per pagina een eigen afbeelding voor gedeelde links (Teams, WhatsApp, LinkedIn).
  plugins: ['./plugins/deelkaarten/index.mjs'],

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl:
            'https://github.com/GovChat-NL/GovChat-NL.github.io/tree/main/',
        },
        blog: {
          path: 'nieuws',
          routeBasePath: 'nieuws',
          blogTitle: 'Nieuws en releaseberichten',
          blogDescription: 'Releaseberichten en nieuws over GovChat-NL, voor functioneel beheerders en beslissers.',
          blogSidebarTitle: 'Alle berichten',
          blogSidebarCount: 'ALL',
          showReadingTime: false,
          tags: 'tags.yml',
          onInlineTags: 'throw',
          onInlineAuthors: 'ignore',
          onUntruncatedBlogPosts: 'throw',
          feedOptions: {
            type: ['rss', 'atom'],
            title: 'GovChat-NL: nieuws en releaseberichten',
            description: 'Releaseberichten en nieuws over GovChat-NL',
            copyright: 'De bijdragers aan GovChat-NL',
          },
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // Terugvaldeelkaart; de plugin deelkaarten zet bij elke pagina een eigen kaart.
    image: 'img/deelkaart.png',
    mermaid: {
      options: {
        flowchart: {
          useMaxWidth: true,
        },
        sequence: {
          useMaxWidth: true,
        },
      },
    },
    colorMode: {
      defaultMode: 'light',
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'GovChat-NL',
      logo: {
        alt: 'GovChat-NL Logo',
        src: 'img/govchat-logo.png',
      },
      items: [
        {
          to: '/docs/visie/wat-is-govchat-nl',
          label: 'Visie',
          position: 'left',
        },
        {
          to: '/docs/functies/overzicht',
          label: 'Functies',
          position: 'left',
        },
        {
          to: '/docs/architectuur/componenten',
          label: 'Architectuur',
          position: 'left',
        },
        {
          to: '/docs/handleidingen/librechat-pre-release',
          label: 'Handleidingen',
          position: 'left',
        },
        {
          to: '/docs/implementaties/gemeente-meierijstad',
          label: 'Implementaties',
          position: 'left',
        },
        {
          to: '/docs/community/overzicht',
          label: 'Community',
          position: 'left',
        },
        {
          to: '/nieuws',
          label: 'Nieuws',
          position: 'left',
        },
        {
          to: '/docs/ai-geletterdheid',
          label: 'AI-geletterdheid',
          position: 'left',
        },
        {
          href: 'https://github.com/GovChat-NL/GovChat-NL/issues',
          label: 'Vragen?',
          position: 'right',
        },
        {
          href: 'https://github.com/GovChat-NL/GovChat-NL',
          label: 'GitHub',
          position: 'right',
          className: 'navbar-github-link',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Aan de slag',
          items: [
            {
              label: 'Introductie',
              to: '/docs/intro',
            },
            {
              label: 'Functies',
              to: '/docs/functies/overzicht',
            },
            {
              label: 'Snelle Start',
              to: '/docs/handleidingen/librechat-pre-release',
            },
            {
              label: 'Architectuur',
              to: '/docs/architectuur/componenten',
            },
          ],
        },
        {
          title: 'Community',
          items: [
            {
              label: 'Vragen en ideeën (issues)',
              href: 'https://github.com/GovChat-NL/GovChat-NL/issues',
            },
            {
              label: 'Wie gebruikt GovChat-NL',
              to: '/docs/community/wie-gebruikt-govchat-nl',
            },
            {
              label: 'Bijeenkomsten',
              to: '/docs/community/bijeenkomsten',
            },
            {
              label: 'Nieuws (RSS)',
              href: 'https://govchat-nl.github.io/nieuws/rss.xml',
            },
            {
              label: 'Governance',
              to: '/docs/visie/governance',
            },
            {
              label: 'Roadmap',
              to: '/docs/visie/roadmap',
            },
          ],
        },
        {
          title: 'Open Source',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/GovChat-NL/GovChat-NL',
            },
            {
              label: 'Documentatie (bron)',
              href: 'https://github.com/GovChat-NL/GovChat-NL.github.io',
            },
            {
              label: 'Licenties',
              to: '/docs/visie/licenties',
            },
          ],
        },
        {
          title: 'Over deze website',
          items: [
            {
              label: 'Toegankelijkheid',
              to: '/toegankelijkheid',
            },
            {
              label: 'Privacy',
              to: '/privacy',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} GovChat-NL — Open-source AI platform voor de Nederlandse overheid.`,
    },
    prism: {
      theme: lightCodeTheme,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'yaml', 'python', 'docker'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
