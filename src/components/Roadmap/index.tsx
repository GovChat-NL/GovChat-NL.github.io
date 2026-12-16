import {useMemo, useState} from 'react';
import type {ReactNode} from 'react';
import clsx from 'clsx';
import roadmap from '@site/src/data/roadmap.json';

import styles from './styles.module.css';

type Item = {
  titel: string;
  thema: string;
  horizon: string;
  status: string;
  url?: string;
};

const HORIZONS: {naam: string; uitleg: string}[] = [
  {naam: 'Nu', uitleg: 'Hier wordt nu aan gewerkt, of het is al in gebruik.'},
  {naam: 'Hierna', uitleg: 'Staat klaar om als volgende op te pakken.'},
  {naam: 'Later', uitleg: 'Plannen en ideeën zonder datum. De volgorde ligt nog niet vast.'},
  {naam: 'Doorlopend', uitleg: 'Werk dat nooit af is.'},
];

const THEMAS = ['Apps', 'Koppelingen', 'Platform'];

const STATUSSEN: {naam: string; soort: string; uitleg: string}[] = [
  {naam: 'Gereed', soort: 'gereed', uitleg: 'Afgerond en beschikbaar.'},
  {naam: 'Lopend', soort: 'lopend', uitleg: 'In gebruik en wordt doorontwikkeld.'},
  {naam: 'Pilot', soort: 'lopend', uitleg: 'Wordt in de praktijk beproefd.'},
  {naam: 'In ontwikkeling', soort: 'bouw', uitleg: 'Er wordt aan gebouwd.'},
  {naam: 'Gepland', soort: 'gepland', uitleg: 'Besloten, maar nog niet gestart.'},
  {naam: 'Verkenning', soort: 'verkenning', uitleg: 'We onderzoeken of en hoe dit kan.'},
  {naam: 'Idee', soort: 'idee', uitleg: 'Een voorstel, nog zonder besluit.'},
  {naam: 'On hold', soort: 'hold', uitleg: 'Tijdelijk stilgezet.'},
];

function volgorde(lijst: string[], waarde: string): number {
  const index = lijst.indexOf(waarde);
  return index === -1 ? lijst.length : index;
}

function statusSoort(status: string): string {
  return STATUSSEN.find((s) => s.naam === status)?.soort ?? 'idee';
}

function Titel({item}: {item: Item}): ReactNode {
  const splitsing = item.titel.indexOf(': ');
  const inhoud =
    splitsing > 0 ? (
      <>
        <strong>{item.titel.slice(0, splitsing)}</strong>
        <span className={styles.titelRest}>{item.titel.slice(splitsing + 2)}</span>
      </>
    ) : (
      <strong>{item.titel}</strong>
    );
  return item.url ? (
    <a href={item.url} className={styles.titelLink}>
      {inhoud}
    </a>
  ) : (
    inhoud
  );
}

function StatusLabel({status}: {status: string}): ReactNode {
  return (
    <span className={clsx(styles.status, styles[`status_${statusSoort(status)}`])}>
      {status}
    </span>
  );
}

export default function Roadmap(): ReactNode {
  const items = roadmap.items as Item[];
  const [thema, setThema] = useState<string>('Alles');

  const themas = useMemo(() => {
    const extra = [...new Set(items.map((i) => i.thema))].filter(
      (t) => !THEMAS.includes(t),
    );
    return [...THEMAS.filter((t) => items.some((i) => i.thema === t)), ...extra];
  }, [items]);

  const horizons = useMemo(() => {
    const bekend = HORIZONS.filter((h) => items.some((i) => i.horizon === h.naam));
    const extra = [...new Set(items.map((i) => i.horizon))]
      .filter((h) => !HORIZONS.some((b) => b.naam === h))
      .map((naam) => ({naam, uitleg: ''}));
    return [...bekend, ...extra];
  }, [items]);

  const statusNamen = STATUSSEN.map((s) => s.naam);
  const zichtbareThemas = thema === 'Alles' ? themas : [thema];
  const bijgewerkt = new Date(roadmap.bijgewerkt).toLocaleDateString('nl-NL', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Europe/Amsterdam',
  });

  return (
    <div className={styles.roadmap}>
      <div className={styles.balk}>
        <div className={styles.filters} role="group" aria-label="Toon thema">
          {['Alles', ...themas].map((naam) => (
            <button
              key={naam}
              type="button"
              className={clsx(styles.filter, thema === naam && styles.filterActief)}
              aria-pressed={thema === naam}
              onClick={() => setThema(naam)}>
              {naam}
              <span className={styles.filterAantal}>
                {naam === 'Alles'
                  ? items.length
                  : items.filter((i) => i.thema === naam).length}
              </span>
            </button>
          ))}
        </div>
        <p className={styles.bijgewerkt}>Bijgewerkt op {bijgewerkt}</p>
      </div>

      {horizons.map((horizon) => {
        const binnenHorizon = items.filter(
          (i) => i.horizon === horizon.naam && zichtbareThemas.includes(i.thema),
        );
        if (binnenHorizon.length === 0) {
          return null;
        }
        return (
          <section key={horizon.naam} className={styles.horizon}>
            <header className={styles.horizonKop}>
              <h2 id={`horizon-${horizon.naam.toLowerCase()}`}>{horizon.naam}</h2>
              {horizon.uitleg && <p>{horizon.uitleg}</p>}
            </header>
            <div
              className={clsx(
                styles.kolommen,
                zichtbareThemas.length === 1 && styles.kolommenEnkel,
              )}>
              {zichtbareThemas.map((naam) => {
                const lijst = binnenHorizon
                  .filter((i) => i.thema === naam)
                  .map((item, index) => ({item, index}))
                  .sort(
                    (a, b) =>
                      volgorde(statusNamen, a.item.status) -
                        volgorde(statusNamen, b.item.status) || a.index - b.index,
                  );
                if (lijst.length === 0) {
                  return null;
                }
                return (
                  <div key={naam} className={styles.kolom}>
                    <h3 className={styles.kolomKop}>
                      {naam}
                      <span className={styles.kolomAantal}>{lijst.length}</span>
                    </h3>
                    <ul className={styles.lijst}>
                      {lijst.map(({item}) => (
                        <li key={item.titel} className={styles.item}>
                          <span className={styles.titel}>
                            <Titel item={item} />
                          </span>
                          <StatusLabel status={item.status} />
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}

      <section className={styles.legenda} aria-label="Uitleg van de statussen">
        <h2 id="statussen">Wat betekenen de statussen?</h2>
        <dl>
          {STATUSSEN.filter((s) => items.some((i) => i.status === s.naam)).map((s) => (
            <div key={s.naam} className={styles.legendaRij}>
              <dt>
                <StatusLabel status={s.naam} />
              </dt>
              <dd>{s.uitleg}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
