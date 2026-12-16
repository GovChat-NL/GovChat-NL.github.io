import type {ReactNode} from 'react';
import gebruikers from '@site/src/data/gebruikers.json';

// Een organisatie komt alleen op de pagina met eigen toestemming. `toestemming`
// verwijst naar het issue waarin de organisatie dat zelf heeft gevraagd; de test
// in tests/gebruikers.test.mjs bewaakt dat.
export type Gebruiker = {
  organisatie: string;
  soort: string;
  sinds: string;
  gebruik: string;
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
  return (
    <table>
      <thead>
        <tr>
          <th>Organisatie</th>
          <th>Soort</th>
          <th>Sinds</th>
          <th>Waarvoor</th>
        </tr>
      </thead>
      <tbody>
        {lijst.map((g) => (
          <tr key={g.organisatie}>
            <td>{g.url ? <a href={g.url}>{g.organisatie}</a> : g.organisatie}</td>
            <td>{g.soort}</td>
            <td>{g.sinds}</td>
            <td>{g.gebruik}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
