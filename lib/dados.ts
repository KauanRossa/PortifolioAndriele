export const contato = {
  email: "andrielesoaresmelo@gmail.com",
  telefone: "(48) 99658-2742",
  whatsapp:
    "https://wa.me/5548996582742?text=Ol%C3%A1%2C%20Andriele!%20Vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar.",
  instagram: "https://www.instagram.com/aa_andriele",
  linkedin: "https://www.linkedin.com/in/andriele-soares-melo-ferreira-5641bb2bb/",
  curriculo: "/pdfs/curriculo.pdf",
}

export type Desenho = { nome: string; arquivo: string; largura: number; altura: number }
/** x e y são a posição do ponto na planta, em porcentagem. */
export type Parada = Desenho & { texto: string; x: number; y: number }
export type Comodo = { nome: string; area?: string; pontos: string }

const cw = "/projetos/coworking/"
const casa = "/projetos/casa/"
const chef = "/projetos/chef/"
const conj = "/projetos/conjunto/"

export const paradasCoworking: Parada[] = [
  { nome: "Chegada", texto: "O caminho de paver leva ao deck de madeira. A entrada olha para o lado de maior movimento.", arquivo: cw + "frente.webp", largura: 1536, altura: 1024, x: 34, y: 84 },
  { nome: "Espaço coletivo", texto: "19,30 m² com mesas redondas e sofá, para trabalhar junto ou fazer uma pausa.", arquivo: cw + "convivio.webp", largura: 1200, altura: 800, x: 38, y: 50 },
  { nome: "Espaço individual", texto: "9,90 m² para concentrar. As portas de correr funcionam como divisórias.", arquivo: cw + "individual.webp", largura: 878, altura: 1024, x: 71, y: 48 },
  { nome: "Sala de reunião", texto: "5,60 m² para os grupos, com janela para o jardim da frente.", arquivo: cw + "reuniao.webp", largura: 1200, altura: 800, x: 66, y: 71 },
  { nome: "Copa", texto: "5,33 m² abertos para o espaço coletivo, com bancada.", arquivo: cw + "copa.webp", largura: 1200, altura: 918, x: 34, y: 30 },
  { nome: "Área de lazer", texto: "34 m² nos fundos, com móveis de pallet. Também recebe quem vem pelo outro lado do terreno.", arquivo: cw + "posterior.webp", largura: 1536, altura: 1024, x: 38, y: 11 },
]

export const etapas = [
  { nome: "Primeira ideia no papel", arquivo: cw + "croqui.webp", largura: 600, altura: 1090 },
  { nome: "Estudo de volume", arquivo: cw + "volume.webp", largura: 900, altura: 866 },
  { nome: "Modelo no SketchUp", arquivo: cw + "modelo.webp", largura: 832, altura: 528 },
  { nome: "Imagem final", arquivo: cw + "frente.webp", largura: 1536, altura: 1024 },
] satisfies Desenho[]

export const desenhosCoworking = [
  { nome: "Fachada frontal", arquivo: cw + "frontal.webp", largura: 1600, altura: 596 },
  { nome: "Fachada posterior", arquivo: cw + "posterior-d.webp", largura: 1600, altura: 590 },
  { nome: "Lateral esquerda", arquivo: cw + "lateral-esq.webp", largura: 1800, altura: 433 },
  { nome: "Lateral direita", arquivo: cw + "lateral-dir.webp", largura: 1800, altura: 447 },
  { nome: "Corte A", arquivo: cw + "corte-a.webp", largura: 1700, altura: 522 },
  { nome: "Corte B", arquivo: cw + "corte-b.webp", largura: 1600, altura: 639 },
] satisfies Desenho[]

export const desenhosCasa = [
  { nome: "Fachada frontal", arquivo: casa + "frontal.webp", largura: 1500, altura: 752 },
  { nome: "Fachada posterior", arquivo: casa + "posterior.webp", largura: 1500, altura: 732 },
  { nome: "Lateral esquerda", arquivo: casa + "lateral-esq.webp", largura: 1600, altura: 702 },
  { nome: "Lateral direita", arquivo: casa + "lateral-dir.webp", largura: 1600, altura: 619 },
  { nome: "Corte AA", arquivo: casa + "corte-a.webp", largura: 1600, altura: 775 },
  { nome: "Corte BB", arquivo: casa + "corte-b.webp", largura: 1500, altura: 912 },
] satisfies Desenho[]

