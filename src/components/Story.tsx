import {
  about,
  brand,
  facts,
  IG,
  MAPS,
  OSM,
  products,
  steps,
  values,
  WA,
} from "../data/content"
import { ContactForm } from "./ContactForm"

export function Story() {
  return (
    <>
      <section className="chapter chapter--hero" id="topo">
        <div className="chapter__inner">
          <p className="eyebrow">{brand.meta}</p>
          <p className="brand-mark">Costa Dourada</p>
          <h1>{brand.headline}</h1>
          <p className="lede">{brand.sub}</p>
          <div className="actions">
            <a className="btn btn-primary" href={WA} data-wa="hero">
              Pedir pelo WhatsApp
            </a>
            <a className="link" href="#fonte">
              Conheça a fonte
            </a>
          </div>
        </div>
      </section>

      <section className="chapter" id="fonte">
        <div className="chapter__inner chapter__inner--panel">
          <p className="eyebrow">A fonte</p>
          <h2>A água vem da nossa fonte em Maragogi</h2>
          <p className="lede">
            Não compramos de fora. A Costa Dourada engarrafa a água da fonte própria e entrega na
            região.
          </p>
          <figure className="media-card">
            <picture>
              <source
                type="image/webp"
                srcSet="/assets/hero-fonte-800.webp 800w, /assets/hero-fonte-1280.webp 1280w"
                sizes="(min-width: 900px) 560px, 92vw"
              />
              <img
                src="/assets/hero-fonte.jpg"
                width={1280}
                height={720}
                alt="Garrafão de água mineral Costa Dourada sobre uma bancada, com o mar ao fundo"
                loading="lazy"
              />
            </picture>
          </figure>
        </div>
      </section>

      <section className="chapter" id="historia">
        <div className="chapter__inner chapter__inner--panel">
          <p className="eyebrow">Desde 1995</p>
          <h2>{about.title}</h2>
          <p className="lede">{about.lead}</p>
          <p>{about.body}</p>
          <p className="tagline">{about.tagline}</p>
          <ul className="facts">
            {facts.map((fact) => (
              <li key={fact.figure}>
                <strong>{fact.figure}</strong>
                <span>{fact.label}</span>
              </li>
            ))}
          </ul>
          <ul className="values" aria-label="O que importa no dia a dia">
            {values.map((value) => (
              <li key={value.title}>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="chapter" id="jornada">
        <div className="chapter__inner chapter__inner--panel">
          <p className="eyebrow">Da fonte à sua casa</p>
          <h2>Como a água chega</h2>
          <ol className="steps">
            {steps.map((step) => (
              <li key={step.index}>
                <span>{step.index}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="chapter" id="produtos">
        <div className="chapter__inner chapter__inner--panel">
          <p className="eyebrow">Produtos</p>
          <h2>Três formatos para pedir</h2>
          <p className="lede">
            Garrafão para o dia a dia, garrafa grande para a geladeira, pequena para levar.
          </p>
          <div className="product-list">
            {products.map((product) => (
              <div className="product-row" key={product.size}>
                <div>
                  <p className="product-name">
                    {product.name} <span>{product.size}</span>
                  </p>
                  <p className="product-desc">{product.desc}</p>
                </div>
                <a
                  className="btn btn-secondary btn-sm"
                  href={WA}
                  data-wa={product.track}
                  aria-label={`Pedir ${product.name} de ${product.size} pelo WhatsApp`}
                >
                  Pedir
                </a>
              </div>
            ))}
          </div>
          <figure className="media-card">
            <picture>
              <source
                type="image/webp"
                srcSet="/assets/linha-produtos-640.webp 640w, /assets/linha-produtos-1152.webp 1152w"
                sizes="(min-width: 900px) 560px, 92vw"
              />
              <img
                src="/assets/linha-produtos.jpg"
                width={1152}
                height={864}
                alt="Garrafão de 20 litros, garrafa de 1,5 litro e garrafa de 500 mililitros da Costa Dourada"
                loading="lazy"
              />
            </picture>
          </figure>
        </div>
      </section>

      <section className="chapter chapter--contact" id="contato">
        <div className="chapter__inner chapter__inner--panel">
          <p className="eyebrow">Contato</p>
          <h2>Peça no WhatsApp</h2>
          <p className="lede">Diga o produto e o bairro. Respondemos no horário comercial.</p>
          <div className="actions">
            <a className="btn btn-primary" href={WA} data-wa="final">
              Pedir pelo WhatsApp
            </a>
            <a className="link" href={IG} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
          </div>
          <dl className="details">
            <div>
              <dt>Endereço</dt>
              <dd>
                Rodovia AL-101 km 06, Ponta de Mangue
                <br />
                Maragogi (AL), CEP 57955-000
              </dd>
            </div>
            <div>
              <dt>Horário</dt>
              <dd>Segunda a sábado, 8h às 18h</dd>
            </div>
            <div>
              <dt>WhatsApp</dt>
              <dd>
                <a href={WA} data-wa="contato">
                  (82) 3296-9103
                </a>
              </dd>
            </div>
            <div>
              <dt>Instagram</dt>
              <dd>
                <a href={IG} target="_blank" rel="noopener noreferrer">
                  @agua.costadourada
                </a>
              </dd>
            </div>
          </dl>
          <div className="email-block">
            <h3>Ou mande um e-mail</h3>
            <p>Abrimos seu aplicativo de e-mail com a mensagem pronta.</p>
            <ContactForm />
          </div>
          <div className="map-wrap">
            <iframe
              title="Mapa com a localização da Costa Dourada em Maragogi, Alagoas"
              loading="lazy"
              referrerPolicy="no-referrer"
              src={OSM}
            />
            <a className="link" href={MAPS} target="_blank" rel="noopener noreferrer">
              Abrir no Google Maps
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
