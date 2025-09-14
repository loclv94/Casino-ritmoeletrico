import betanoLogo from "../assets/icons/brand-logos/Betano-Logo.png";
import casino888Logo from "../assets/icons/brand-logos/888-casino.png";
import bacanaplayLogo from "../assets/icons/brand-logos/bacanaplay-logo.png";

export const LANGUAGE = "pt";
export const SITE_NAME = "Passeio da Aventura";

export const BRANDS = [
  {
    name: "Betano",
    href: "https://www.betano.pt/",
    logo: betanoLogo.src,
    rating: 4.8,
    votes: 1823,
    usps: [
      "Certificação SRIJ para máxima confiança",
      "Transações blindadas com encriptação avançada",
      "Assistência especializada sempre disponível",
    ],
  },
  {
    name: "888 Casino",
    href: "https://www.888.pt/",
    logo: casino888Logo.src,
    rating: 4.7,
    votes: 980,
    usps: [
      "Certificação SRIJ para máxima confiança",
      "Transações blindadas com encriptação avançada",
      "Assistência especializada sempre disponível",
    ],
  },
  {
    name: "BacanaPlay",
    href: "https://www.bacanaplay.pt/",
    logo: bacanaplayLogo.src,
    rating: 4.5,
    votes: 756,
    usps: [
      "Certificação SRIJ para máxima confiança",
      "Transações blindadas com encriptação avançada",
      "Assistência especializada sempre disponível",
    ],
  },
];
export const FOOTER_LINKS = [
  {
    label: "Política de Privacidade",
    href: "/privacy-policy",
  },
  {
    label: "Termos e Condições",
    href: "/terms-and-conditions",
  },
  {
    label: "Jogo Responsável",
    href: "/responsible-gambling",
  },
];
