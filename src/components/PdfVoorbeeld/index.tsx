import type {ReactNode} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';

import styles from './styles.module.css';

type Props = {
  /** Pad naar de pdf in static/, bijvoorbeeld /documents/dpia/bestand.pdf */
  src: string;
  /** Beschrijving voor schermlezers en als titel van het venster */
  titel: string;
};

// Toont een pdf in de pagina, met de ingebouwde pdf-viewer van de browser.
// Kan de browser dat niet (vaak op een telefoon), dan blijft de downloadlink over.
export default function PdfVoorbeeld({src, titel}: Props): ReactNode {
  const url = useBaseUrl(src);
  return (
    <figure className={styles.voorbeeld}>
      <iframe className={styles.venster} src={`${url}#view=FitH`} title={titel} loading="lazy" />
      <figcaption className={styles.onderschrift}>
        Zie je hierboven niets, bijvoorbeeld op een telefoon?{' '}
        <a href={url} target="_blank" rel="noopener">
          Open de pdf in een nieuw tabblad
        </a>
        .
      </figcaption>
    </figure>
  );
}
