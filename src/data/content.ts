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
  sub:
    "Há 30 anos a Costa Dourada engarrafa a água da própria fonte e entrega para casas, comércios e empresas de Maragogi e região.",
}

export const facts = [
  { figure: "30 anos", label: "de água mineral em Maragogi" },
  { figure: "1 fonte", label: "própria, de onde vem toda a nossa água" },
  { figure: "Local", label: "envase e equipe da região" },
  { figure: "Entrega", label: "em Maragogi e região" },
]

export const about = {
  title: "Uma empresa de Maragogi, feita por quem é daqui",
  lead:
    "A Costa Dourada nasceu com um objetivo simples: levar água mineral de qualidade, direto da fonte, para as famílias e os negócios da nossa região.",
  body:
    "Ao longo de 30 anos crescemos sem perder o que nos trouxe até aqui: trabalho, respeito às nossas raízes e compromisso com quem confia na nossa água.",
  tagline: "Pureza e qualidade direto da fonte",
}

export const values = [
  { title: "Trabalho", text: "O trabalho por aqui não para" },
  { title: "Liberdade", text: "Construir um futuro melhor" },
  { title: "Família", text: "Parte da rotina de tantas famílias" },
  { title: "Raízes", text: "Sem esquecer de onde viemos" },
]

export const steps = [
  {
    index: "01",
    title: "A fonte",
    text: "A água vem da nossa fonte, em Maragogi",
  },
  {
    index: "02",
    title: "O envase",
    text: "Garrafões e garrafas são envasados e rotulados na nossa própria estrutura",
  },
  {
    index: "03",
    title: "A equipe",
    text: "Um time dedicado acompanha cada etapa, do envase à carga",
  },
  {
    index: "04",
    title: "A entrega",
    text: "A água chega a casas, comércios e empresas de Maragogi e região",
  },
]

export const products = [
  {
    name: "Garrafão",
    size: "20 L",
    desc: "Para casa, comércio e escritório",
    track: "garrafao",
  },
  {
    name: "Garrafa grande",
    size: "1,5 L",
    desc: "Para a geladeira e o dia a dia",
    track: "garrafa",
  },
  {
    name: "Garrafa pequena",
    size: "500 mL",
    desc: "Para levar para onde for",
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
