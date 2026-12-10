export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Start', pageFile: 'HomePage' },
  { path: '/kuechen-moebelmontage', label: 'Küchen- & Möbelmontage', pageFile: 'KuechenMoebelmontagePage' },
  { path: '/montage-reparatur', label: 'Montage & Reparatur', pageFile: 'MontageReparaturPage' },
  { path: '/bodenverlegung', label: 'Bodenverlegung', pageFile: 'BodenverlegungPage' },
  { path: '/hausmeister-reinigung', label: 'Hausmeister & Reinigung', pageFile: 'HausmeisterReinigungPage' },
  { path: '/kontakt', label: 'Kontakt', pageFile: 'KontaktPage' },
  { path: '/impressum', label: 'Impressum', pageFile: 'ImpressumPage' },
  { path: '/datenschutz', label: 'Datenschutz', pageFile: 'DatenschutzPage' },
];
