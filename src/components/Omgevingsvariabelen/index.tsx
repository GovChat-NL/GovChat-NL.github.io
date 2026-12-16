import {useMemo, useState} from 'react';
import type {ReactNode} from 'react';
import beheer from '@site/src/data/beheer.json';

import styles from './styles.module.css';

type Variabele = {
  naam: string;
  standaard: string;
  ingebouwd?: string;
  uitleg: string;
  optioneel: boolean;
  bestand: string;
  scherm: string;
  geheim: boolean;
  alleenEnvReden: string;
  onderdeel: string;
};

const variabelen = beheer.variabelen as Variabele[];

// Laat een lange naam alleen na een liggend streepje afbreken; <wbr> komt niet mee bij kopiëren.
function Naam({naam}: {naam: string}): ReactNode {
  const delen = naam.split('_');
  return <>{delen.map((deel, i) => <span key={i}>{deel}{i < delen.length - 1 && <>_<wbr /></>}</span>)}</>;
}

function Standaard({v}: {v: Variabele}): ReactNode {
  if (v.standaard) return <code>{v.standaard}</code>;
  if (v.ingebouwd) return <>leeg, ingebouwd: <code>{v.ingebouwd}</code></>;
  return <span className={styles.stil}>leeg</span>;
}

function Waar({v}: {v: Variabele}): ReactNode {
  if (v.scherm) return <>GovChat Admin → {v.scherm}</>;
  if (v.geheim) return <span title="Geheimen staan alleen in .env, nooit in het beheerpaneel">alleen <code>.env</code> (geheim)</span>;
  if (v.alleenEnvReden) return <span title={v.alleenEnvReden}>alleen <code>.env</code></span>;
  return <>alleen <code>.env</code></>;
}

export default function Omgevingsvariabelen(): ReactNode {
  const [zoek, setZoek] = useState('');
  const [onderdeel, setOnderdeel] = useState('');
  const [alleenPaneel, setAlleenPaneel] = useState(false);
  const onderdelen = useMemo(() => [...new Set(variabelen.map((v) => v.onderdeel))].sort((a, b) => a.localeCompare(b, 'nl')), []);
  const gevonden = useMemo(() => {
    const woorden = zoek.toLowerCase().split(/\s+/).filter(Boolean);
    return variabelen.filter((v) => {
      if (onderdeel && v.onderdeel !== onderdeel) return false;
      if (alleenPaneel && !v.scherm) return false;
      const tekst = `${v.naam} ${v.uitleg} ${v.scherm} ${v.onderdeel}`.toLowerCase();
      return woorden.every((w) => tekst.includes(w));
    });
  }, [zoek, onderdeel, alleenPaneel]);

  return (
    <div>
      <div className={styles.filters} role="search">
        <label className={styles.zoek}>
          <span>Zoek op naam of uitleg</span>
          <input type="search" value={zoek} onChange={(e) => setZoek(e.target.value)} placeholder="bijvoorbeeld vertaler bewaar" />
        </label>
        <label>
          <span>Onderdeel</span>
          <select value={onderdeel} onChange={(e) => setOnderdeel(e.target.value)}>
            <option value="">Alle onderdelen</option>
            {onderdelen.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </label>
        <label className={styles.vink}>
          <input type="checkbox" checked={alleenPaneel} onChange={(e) => setAlleenPaneel(e.target.checked)} />
          <span>Alleen wat ook in het beheerpaneel staat</span>
        </label>
      </div>
      <p aria-live="polite" className={styles.telling}>
        {gevonden.length} van {variabelen.length} variabelen
      </p>
      <div className={styles.tabel}>
        <table>
          <thead>
            <tr>
              <th scope="col">Variabele</th>
              <th scope="col">Standaard</th>
              <th scope="col">Ook in het beheerpaneel</th>
              <th scope="col">Uitleg</th>
            </tr>
          </thead>
          <tbody>
            {gevonden.map((v) => (
              <tr key={v.naam} id={v.naam}>
                <td>
                  <code className={styles.naam}><Naam naam={v.naam} /></code>
                  <div className={styles.stil}>
                    {v.onderdeel}
                    {v.bestand !== '.env.example' && <> · <code>{v.bestand}</code></>}
                    {v.optioneel && <> · optioneel</>}
                  </div>
                </td>
                <td data-kop="Standaard"><Standaard v={v} /></td>
                <td data-kop="Ook in het beheerpaneel"><Waar v={v} /></td>
                <td data-kop="Uitleg">{v.uitleg || <span className={styles.stil}>Zie de documentatie van het onderdeel.</span>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
