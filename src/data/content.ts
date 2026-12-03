export const WA = "https://wa.me/558232969103"
export const IG = "https://www.instagram.com/agua.costadourada/"
export const EMAIL = "aguacostadourada@gmail.com"
export const MAPS =
  "https://www.google.com/maps/search/?api=1&query=Rodovia+AL-101+km+06+Ponta+de+Mangue+Maragogi+AL"
export const OSM =
  "https://www.openstreetmap.org/export/embed.html?bbox=-35.182171%2C-8.962001%2C-35.162171%2C-8.942001&layer=mapnik&marker=-8.952001%2C-35.172171"

export const brand = {
  name: "Costa Dourada",
  meta: "Maragogi, Alagoas · desde 1995",
  headline: "Água mineral direto da nossa fonte em Maragogi",
  sub: "Há 30 anos engarrafamos a água da própria fonte e entregamos em casas, comércios e empresas de Maragogi e região.",
}

export const facts = [
  { figure: "30 anos", label: "engarrafando em Maragogi" },
  { figure: "1 fonte", label: "própria, sem comprar de fora" },
  { figure: "Local", label: "envase e equipe daqui" },
  { figure: "Entrega", label: "Maragogi e região" },
]

export const about = {
  title: "Uma empresa de Maragogi, feita por quem é daqui",
  lead:
    "A Costa Dourada existe para levar água mineral da nossa fonte às famílias e aos negócios da região.",
  body:
    "Em 30 anos crescemos sem mudar o básico: trabalho local, respeito às raízes e compromisso com quem bebe a nossa água.",
  tagline: "Da fonte ao garrafão, aqui em Maragogi",
}

export const values = [
  { title: "Trabalho", text: "Envase, carga e entrega no mesmo dia útil" },
  { title: "Família", text: "Água que entra na rotina de casa e de comércio" },
  { title: "Raízes", text: "Fonte, equipe e entrega na própria região" },
]

export const steps = [
  {
    index: "01",
    title: "A fonte",
    text: "A água sai da nossa fonte em Maragogi",
  },
  {
    index: "02",
    title: "O envase",
    text: "Garrafões e garrafas saem rotulados da nossa estrutura",
  },
  {
    index: "03",
    title: "A equipe",
    text: "O time local acompanha do envase à carga",
  },
  {
    index: "04",
    title: "A entrega",
    text: "Chega em casas, comércios e empresas da região",
  },
]

export const products = [
  {
    name: "Garrafão",
    size: "20 L",
    desc: "Casa, comércio e escritório",
    track: "garrafao",
  },
  {
    name: "Garrafa grande",
    size: "1,5 L",
    desc: "Geladeira e dia a dia",
    track: "garrafa",
  },
  {
    name: "Garrafa pequena",
    size: "500 mL",
    desc: "Para levar",
    track: "pequenas",
  },
]

export const states = [
  "AC",
  "AL",
  "AP",
  "AM",
  "BA",
  "CE",
  "DF",
  "ES",
  "GO",
  "MA",
  "MT",
  "MS",
  "MG",
  "PA",
  "PB",
  "PR",
  "PE",
  "PI",
  "RJ",
  "RN",
  "RS",
  "RO",
  "RR",
  "SC",
  "SP",
  "SE",
  "TO",
] as const

export const stateNames: Record<(typeof states)[number], string> = {
  AC: "Acre",
  AL: "Alagoas",
  AP: "Amapá",
  AM: "Amazonas",
  BA: "Bahia",
  CE: "Ceará",
  DF: "Distrito Federal",
  ES: "Espírito Santo",
  GO: "Goiás",
  MA: "Maranhão",
  MT: "Mato Grosso",
  MS: "Mato Grosso do Sul",
  MG: "Minas Gerais",
  PA: "Pará",
  PB: "Paraíba",
  PR: "Paraná",
  PE: "Pernambuco",
  PI: "Piauí",
  RJ: "Rio de Janeiro",
  RN: "Rio Grande do Norte",
  RS: "Rio Grande do Sul",
  RO: "Rondônia",
  RR: "Roraima",
  SC: "Santa Catarina",
  SP: "São Paulo",
  SE: "Sergipe",
  TO: "Tocantins",
}
