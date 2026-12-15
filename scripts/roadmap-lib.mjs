// Zet de items van het GitHub Project om naar de gegevens voor de roadmappagina.
// Alleen de velden hieronder komen op de website. Beschrijvingen, trekkers en
// andere velden van het Project worden bewust niet overgenomen.

export const HORIZONS = ['Nu', 'Hierna', 'Later', 'Doorlopend'];
export const THEMAS = ['Apps', 'Koppelingen', 'Platform'];
export const STATUSSEN = [
  'Gereed',
  'Lopend',
  'Pilot',
  'In ontwikkeling',
  'Gepland',
  'Verkenning',
  'Idee',
  'On hold',
];

export const PROJECT_QUERY = `
query ($org: String!, $number: Int!, $cursor: String) {
  organization(login: $org) {
    projectV2(number: $number) {
      items(first: 100, after: $cursor) {
        pageInfo { hasNextPage endCursor }
        nodes {
          isArchived
          content {
            __typename
            ... on DraftIssue { title }
            ... on Issue { title url repository { isPrivate } }
            ... on PullRequest { title url repository { isPrivate } }
          }
          fieldValues(first: 30) {
            nodes {
              __typename
              ... on ProjectV2ItemFieldSingleSelectValue {
                name
                field { ... on ProjectV2SingleSelectField { name } }
              }
            }
          }
        }
      }
    }
  }
}`;

function veld(node, naam) {
  const waarden = node?.fieldValues?.nodes ?? [];
  const gevonden = waarden.find(
    (w) => w?.field?.name?.toLowerCase() === naam.toLowerCase(),
  );
  return typeof gevonden?.name === 'string' ? gevonden.name.trim() : '';
}

/**
 * Maakt van de ruwe Project-items de lijst voor de website.
 * Een item komt alleen op de website als het een titel, een thema, een horizon
 * en een status heeft. Gearchiveerde items en items waarvan de inhoud niet
 * leesbaar is, vallen af.
 */
export function mapItems(nodes) {
  const items = [];
  const overgeslagen = [];
  for (const node of nodes ?? []) {
    const titel = (node?.content?.title ?? '').trim();
    if (!titel) {
      overgeslagen.push({titel: '(zonder titel)', reden: 'geen leesbare inhoud'});
      continue;
    }
    if (node.isArchived) {
      overgeslagen.push({titel, reden: 'gearchiveerd'});
      continue;
    }
    const thema = veld(node, 'Thema');
    const horizon = veld(node, 'Horizon');
    const status = veld(node, 'Status');
    if (!thema || !horizon || !status) {
      overgeslagen.push({titel, reden: 'thema, horizon of status ontbreekt'});
      continue;
    }
    const item = {titel, thema, horizon, status};
    const soort = node.content.__typename;
    const openbaar = node.content.repository?.isPrivate === false;
    if ((soort === 'Issue' || soort === 'PullRequest') && openbaar && node.content.url) {
      item.url = node.content.url;
    }
    items.push(item);
  }
  return {items, overgeslagen};
}

/** Vergelijkt twee lijsten zonder op de datum te letten. */
export function zelfdeItems(a, b) {
  return JSON.stringify(a ?? []) === JSON.stringify(b ?? []);
}
