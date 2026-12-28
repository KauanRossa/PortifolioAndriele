import * as THREE from "three"

/**
 * O coworking em 3D, montado com as medidas da planta e das fachadas (em metros).
 * x vai da divisa esquerda para a direita, z vai dos fundos para a frente do terreno.
 */
const LOTE = { x: 9.9, z: 18 }
const X = (v: number) => v - LOTE.x / 2
const Z = (v: number) => v - LOTE.z / 2
const PAREDE = 0.12
const BAIXO = 2.69 // altura das paredes do bloco da esquerda
const ALTO = 3.28 // altura das paredes do bloco da direita

type Vao = { a: number; b: number; de: number; ate: number; meio?: boolean }
type Parede = { eixo: "x" | "z"; fixo: number; a: number; b: number; h: number; vaos?: Vao[]; dentro?: boolean }

const paredes: Parede[] = [
  { eixo: "z", fixo: 2.05, a: 4.3, b: 11.72, h: BAIXO, vaos: [{ a: 7.6, b: 8.55, de: 1.6, ate: 2.1 }, { a: 8.62, b: 9.57, de: 1.6, ate: 2.1 }, { a: 9.64, b: 10.6, de: 1.6, ate: 2.1 }] },
  { eixo: "x", fixo: 4.36, a: 2, b: 4.86, h: BAIXO },
  { eixo: "z", fixo: 4.8, a: 4.3, b: 6.31, h: BAIXO },
  { eixo: "x", fixo: 6.37, a: 4.74, b: 7.9, h: ALTO, vaos: [{ a: 4.9, b: 5.82, de: 0, ate: 2.19 }, { a: 5.95, b: 7.22, de: 0.69, ate: 2.19, meio: true }] },
  { eixo: "z", fixo: 7.84, a: 6.31, b: 13.71, h: ALTO },
  { eixo: "x", fixo: 13.65, a: 4.74, b: 7.9, h: ALTO, vaos: [{ a: 5.34, b: 7.29, de: 0.55, ate: 2.79, meio: true }] },
  { eixo: "z", fixo: 4.8, a: 11.66, b: 13.71, h: ALTO },
  { eixo: "x", fixo: 11.66, a: 2, b: 4.74, h: BAIXO, vaos: [{ a: 2.24, b: 3.26, de: 0, ate: 2.19 }, { a: 3.53, b: 4.5, de: 0.41, ate: 2.19 }] },
  { eixo: "x", fixo: 11.72, a: 5.86, b: 7.78, h: 2.6, dentro: true },
  { eixo: "z", fixo: 5.83, a: 6.43, b: 11.66, h: 2.6, dentro: true, vaos: [{ a: 6.5, b: 7.75, de: 0.1, ate: 2.4, meio: true }, { a: 7.8, b: 9.05, de: 0.1, ate: 2.4, meio: true }, { a: 9.1, b: 10.35, de: 0.1, ate: 2.4, meio: true }] },
]

const telhados = [
  { x0: 1.21, x1: 5.65, z0: 3.5, z1: 12.5, y0: BAIXO, y1: 3.14 },
  { x0: 3.97, x1: 8.72, z0: 5.5, z1: 14.5, y0: ALTO, y1: 3.74 },
]

