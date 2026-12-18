import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  docsSidebar: [
    'intro',
    {
      type: 'category',
      label: 'Visie',
      items: [
        'visie/wat-is-govchat-nl',
        'visie/roadmap',
        'visie/governance',
        'visie/licenties',
      ],
    },
    {
      type: 'category',
      label: 'Functies',
      items: [
        'functies/overzicht',
        'functies/zo-ziet-het-eruit',
        'functies/alle-tools-en-apps',
        'functies/in-de-chat',
        'functies/modellen-kiezen',
        'functies/koppelingen',
        'functies/handleiding-en-rondleiding',
        'functies/beheer',
        'functies/voor-beslissers',
      ],
    },
    {
      type: 'category',
      label: 'Apps',
      items: [
        'apps/overzicht',
        'apps/versimpelaar',
        'apps/live-transcriptie',
        'apps/vertaler',
        'apps/anonimiseren',
        'apps/beleidskompas',
      ],
    },
    {
      type: 'category',
      label: 'Beheer',
      items: [
        'beheer/hoe-het-werkt',
        'beheer/instellingen',
        'beheer/beheerpaneel',
        'beheer/omgevingsvariabelen',
        'beheer/deployment',
        'beheer/bijwerken',
      ],
    },
    {
      type: 'category',
      label: 'Architectuur',
      items: [
        'architectuur/componenten',
        'architectuur/librechat',
        'architectuur/live-tool-calling',
        'architectuur/n8n',
        'architectuur/qdrant',
        'architectuur/litellm',
        'architectuur/infrastructuur',
      ],
    },
    {
      type: 'category',
      label: 'Handleidingen',
      items: [
        'handleidingen/probeer-het',
        'handleidingen/librechat-pre-release',
        {
          type: 'category',
          label: 'Deployment (LibreChat)',
          items: [
            'handleidingen/deployment/overzicht',
          ],
        },
        'handleidingen/sso-configuratie',
      ],
    },
    {
      type: 'category',
      label: 'Implementaties (vorige versie)',
      items: [
        'implementaties/provincie-limburg',
        'implementaties/gemeente-meierijstad',
        'implementaties/gemeente-nijmegen',
      ],
    },
    {
      type: 'category',
      label: 'Community',
      items: [
        'community/overzicht',
        'community/wie-gebruikt-govchat-nl',
        'community/bijeenkomsten',
        'community/website-bijhouden',
      ],
    },
    'ai-geletterdheid',
    {
      type: 'category',
      label: 'Archief: vorige versie (OpenWebUI)',
      collapsed: true,
      items: [
        'handleidingen/snelle-start',
        'handleidingen/deployment/azure-vm',
        'handleidingen/deployment/aws-ec2',
        'handleidingen/deployment/generieke-vm',
        'handleidingen/omgevingsvariabelen',
      ],
    },
  ],
};

export default sidebars;
