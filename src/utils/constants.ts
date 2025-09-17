import betanoLogo from "../assets/icons/brand-logos/Betano-Logo.png";
import casino888Logo from "../assets/icons/brand-logos/888-casino.png";
import bacanaplayLogo from "../assets/icons/brand-logos/bacanaplay-logo.png";

export const LANGUAGE = "pt";
export const SITE_NAME = "Ritmo Eletrico";

export const BRANDS = [
  {
    name: "Betano",
    href: "https://www.betano.pt/",
    logo: betanoLogo.src,
    rating: 4.8,
    votes: 1823,
    usps: [
      "Totalmente licenciado pelo SRIJ",
      "Levantamentos rápidos e protegidos",
      "Equipa de suporte em português",
    ],
  },
  {
    name: "888 Casino",
    href: "https://www.888.pt/",
    logo: casino888Logo.src,
    rating: 4.7,
    votes: 3280,
    usps: [
      "Operador internacional regulamentado em Portugal",
      "Transações seguras com encriptação avançada",
      "Apoio ao cliente disponível 24/7",
    ],
  },
  {
    name: "BacanaPlay",
    href: "https://www.bacanaplay.pt/",
    logo: bacanaplayLogo.src,
    rating: 4.5,
    votes: 2556,
    usps: [
      "Licença válida do SRIJ",
      "Depósitos simples e levantamentos fiáveis",
      "Serviço de apoio especializado",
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