const faixa = (p: number, a: number, b: number) => {
  const t = Math.min(1, Math.max(0, (p - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

/** Textura pequena desenhada na hora, para não baixar imagem. */
function textura(l: number, a: number, pintar: (g: CanvasRenderingContext2D) => void, rx = 1, rz = 1) {
  const c = document.createElement("canvas")
  c.width = l
  c.height = a
  pintar(c.getContext("2d")!)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  t.repeat.set(rx, rz)
  t.anisotropy = 8
  return t
}

// Sorteio com semente: o jardim sai igual em toda visita.
function sorteio(s = 7) {
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646
}

export type Cena = ReturnType<typeof criarCena>

export function criarCena(canvas: HTMLCanvasElement, leve: boolean, parado = false) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" })
  renderer.setPixelRatio(Math.min(devicePixelRatio, leve ? 1.6 : 2))
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.15
  renderer.shadowMap.enabled = !leve
  renderer.shadowMap.type = THREE.PCFSoftShadowMap

  const cena = new THREE.Scene()
  cena.fog = new THREE.Fog(0x0d0b09, 34, 62)
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 120)
  const rand = sorteio()

  /* ---------- Desenho em linhas ---------- */
  const cobre = 0xe0a878
  const seg: number[] = []
  const linha = (x0: number, z0: number, x1: number, z1: number) => seg.push(X(x0), 0.03, Z(z0), X(x1), 0.03, Z(z1))
  const caixa = (x0: number, z0: number, x1: number, z1: number) => {
    linha(x0, z0, x1, z0)
    linha(x1, z0, x1, z1)
    linha(x1, z1, x0, z1)
    linha(x0, z1, x0, z0)
  }
  const arco = (cx: number, cz: number, r: number, de = 0, ate = Math.PI * 2, n = 28) => {
    for (let i = 0; i < n; i++) {
      const a = de + ((ate - de) * i) / n
      const b = de + ((ate - de) * (i + 1)) / n
      linha(cx + Math.cos(a) * r, cz + Math.sin(a) * r, cx + Math.cos(b) * r, cz + Math.sin(b) * r)
    }
  }
  caixa(0, 0, LOTE.x, LOTE.z)
  for (const p of paredes) {
    const m = PAREDE / 2
    if (p.eixo === "x") caixa(p.a, p.fixo - m, p.b, p.fixo + m)
    else caixa(p.fixo - m, p.a, p.fixo + m, p.b)
  }
  linha(0, 4.3, 7.9, 4.3)
  linha(7.9, 0, 7.9, 6.3)
  for (let i = 0; i < 11; i++) linha(4.9 + i * 0.28, 4.36, 4.9 + i * 0.28, 6.25)
  for (let i = 0; i < 10; i++) linha(2.1 + i * 0.28, 11.75, 2.1 + i * 0.28, 13.7)
  linha(2.29, 13.71, 2.29, 18)
  linha(4.44, 13.71, 4.44, 18)
  arco(2.24, 11.6, 1, -Math.PI / 2, 0, 12)
  arco(5.82, 6.43, 0.92, Math.PI / 2, Math.PI, 12)
  arco(4.75, 8.06, 0.5)
  arco(4.24, 10.28, 0.5)
  caixa(5.7, 12.35, 7.55, 13.05)
  caixa(7.3, 6.45, 7.78, 11.6)
  caixa(2.12, 4.42, 4.7, 5.05)
  caixa(2.12, 6.4, 3.8, 6.75)
  caixa(2.12, 8.7, 2.85, 10.35)
  // cotas, do lado de fora do lote
  const cota = (x0: number, z0: number, x1: number, z1: number) => {
    linha(x0, z0, x1, z1)
    const v = x0 === x1
    for (const [x, z] of [[x0, z0], [x1, z1]]) v ? linha(x - 0.22, z, x + 0.22, z) : linha(x, z - 0.22, x, z + 0.22)
  }
  cota(0, -0.9, 2, -0.9)
  cota(2, -0.9, 7.9, -0.9)
  cota(7.9, -0.9, 9.9, -0.9)
  cota(10.8, 0, 10.8, 4.3)
  cota(10.8, 4.3, 10.8, 13.71)
  cota(10.8, 13.71, 10.8, 18)
  const gPlanta = new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute(seg, 3))
  const mPlanta = new THREE.LineBasicMaterial({ color: cobre, transparent: true })
  const planta = new THREE.LineSegments(gPlanta, mPlanta)
  cena.add(planta)
  const totalLinhas = seg.length / 3

  const malha = new THREE.GridHelper(80, 80, 0x4a3a2c, 0x2a231c)
  ;(malha.material as THREE.Material).transparent = true
  ;(malha.material as THREE.Material).opacity = 0.55
  malha.position.y = -0.04
  cena.add(malha)

  /* ---------- Chão ---------- */
  const mGrama = new THREE.MeshStandardMaterial({
    roughness: 1,
    transparent: true,
    map: textura(256, 256, (g) => {
      g.fillStyle = "#4c6b2c"
      g.fillRect(0, 0, 256, 256)
      for (let i = 0; i < 5200; i++) {
        g.fillStyle = ["#3f5c22", "#5d7f35", "#6b8d3e", "#36501d"][Math.floor(rand() * 4)]
        g.fillRect(rand() * 256, rand() * 256, 1.4, 2 + rand() * 4)
      }
    }, 5, 9),
  })
  const pavimento = (rx: number, rz: number) =>
    new THREE.MeshStandardMaterial({
      roughness: 0.95,
      transparent: true,
      map: textura(256, 256, (g) => {
        g.fillStyle = "#5e5a52"
        g.fillRect(0, 0, 256, 256)
        for (let l = 0; l < 8; l++)
          for (let c = -1; c < 4; c++) {
            const t = 134 + Math.floor(rand() * 34)
            g.fillStyle = `rgb(${t},${t - 4},${t - 12})`
            g.fillRect(c * 64 + (l % 2) * 32 + 2, l * 32 + 2, 60, 28)
          }
      }, rx, rz),
    })
  const madeira = (rx: number, rz: number) =>
    new THREE.MeshStandardMaterial({
      roughness: 0.7,
      transparent: true,
      map: textura(256, 256, (g) => {
        for (let i = 0; i < 8; i++) {
          g.fillStyle = ["#9c5a36", "#8d4f2e", "#a5633d", "#935432"][i % 4]
          g.fillRect(i * 32, 0, 30, 256)
          g.fillStyle = "#3c2114"
          g.fillRect(i * 32 + 30, 0, 2, 256)
        }
      }, rx, rz),
    })
  const chao = new THREE.Group()
  const piso = (x0: number, z0: number, x1: number, z1: number, y: number, m: THREE.Material) => {
    const o = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y, z1 - z0), m)
    o.position.set(X((x0 + x1) / 2), y / 2, Z((z0 + z1) / 2))
    o.receiveShadow = true
    chao.add(o)
  }
  piso(0, 0, 9.9, 18, 0.02, mGrama)
  piso(0, 0, 7.9, 4.3, 0.05, pavimento(5, 3))
  piso(2.29, 13.71, 4.44, 18, 0.05, pavimento(1.4, 3))
  piso(4.86, 4.3, 7.9, 6.31, 0.1, madeira(1.4, 1))
  piso(2, 11.72, 4.74, 13.71, 0.1, madeira(1.3, 1))
  piso(2, 4.3, 4.86, 11.72, 0.09, new THREE.MeshStandardMaterial({ color: 0x8d8b88, roughness: 0.6, transparent: true }))
  piso(4.74, 6.31, 7.9, 13.71, 0.09, new THREE.MeshStandardMaterial({ color: 0x8d8b88, roughness: 0.6, transparent: true }))
  cena.add(chao)

  /* ---------- Paredes, vidros e esquadrias ---------- */
  const obra = new THREE.Group()
  const mParede = new THREE.MeshStandardMaterial({ color: 0x3f5a72, roughness: 0.92, transparent: true })
  const mDentro = new THREE.MeshStandardMaterial({ color: 0xb9b1a4, roughness: 0.95, transparent: true })
  const mPreto = new THREE.MeshStandardMaterial({ color: 0x17181a, roughness: 0.5, transparent: true })
  const mVidro = new THREE.MeshStandardMaterial({ color: 0xbfd3df, roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.16, depthWrite: false })
  const contorno: number[] = []
  const bloco = (p: Parede, a: number, b: number, y0: number, y1: number, m: THREE.Material, esp = PAREDE) => {
    if (b - a < 0.005 || y1 - y0 < 0.005) return
    const o = new THREE.Mesh(p.eixo === "x" ? new THREE.BoxGeometry(b - a, y1 - y0, esp) : new THREE.BoxGeometry(esp, y1 - y0, b - a), m)
    const c = (a + b) / 2
    o.position.set(X(p.eixo === "x" ? c : p.fixo), (y0 + y1) / 2, Z(p.eixo === "x" ? p.fixo : c))
    o.castShadow = m !== mVidro
    o.receiveShadow = true
    obra.add(o)
  }
  const aresta = (p: Parede, a: number, b: number, y0: number, y1: number) => {
    const pt = (v: number, y: number) => (p.eixo === "x" ? [X(v), y, Z(p.fixo)] : [X(p.fixo), y, Z(v)])
    const c = [pt(a, y0), pt(b, y0), pt(b, y1), pt(a, y1)]
    for (let i = 0; i < 4; i++) contorno.push(...c[i], ...c[(i + 1) % 4])
  }
  for (const p of paredes) {
    const m = p.dentro ? mDentro : mParede
    let v0 = p.a
    for (const v of p.vaos ?? []) {
      bloco(p, v0, v.a, 0, p.h, m)
      bloco(p, v.a, v.b, 0, v.de, m)
      bloco(p, v.a, v.b, v.ate, p.h, m)
      bloco(p, v.a, v.b, v.de, v.ate, mVidro, 0.02)
      const e = 0.055
      for (const [a, b, y0, y1] of [
        [v.a, v.a + e, v.de, v.ate],
        [v.b - e, v.b, v.de, v.ate],
        [v.a, v.b, v.ate - e, v.ate],
        [v.a, v.b, v.de, v.de + e],
        ...(v.meio ? [[(v.a + v.b) / 2 - e / 2, (v.a + v.b) / 2 + e / 2, v.de, v.ate]] : []),
      ])
        bloco(p, a, b, y0, y1, mPreto, PAREDE + 0.05)
      aresta(p, v.a, v.b, v.de, v.ate)
      v0 = v.b
    }
    bloco(p, v0, p.b, 0, p.h, m)
    aresta(p, p.a, p.b, 0, p.h)
  }
  // faixa de parede entre um telhado e o outro
  bloco({ eixo: "z", fixo: 4.8, a: 0, b: 0, h: 0 }, 6.31, 11.72, BAIXO, ALTO, mParede)
  const gContorno = new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute(contorno, 3))
  const mContorno = new THREE.LineBasicMaterial({ color: cobre, transparent: true })
  obra.add(new THREE.LineSegments(gContorno, mContorno))
  cena.add(obra)

  /* ---------- Letreiro e arandelas ---------- */
  const placa = textura(1024, 160, (g) => {
    g.clearRect(0, 0, 1024, 160)
    g.fillStyle = "#07090b"
    g.font = "500 118px 'Space Grotesk', 'Century Gothic', sans-serif"
    g.textBaseline = "middle"
    g.fillText("Coworking Unesc", 20, 84)
  })
  const mPlaca = new THREE.MeshBasicMaterial({ map: placa, transparent: true })
  const letreiro = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 0.36), mPlaca)
  letreiro.position.set(X(3.42), 2.43, Z(11.66) + 0.07)
  obra.add(letreiro)
  const mLampada = new THREE.MeshStandardMaterial({ color: 0xffe2b0, emissive: 0xffb45e, emissiveIntensity: 0, transparent: true })
  const luzes: { luz: THREE.PointLight; forca: number }[] = []
  const lampada = (x: number, y: number, z: number, forca: number, alcance: number, visivel = true) => {
    if (visivel) {
      const o = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.2, 0.1), mLampada)
      o.position.set(X(x), y, Z(z))
      const t = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.09, 4), mPreto)
      t.position.set(X(x), y + 0.15, Z(z))
      t.rotation.y = Math.PI / 4
      obra.add(o, t)
    }
    const luz = new THREE.PointLight(0xffb066, 0, alcance, 1.7)
    luz.position.set(X(x), y, Z(z) + (visivel ? 0.16 : 0))
    obra.add(luz)
    luzes.push({ luz, forca })
  }
  lampada(5.05, 1.95, 13.82, 2.6, 5)
  lampada(7.58, 1.95, 13.82, 2.6, 5)
  lampada(3.3, 2.35, 12.9, 3.4, 4, false) // lava a parede do letreiro
  lampada(3.6, 2.3, 8.9, 20, 8, false)
  lampada(6.6, 2.3, 9, 9, 6, false)
  lampada(6.4, 2.3, 12.7, 9, 6, false)

  /* ---------- Móveis ---------- */
  const moveis = new THREE.Group()
  const mTabua = new THREE.MeshStandardMaterial({ color: 0x8a5735, roughness: 0.6 })
  const mClaro = new THREE.MeshStandardMaterial({ color: 0xe7e2d9, roughness: 0.9 })
  const mAzul = new THREE.MeshStandardMaterial({ color: 0x2f4a68, roughness: 0.85 })
  const mEscuro = new THREE.MeshStandardMaterial({ color: 0x1b1c1f, roughness: 0.6 })
  const cubo = (x: number, y: number, z: number, l: number, a: number, f: number, m: THREE.Material) => {
    const o = new THREE.Mesh(new THREE.BoxGeometry(l, a, f), m)
    o.position.set(X(x), y + a / 2, Z(z))
    o.castShadow = o.receiveShadow = true
    moveis.add(o)
  }
  const disco = (x: number, y: number, z: number, r: number, a: number, m: THREE.Material, r2 = r) => {
    const o = new THREE.Mesh(new THREE.CylinderGeometry(r, r2, a, 24), m)
    o.position.set(X(x), y + a / 2, Z(z))
    o.castShadow = o.receiveShadow = true
    moveis.add(o)
  }
  for (const [x, z] of [[4.75, 8.06], [4.24, 10.28]]) {
    disco(x, 0.78, z, 0.5, 0.05, mTabua)
    disco(x, 0.1, z, 0.1, 0.68, mTabua, 0.22)
    for (let i = 0; i < 4; i++) {
      const a = Math.PI / 4 + (i * Math.PI) / 2
      disco(x + Math.cos(a) * 0.68, 0.1, z + Math.sin(a) * 0.68, 0.19, 0.42, mClaro)
      cubo(x + Math.cos(a) * 0.84, 0.5, z + Math.sin(a) * 0.84, 0.28, 0.38, 0.28, mClaro)
    }
  }
  cubo(2.5, 0.1, 9.5, 0.75, 0.4, 1.75, mClaro)
  cubo(2.22, 0.5, 9.5, 0.2, 0.4, 1.75, mClaro)
  cubo(3.4, 0.1, 4.75, 2.6, 0.85, 0.62, mAzul)
  cubo(3.4, 1.55, 4.6, 2.6, 0.7, 0.35, mAzul)
  cubo(2.96, 0.1, 6.58, 1.7, 0.95, 0.35, mAzul)
  cubo(2.96, 1.05, 6.58, 1.8, 0.06, 0.5, mClaro)
  cubo(7.52, 0.78, 9, 0.5, 0.05, 5.1, mTabua)
  for (const z of [6.95, 8.35, 9.75, 11.1]) {
    cubo(6.95, 0.45, z, 0.42, 0.08, 0.42, mEscuro)
    cubo(6.75, 0.53, z, 0.07, 0.5, 0.4, mEscuro)
    disco(6.95, 0.1, z, 0.05, 0.35, mEscuro)
    cubo(7.6, 0.83, z, 0.04, 0.3, 0.45, mEscuro)
  }
  cubo(6.62, 0.8, 12.7, 1.85, 0.06, 0.68, mTabua)
  cubo(6.62, 0.1, 12.7, 1.5, 0.7, 0.08, mEscuro)
  for (const x of [6, 6.62, 7.24]) for (const z of [12.15, 13.25]) disco(x, 0.1, z, 0.2, 0.42, mAzul)
  // área de lazer nos fundos
  cubo(3.45, 0.05, 3.75, 1.7, 0.3, 0.75, mTabua)
  cubo(3.45, 0.35, 3.75, 1.5, 0.2, 0.65, mClaro)
  for (const x of [2.05, 5.3]) {
    cubo(x, 0.05, 2.1, 0.85, 0.3, 0.85, mTabua)
    cubo(x, 0.35, 2.1, 0.7, 0.2, 0.7, mClaro)
  }
  disco(3.45, 0.05, 2.1, 0.4, 0.4, mTabua)
  cena.add(moveis)

  /* ---------- Jardim ---------- */
  const jardim = new THREE.Group()
  const folhas: [number, number, number][] = []
  const fileira = (x0: number, z0: number, x1: number, z1: number, n: number) => {
    for (let i = 0; i < n; i++) folhas.push([x0 + ((x1 - x0) * i) / n + (rand() - 0.5) * 0.24, z0 + ((z1 - z0) * i) / n + (rand() - 0.5) * 0.24, 0.35 + rand() * 0.3])
  }
  const d = leve ? 0.55 : 1
  fileira(1.7, 4.4, 1.7, 11.6, 260 * d)
  fileira(8.15, 0.2, 8.15, 13.7, 460 * d)
  fileira(2.1, 13.9, 2.1, 18, 200 * d)
  fileira(4.66, 14.4, 4.66, 18, 180 * d)
  fileira(5, 14.05, 7.8, 14.05, 190 * d)
  fileira(5, 14.3, 7.8, 14.3, 170 * d)
  const mFolha = new THREE.MeshStandardMaterial({ color: 0x5c7d35, roughness: 1, side: THREE.DoubleSide })
  const gFolha = new THREE.ConeGeometry(0.028, 1, 3)
  gFolha.translate(0, 0.5, 0)
  const capim = new THREE.InstancedMesh(gFolha, mFolha, folhas.length)
  const aux = new THREE.Object3D()
  const tom = new THREE.Color()
  folhas.forEach(([x, z, a], i) => {
    aux.position.set(X(x), 0, Z(z))
    aux.rotation.set((rand() - 0.5) * 0.9, rand() * 6.3, (rand() - 0.5) * 0.9)
    aux.scale.set(1, a, 1)
    aux.updateMatrix()
    capim.setMatrixAt(i, aux.matrix)
    capim.setColorAt(i, tom.setHSL(0.24 + rand() * 0.05, 0.4 + rand() * 0.15, 0.4 + rand() * 0.25))
  })
  capim.castShadow = true
  jardim.add(capim)
  const mFlor = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x998877, emissiveIntensity: 0.3 })
  for (let i = 0; i < 16; i++) {
    const f = new THREE.Mesh(new THREE.IcosahedronGeometry(0.055, 0), mFlor)
    f.position.set(X(5.05 + rand() * 2.7), 0.55 + rand() * 0.25, Z(13.95 + rand() * 0.45))
    jardim.add(f)
  }
  cena.add(jardim)

  /* ---------- Cobertura ---------- */
  const mTelhado = new THREE.MeshStandardMaterial({ color: 0x34343a, roughness: 0.8, transparent: true })
  const cobertura = telhados.map((t) => {
    const g = new THREE.Group()
    const geo = new THREE.BoxGeometry(t.x1 - t.x0, t.y1 - t.y0, t.z1 - t.z0)
    const o = new THREE.Mesh(geo, mTelhado)
    o.castShadow = o.receiveShadow = true
    g.add(o, new THREE.LineSegments(new THREE.EdgesGeometry(geo), mContorno))
    g.position.set(X((t.x0 + t.x1) / 2), 0, Z((t.z0 + t.z1) / 2))
    g.userData.y = (t.y0 + t.y1) / 2
    cena.add(g)
    return g
  })

  /* ---------- Luz do céu ---------- */
  const ceu = new THREE.HemisphereLight(0x9fb8d8, 0x3a2d20, 1)
  const sol = new THREE.DirectionalLight(0xffd9b0, 2)
  sol.position.set(-9, 11, 13)
  sol.castShadow = true
  sol.shadow.mapSize.set(2048, 2048)
  Object.assign(sol.shadow.camera, { left: -13, right: 13, top: 13, bottom: -13, near: 1, far: 45 })
  sol.shadow.bias = -0.0006
  sol.shadow.normalBias = 0.03
  const fundos = new THREE.DirectionalLight(0x8fb0d8, 0)
  fundos.position.set(6, 7, -14)
  cena.add(ceu, sol, fundos)

  /* ---------- Estado e quadro a quadro ---------- */
  const alvo = { p: 0, giro: 0, telhado: 1, luz: 1 }
  const agora = { p: 0, giro: 0, telhado: 1, luz: 1, risco: 0 }
  let vivo = false
  let quadro = 0
  let antes = 0
  let largura = 1
  let altura = 1
  // posição da câmera em volta do projeto: ângulo, altura, distância e para onde olha
  const rota = [
    { p: 0, ang: 0.32, alt: 1.12, dist: 33, y: 0, z: 0 },
    { p: 0.3, ang: 0.75, alt: 0.62, dist: 28, y: 0.6, z: 0.5 },
    { p: 0.55, ang: -0.55, alt: 0.44, dist: 27, y: 1, z: 1 },
    { p: 0.78, ang: -0.32, alt: 0.24, dist: 22, y: 1.2, z: 1.8 },
    { p: 1, ang: -0.2, alt: 0.11, dist: 15.5, y: 1.35, z: 2.4 },
  ]

  function posicionar(tempo: number) {
    const p = agora.p
    let i = 0
    while (i < rota.length - 2 && p > rota[i + 1].p) i++
    const a = rota[i]
    const b = rota[i + 1]
    const t = faixa(p, a.p, b.p)
    const m = (k: "ang" | "alt" | "dist" | "y" | "z") => a[k] + (b[k] - a[k]) * t
    const pe = largura < altura
    const ang = m("ang") + agora.giro + Math.sin(tempo * 0.00025) * 0.05 * (1 - p * 0.6)
    // sem telhado, a câmera sobe para mostrar por dentro
    const aberto = (1 - agora.telhado) * faixa(p, 0.8, 1)
    const dist = (m("dist") + aberto * 7) * (pe ? 1.38 + 0.3 * faixa(p, 0.8, 1) : 1)
    const alt = m("alt") + aberto * 0.62
    camera.position.set(Math.sin(ang) * Math.cos(alt) * dist, m("y") + Math.sin(alt) * dist, m("z") + Math.cos(ang) * Math.cos(alt) * dist)
    camera.lookAt(0, m("y"), m("z"))
    // no computador o projeto começa à direita do nome e vai para o centro
    const lado = parado ? 1 : 1 - faixa(p, 0.02, 0.3)
    camera.setViewOffset(largura, altura, pe ? 0 : -largura * 0.2 * lado, pe ? -altura * 0.2 * lado : 0, largura, altura)
  }

  function montar() {
    const p = agora.p
    const sobe = faixa(p, 0.14, 0.42)
    const fecha = faixa(p, 0.3, 0.5)
    const noite = faixa(p, 0.72, 0.95)
    gPlanta.setDrawRange(0, Math.floor((totalLinhas * agora.risco) / 2) * 2)
    mPlanta.opacity = 1 - fecha * 0.85
    obra.visible = sobe > 0.001
    obra.scale.y = Math.max(sobe, 0.001)
    for (const m of [mParede, mDentro, mPreto, mLampada, mPlaca]) {
      m.opacity = fecha
      m.visible = fecha > 0.01
      m.depthWrite = fecha > 0.6
    }
    mVidro.opacity = 0.16 * fecha
    mContorno.opacity = 1 - fecha
    mContorno.visible = fecha < 0.99
    const terreno = faixa(p, 0.26, 0.48)
    chao.visible = terreno > 0.001
    chao.children.forEach((c) => ((c as THREE.Mesh).material as THREE.Material).opacity = terreno)
    const cresce = faixa(p, 0.36, 0.56)
    jardim.visible = cresce > 0.001
    jardim.scale.y = Math.max(cresce, 0.001)
    moveis.visible = cresce > 0.001
    moveis.scale.y = Math.max(cresce, 0.001)
    cobertura.forEach((g, i) => {
      const desce = faixa(p, 0.5 + i * 0.07, 0.68 + i * 0.07) * agora.telhado
      g.visible = desce > 0.01
      g.position.y = g.userData.y + (1 - desce) * 7
      g.rotation.y = (1 - desce) * (i ? -0.12 : 0.12)
    })
    mTelhado.opacity = Math.min(1, faixa(p, 0.5, 0.62) * agora.telhado * 1.6)
    const acesa = noite * agora.luz
    sol.intensity = 2.6 - 0.9 * noite
    sol.color.set(0xffe3c2).lerp(tom.set(0xa8bedb), noite)
    ceu.intensity = 1.5 + 0.1 * noite
    ;(malha.material as THREE.Material).opacity = 0.55 * (1 - noite * 0.85)
    fundos.intensity = 1.3 * noite
    luzes.forEach(({ luz, forca }) => (luz.intensity = forca * acesa))
    mLampada.emissiveIntensity = acesa * 5
  }

  function passo(t: number) {
    if (!vivo) return
    quadro = requestAnimationFrame(passo)
    const dt = Math.min(0.05, (t - antes) / 1000 || 0.016)
    antes = t
    const k = 1 - Math.exp(-dt * 6)
    agora.p += (alvo.p - agora.p) * k
    agora.giro += (alvo.giro - agora.giro) * k
    agora.telhado += (alvo.telhado - agora.telhado) * k * 0.7
    agora.luz += (alvo.luz - agora.luz) * k
    agora.risco = Math.min(1, agora.risco + dt / 2.6)
    montar()
    posicionar(t)
    renderer.render(cena, camera)
  }

  const raio = new THREE.Raycaster()
  const solo = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0)
  const bate = new THREE.Vector3()

  return {
    tamanho(l: number, a: number) {
      largura = l
      altura = a
      renderer.setSize(l, a, false)
      camera.aspect = l / a
      camera.updateProjectionMatrix()
    },
    progresso(p: number, direto = false) {
      alvo.p = p
      if (direto) Object.assign(agora, { p, risco: 1 })
    },
    girar(v: number) {
      alvo.giro = v
    },
    telhado(sim: boolean) {
      alvo.telhado = sim ? 1 : 0
    },
    luz(sim: boolean) {
      alvo.luz = sim ? 1 : 0
    },
    /** Posição do ponteiro no terreno, em metros. */
    medir(x: number, y: number) {
      raio.setFromCamera(new THREE.Vector2((x / largura) * 2 - 1, 1 - (y / altura) * 2), camera)
      return raio.ray.intersectPlane(solo, bate) ? { x: bate.x + LOTE.x / 2, z: bate.z + LOTE.z / 2 } : null
    },
    ligar(sim: boolean) {
      if (sim === vivo) return
      vivo = sim
      cancelAnimationFrame(quadro)
      if (sim) {
        antes = performance.now()
        quadro = requestAnimationFrame(passo)
      }
    },
    destruir() {
      vivo = false
      cancelAnimationFrame(quadro)
      cena.traverse((o) => {
        const m = o as THREE.Mesh
        m.geometry?.dispose()
        for (const x of [m.material].flat()) {
          ;(x as THREE.MeshStandardMaterial | undefined)?.map?.dispose()
          x?.dispose()
        }
      })
      renderer.dispose()
    },
  }
}
