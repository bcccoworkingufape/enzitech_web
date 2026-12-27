import type { CSSProperties } from 'react';
import { ArrowUpRight } from '@phosphor-icons/react';

interface Partner {
  name: string;
  /** Nome completo exibido ao expandir; "\n" define a quebra de linha. */
  fullName: string;
  logo: { src: string; height: number };
  url: string;
}

const PARTNERS: Partner[] = [
  {
    name: 'UFAPE',
    fullName: 'Universidade Federal do\nAgreste de Pernambuco',
    logo: { src: '/svgs/partners/ufape.svg', height: 68 },
    url: 'https://ufape.edu.br',
  },
  {
    name: 'BCC Coworking',
    fullName: 'Laboratório de Pesquisa,\nDesenvolvimento e Inovação',
    logo: { src: '/svgs/partners/bcc_coworking.svg', height: 30 },
    url: 'http://bcccoworking.ufape.edu.br',
  },
  {
    name: 'LEMA',
    fullName: 'Laboratório de Enzimologia\ne Microbiologia Ambiental',
    logo: { src: '/svgs/partners/lema.svg', height: 60 },
    url: 'https://www.instagram.com/lema_biotec/',
  },
];

export function PartnerLogos() {
  return (
    <ul className="partners" aria-label="Instituição e laboratórios responsáveis">
      {PARTNERS.map(({ name, fullName, logo, url }) => (
        <li key={name}>
          <a className="partner" href={url} target="_blank" rel="noopener noreferrer">
            <span className="partner-mark">
              <img src={logo.src} alt={name} style={{ '--logo-height': `${logo.height}px` } as CSSProperties} />
            </span>
            <span className="partner-info">
              {fullName}
              <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
