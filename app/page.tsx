import { Abertura } from "@/components/abertura"
import { Ampliavel, BotaoAmpliar, JanelaDeImagem } from "@/components/ampliar"
import { Comparador } from "@/components/comparador"
import { Desenhos } from "@/components/desenhos"
import { Passeio } from "@/components/passeio"
import { PlantaCasa } from "@/components/planta-casa"
import { RevelaCasa } from "@/components/revela-casa"
import {
  comodosCasa,
  comodosChef,
  contato,
  desenhosCasa,
  desenhosChef,
  desenhosCoworking,
  etapas,
  faseAtual,
  paradasConjunto,
  paradasCoworking,
} from "@/lib/dados"

// A fase da faculdade muda com a data: refaz a página uma vez por dia.
export const revalidate = 86400

// Em ordem de data, do mais antigo para o mais novo.
const projetos = [
  { nome: "TCC Cedup", ano: "2024", href: "#casa" },
  { nome: "Coworking Unesc", ano: "2025", href: "#coworking" },
  { nome: "Casa do Chef", ano: "2026", href: "#chef" },
  { nome: "Conjunto residencial", ano: "2026", href: "#conjunto" },
]

const fora = { target: "_blank", rel: "noopener noreferrer" }

export default function Page() {
  const fase = faseAtual()
  return (
    <JanelaDeImagem>
      <a className="pular" href="#projetos">
        Ir para os projetos
      </a>
      <header className="topo">
        <a className="marca" href="#inicio" aria-label="Andriele Soares, início">
          AF
        </a>
        <nav aria-label="Principal">
          <a href="#projetos">Projetos</a>
          <a href="#trajetoria">Trajetória</a>
          <a href="#contato">Contato</a>
        </nav>
      </header>

      <Abertura />

      <main id="projetos">
        <nav className="faixa indice" aria-label="Projetos">
          <ul>
            {projetos.map((p) => (
              <li key={p.href}>
                <a href={p.href}>
                  <span>{p.nome}</span>
                  <span>{p.ano}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <section className="faixa casa-faixa" id="casa" aria-labelledby="t-casa">
          <h2 id="t-casa" className="surge">
            TCC Cedup
          </h2>
          <p className="chamada">
            No meu curso técnico em Edificações, a proposta era projetar uma casa de no máximo 100 m² com algum diferencial. O
            meu foi uma demi-suíte.
          </p>
          <p className="texto">
            Pensei numa família de quatro pessoas, com um quarto para cada filho. Escolhi a platibanda e, nos fundos, projetei uma
            área de lazer com piscina, deck e churrasqueira, para a família passar tempo junta e receber os amigos. É de 2024, e
            os desenhos foram feitos no AutoCAD.
          </p>
          <PlantaCasa nome="Planta da casa do TCC" arquivo="/projetos/casa/planta.webp" largura={1620} altura={1170} comodos={comodosCasa} />
          <Desenhos titulo="Fachadas e cortes do TCC" lista={desenhosCasa} />
          <a className="botao" href="/pdfs/tcc.pdf" {...fora}>
            Abrir as 8 pranchas (PDF, 1 MB)
          </a>
        </section>

        <Passeio
          nome="Passeio pelo coworking"
          paradas={paradasCoworking}
          planta={{ arquivo: "/projetos/coworking/planta-linha.webp", largura: 1110, altura: 2082 }}
          nota="Imagens ilustrativas. As medidas valem pela planta."
        />

        <section className="faixa" id="coworking" aria-labelledby="t-coworking">
          <div className="coworking">
            <div>
              <h2 id="t-coworking" className="surge">
                Coworking Unesc
              </h2>
              <p className="chamada">
                Uma pequena edificação de cerca de 45 m², num terreno dentro da própria Unesc, com sala de reunião, sala de
                convivência e copa.
              </p>
              <p>
                Desenvolvi esse projeto na 2ª fase, em dupla com a minha colega Vitória Comin. O sistema construtivo é o steel
                frame, que era o conteúdo que a gente estava trabalhando na disciplina naquele momento. Minha contribuição foi
                nos cortes e na maquete 3D.
              </p>
              <dl className="ficha">
                <div>
                  <dt>Projeto</dt>
                  <dd>Acadêmico, 2ª fase, em dupla</dd>
                </div>
                <div>
                  <dt>Entrega</dt>
                  <dd>Dezembro de 2025</dd>
                </div>
                <div>
                  <dt>Terreno</dt>
                  <dd>178,20 m²</dd>
                </div>
              </dl>
              <a className="botao" href="/pdfs/steel-frame.pdf" {...fora}>
                Abrir as 7 pranchas (PDF, 6 MB)
              </a>
            </div>
            <Comparador
              cor={{ arquivo: "/projetos/coworking/planta-cor.webp", alt: "Planta do coworking em cores, com móveis, deck e jardim" }}
              linha={{ arquivo: "/projetos/coworking/planta-linha.webp", alt: "Planta baixa do coworking em linhas, com medidas e nomes dos ambientes" }}
              largura={1110}
              altura={2082}
              texto="Arraste para ver a planta virar projeto"
            />
          </div>
        </section>

        <section className="faixa etapas-faixa" aria-labelledby="t-etapas">
          <h2 id="t-etapas" className="surge">
            Do lápis à luz
          </h2>
          <ol className="etapas">
            {etapas.map((e) => (
              <li key={e.arquivo}>
                <Ampliavel imagem={e} />
              </li>
            ))}
          </ol>
        </section>

        <section className="faixa prancheta">
          <Desenhos titulo="Fachadas e cortes" lista={desenhosCoworking} />
        </section>

        <RevelaCasa />

        <section className="faixa casa-faixa" aria-label="Sobre a Casa do Chef">
          <div className="duas">
            <div>
              <p className="chamada">
                Projetei para um chef de cozinha, uma fotógrafa e as filhas gêmeas de 8 anos. Uma família criativa, que gosta
                de receber amigos e valoriza os momentos juntos.
              </p>
              <p>
                A cozinha é o destaque, por ser o espaço de experimentação do chef. A ilha central integrada permite cozinhar e
                interagir com a família. O programa também inclui uma cozinha auxiliar para gravar vídeos, despensa, salas de
                estar e jantar integradas e uma área externa para refeições e encontros.
              </p>
            </div>
            <dl className="ficha">
              <div>
                <dt>Projeto</dt>
                <dd>Acadêmico, 3ª fase, 2026</dd>
              </div>
              <div>
                <dt>Terreno</dt>
                <dd>694,37 m²</dd>
              </div>
              <div>
                <dt>Sistema</dt>
                <dd>Alvenaria convencional, com telhado aparente</dd>
              </div>
            </dl>
          </div>
          <PlantaCasa nome="Planta da Casa do Chef" arquivo="/projetos/chef/planta.webp" largura={1640} altura={2240} comodos={comodosChef} />
          <Desenhos titulo="Fachadas e cortes da Casa do Chef" lista={desenhosChef} />
        </section>

        <section className="faixa prancheta" id="conjunto" aria-labelledby="t-conjunto">
          <div className="coworking">
            <div>
              <h2 id="t-conjunto" className="surge">
                Conjunto residencial
              </h2>
              <p className="chamada">Treze casas em três blocos, com áreas coletivas, horta comunitária e espaço pet.</p>
              <p>
                As casas dividem as ruas internas e os jardins, e cada uma tem a sua área privada nos fundos. As faixas de pedestre
                ligam um bloco ao outro a pé.
              </p>
              <dl className="ficha">
                <div>
                  <dt>Projeto</dt>
                  <dd>Acadêmico, 4ª fase, estudo preliminar</dd>
                </div>
                <div>
                  <dt>Ano</dt>
                  <dd>2026</dd>
                </div>
                <div>
                  <dt>Terreno</dt>
                  <dd>2.800 m²</dd>
                </div>
              </dl>
              <BotaoAmpliar imagem={{ nome: "Implantação e cobertura", arquivo: "/projetos/conjunto/planta.webp", largura: 1500, altura: 2617 }}>
                Ver a planta de cobertura
              </BotaoAmpliar>
            </div>
            <Comparador
              cor={{ arquivo: "/projetos/conjunto/cima.webp", alt: "Conjunto residencial em 3D, visto de cima" }}
              linha={{ arquivo: "/projetos/conjunto/planta.webp", alt: "Planta de implantação e cobertura do conjunto, com medidas" }}
              largura={1500}
              altura={2617}
              texto="Arraste para ver a planta virar 3D"
              colorida
            />
          </div>
        </section>

        <Passeio
          nome="Passeio pelo conjunto residencial"
          paradas={paradasConjunto}
          planta={{ arquivo: "/projetos/conjunto/planta.webp", largura: 1500, altura: 2617 }}
          nota="Imagens do modelo em 3D."
          colorida
        />
      </main>

      <section className="frase">
        <p>
          A arquitetura, para mim, é mais do que construir estruturas. É criar experiências, conectar pessoas e transformar
          ambientes.
        </p>
      </section>

      <section className="faixa trajetoria" id="trajetoria" aria-labelledby="t-trajetoria">
        <h2 id="t-trajetoria" className="surge">
          Trajetória
        </h2>
        <ul className="linha-tempo">
          <li>
            <p className="quando">2022 a 2024</p>
            <div>
              <h3>Técnico em Edificações</h3>
              <p>Cedup Abílio Paulo. Desenho técnico, instalações elétricas, projetos hidrossanitários e estabilidade.</p>
            </div>
          </li>
          <li>
            <p className="quando">Desde fev. 2025</p>
            <div>
              <h3>Arquitetura e Urbanismo</h3>
              <p>Unesc. Projeto arquitetônico, urbanismo, história, conforto ambiental, estruturas e representação gráfica.</p>
              <div className="fases" role="img" aria-label={`Fase ${fase} de 10`}>
                {Array.from({ length: 10 }, (_, i) => (
                  <i key={i} data-feita={i < fase || undefined} />
                ))}
                <span>{fase}ª fase de 10</span>
              </div>
            </div>
          </li>
          <li>
            <p className="quando">Fev. 2025 a ago. 2026</p>
            <div>
              <h3>Estágio na Construtora Nunes</h3>
              <p>
                Licitações no Volare, organização de projetos técnicos e documentos de engenharia, e desenvolvimento de
                projetos.
              </p>
            </div>
          </li>
          <li>
            <p className="quando">Desde ago. 2026</p>
            <div>
              <h3>Sumo Design</h3>
              <p>
                Produção de maquetes arquitetônicas por impressão 3D: modelagem digital dos projetos, preparação dos arquivos para
                impressão e trabalhos manuais de acabamento e montagem das peças.
              </p>
            </div>
          </li>
        </ul>
        <ul className="programas" aria-label="Programas que uso">
          {["AutoCAD", "SketchUp", "Revit", "Volare", "Excel", "Word", "PowerPoint"].map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </section>

      <footer className="contato" id="contato">
        <img src="/projetos/coworking/posterior.webp" alt="" loading="lazy" />
        <div className="contato-texto">
          <h2>
            Vamos construir <span>algo juntos?</span>
          </h2>
          <p>Estou aberta a novas oportunidades, colaborações e projetos.</p>
          <div className="contato-botoes">
            <a className="botao botao-cheio" href={contato.whatsapp} {...fora}>
              Chamar no WhatsApp
            </a>
            <a className="botao" href={contato.curriculo} {...fora}>
              Ver currículo
            </a>
          </div>
          <ul className="contato-lista">
            <li>
              <a href={`mailto:${contato.email}`}>{contato.email}</a>
            </li>
            <li>
              <a href={contato.linkedin} {...fora}>
                LinkedIn
              </a>
            </li>
            <li>
              <a href={contato.instagram} {...fora}>
                Instagram
              </a>
            </li>
          </ul>
          <p className="feito">
            Site feito pela{" "}
            <a href="https://velocoding.com.br" {...fora}>
              Velo Coding
            </a>
          </p>
        </div>
      </footer>
    </JanelaDeImagem>
  )
}
