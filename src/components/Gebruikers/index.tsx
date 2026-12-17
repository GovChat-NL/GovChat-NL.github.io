import type {ReactNode} from 'react';
import gebruikers from '@site/src/data/gebruikers.json';

// Een organisatie komt alleen op de pagina met toestemming. `toestemming` is de link
// naar het aanmeldissue van de organisatie, "stuurgroep" voor een lid van de
// stuurgroep, of "opgegeven door de stuurgroep op JJJJ-MM-DD". De test in
// tests/gebruikers.test.mjs bewaakt dat.
export type Gebruiker = {
  organisatie: string;
  soort: string;
  rol: 'Stuurgroep' | 'Gebruiker';
  sinds?: string;
  gebruik?: string;
  url?: string;
  toestemming: string;
};

export default function Gebruikers(): ReactNode {
  const lijst = [...(gebruikers as Gebruiker[])].sort((a, b) =>
    a.organisatie.localeCompare(b.organisatie, 'nl'),
  );
  if (lijst.length === 0) {
    return (
      <p>
        <em>Er staan nog geen organisaties op deze lijst.</em> Gebruikt jouw organisatie GovChat-NL? Meld haar
        hieronder aan.
      </p>
    );
  }
  const metSinds = lijst.some((g) => g.sinds);
  const metGebruik = lijst.some((g) => g.gebruik);
  return (
    <table>
      <thead>
        <tr>
          <th>Organisatie</th>
          <th>Soort</th>
          <th>Rol</th>
          {metSinds && <th>Sinds</th>}
          {metGebruik && <th>Waarvoor</th>}
        </tr>
      </thead>
      <tbody>
        {lijst.map((g) => (
          <tr key={g.organisatie}>
            <td>{g.url ? <a href={g.url}>{g.organisatie}</a> : g.organisatie}</td>
            <td>{g.soort}</td>
            <td>{g.rol === 'Stuurgroep' ? <a href="/docs/visie/governance#de-stuurgroep">Stuurgroep</a> : 'Gebruiker'}</td>
            {metSinds && <td>{g.sinds ?? ''}</td>}
            {metGebruik && <td>{g.gebruik ?? ''}</td>}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
