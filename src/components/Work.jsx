import { site } from "../content/site";
import ArchitectureDiagram from "./ArchitectureDiagram";
import ExternalLink from "./ExternalLink";
import "./Work.scss";

function ProductImage({ product }) {
  return (
    <figure className="product__figure">
      <img
        src={product.image}
        alt={product.imageAlt}
        width={1280}
        height={800}
        loading="lazy"
        decoding="async"
      />
    </figure>
  );
}

function ProductLinks({ product }) {
  return (
    <div className="product__links">
      <ExternalLink
        className={product.flagship ? "action action--primary" : "action"}
        href={product.href}
      >
        Visit {product.name} <span aria-hidden="true">↗</span>
      </ExternalLink>
      {product.repo && (
        <ExternalLink className="action" href={product.repo.href}>
          {product.repo.label} <span aria-hidden="true">↗</span>
        </ExternalLink>
      )}
    </div>
  );
}

function EngineeringNotes({ product }) {
  return (
    <details className="product__details">
      <summary>
        Engineering notes<span className="visually-hidden"> for {product.name}</span>
      </summary>
      <div className="product__notes">
        <p>{product.owned}</p>
        <p>{product.story}</p>
        {product.curl && (
          <pre className="product__curl"><code>{product.curl}</code></pre>
        )}
        <ul>
          {product.architecture.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </div>
    </details>
  );
}

function Work() {
  const [flagship, ...products] = site.products;

  return (
    <section id="work" className="site-section work" tabIndex={-1} aria-labelledby="work-heading">
      <h2 id="work-heading" className="section-heading">Selected Work</h2>

      <article id={flagship.id} className="product product--flagship" aria-labelledby="pdflines-title">
        <div className="product__feature">
          <div className="product__copy">
            <p className="eyebrow">Flagship case study</p>
            <h3 className="product__name" id="pdflines-title">{flagship.name}</h3>
            <p className="product__lead">{flagship.lead}</p>
            <ProductLinks product={flagship} />
          </div>
          <ProductImage product={flagship} />
        </div>
        <ArchitectureDiagram />
        <EngineeringNotes product={flagship} />
      </article>

      <div className="work__pair">
        {products.map((product) => (
          <article key={product.id} id={product.id} className="product" aria-labelledby={`${product.id}-title`}>
            <ProductImage product={product} />
            <h3 className="product__name" id={`${product.id}-title`}>{product.name}</h3>
            <p className="product__lead">{product.lead}</p>
            <ProductLinks product={product} />
            <EngineeringNotes product={product} />
          </article>
        ))}
      </div>
    </section>
  );
}

export default Work;