/** Volta pelo conjunto, da entrada para o fundo do terreno. */
export const paradasConjunto: Parada[] = [
  { nome: "Casa térrea", texto: "Fica na ponta do primeiro bloco, ao lado da horta comunitária.", arquivo: conj + "horta.webp", largura: 1800, altura: 897, x: 55, y: 75 },
  { nome: "Área privada", texto: "Cada casa tem a sua nos fundos, separada por cerca viva.", arquivo: conj + "fundos-terreo.webp", largura: 1800, altura: 910, x: 40, y: 93 },
  { nome: "Bloco do meio", texto: "Quatro casas de tijolo à vista, com um espaço pet na ponta.", arquivo: conj + "meio.webp", largura: 1800, altura: 905, x: 40, y: 39 },
  { nome: "Tijolo e madeira", texto: "O brise de madeira cobre o andar de cima. As esquadrias são azul-petróleo.", arquivo: conj + "frente.webp", largura: 1800, altura: 884, x: 34, y: 23 },
  { nome: "Área coletiva", texto: "186,94 m² de gramado, com árvores e mesas para quem mora ali.", arquivo: conj + "frente-parque.webp", largura: 1800, altura: 855, x: 84, y: 16 },
  { nome: "Dois andares", texto: "As janelas de cima olham para o jardim de cada casa.", arquivo: conj + "fundos.webp", largura: 1800, altura: 789, x: 40, y: 6 },
]

export const desenhosChef = [
  { nome: "Fachada frontal", arquivo: chef + "frontal.webp", largura: 1700, altura: 427 },
  { nome: "Fachada posterior", arquivo: chef + "posterior.webp", largura: 1700, altura: 486 },
  { nome: "Corte AA", arquivo: chef + "corte-a.webp", largura: 1800, altura: 402 },
  { nome: "Corte BB", arquivo: chef + "corte-b.webp", largura: 1600, altura: 475 },
] satisfies Desenho[]

/** Contorno de cada ambiente sobre a planta da Casa do Chef (planta.webp, 1640 x 2240). */
export const comodosChef: Comodo[] = [
  { nome: "Cozinha", area: "27,40", pontos: "448,924 893,924 893,1139 448,1139" },
  { nome: "Living", area: "29,45", pontos: "448,1139 893,1139 893,1541 807,1541 807,1464 448,1464" },
  { nome: "Estúdio gastronômico", area: "10,60", pontos: "1029,803 1163,803 1163,1037 904,1037 904,935 1029,935" },
  { nome: "Despensa", area: "3,42", pontos: "904,803 1020,803 1020,924 904,924" },
  { nome: "Área de serviço", area: "4,80", pontos: "715,803 893,803 893,915 715,915" },
  { nome: "Dormitório I", area: "16,33", pontos: "904,1408 987,1408 987,1520 1163,1520 1163,1747 904,1747" },
  { nome: "Dormitório II", area: "14,00", pontos: "904,1051 1163,1051 1163,1275 904,1275" },
  { nome: "Banho da suíte", area: "4,95", pontos: "997,1403 1192,1403 1192,1509 997,1509" },
  { nome: "Banho social", area: "4,95", pontos: "997,1285 1192,1285 1192,1392 997,1392" },
  { nome: "Circulação", area: "2,14", pontos: "904,1285 987,1285 987,1397 904,1397" },
  { nome: "Garagem", area: "36,00", pontos: "407,1475 796,1475 796,1861 407,1861" },
  { nome: "Deck e piscina", pontos: "83,139 1513,139 1516,675 83,675" },
]

/** Contorno de cada ambiente sobre a planta da casa (planta.webp, 1620 x 1170). */
export const comodosCasa: Comodo[] = [
  { nome: "Sala de estar e cozinha", area: "28,60", pontos: "535,156 1301,156 1301,584 535,584" },
  { nome: "Dormitório I", area: "11,62", pontos: "80,601 538,601 538,708 374,708 374,996 80,996" },
  { nome: "Dormitório III", area: "10,51", pontos: "1012,601 1429,601 1429,996 1167,996 1167,708 1012,708" },
  { nome: "Garagem", area: "10,00", pontos: "251,156 519,156 519,584 251,584" },
  { nome: "Dormitório II", area: "7,01", pontos: "702,724 995,724 995,996 702,996" },
  { nome: "Banho III", area: "4,51", pontos: "1012,724 1150,724 1150,1096 1012,1096" },
  { nome: "Área de serviço", area: "4,40", pontos: "1317,290 1488,290 1488,584 1317,584" },
  { nome: "Circulação", area: "4,20", pontos: "546,601 995,601 995,708 546,708" },
  { nome: "Banho da suíte", area: "3,70", pontos: "391,724 529,724 529,1028 391,1028" },
  { nome: "Banho social", area: "3,70", pontos: "546,724 685,724 685,1028 546,1028" },
]

/** Fase da faculdade: começou em fevereiro de 2025 e muda quando o semestre acaba, em julho e dezembro. */
export function faseAtual(hoje = new Date()) {
  const mes = hoje.getMonth()
  const fase = (hoje.getFullYear() - 2025) * 2 + (mes === 11 ? 3 : mes >= 6 ? 2 : 1)
  return Math.min(Math.max(fase, 1), 10)
}
