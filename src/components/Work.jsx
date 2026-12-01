import { site } from "../content/site";
import ArchitectureDiagram from "./ArchitectureDiagram";
import ExternalLink from "./ExternalLink";
import "./Work.scss";

function Work() {
  return (
    <section
      id="work"
      className="work"
      tabIndex={-1}
      aria-labelledby="work-heading"
    >
      <h2 id="work-heading" className="work__heading">
        Selected work
      </h2>
      <p className="work__intro">
        Three public products I designed and shipped. Each one is live, not a
        tutorial demo.
      </p>

      <div className="work__list">
        {site.products.map((product, index) => (
          <article
            key={product.id}
            id={product.id}
            className={`product ${index % 2 === 1 ? "product--reverse" : ""}`}
          >
            <div className="product__copy">
              <h3 className="product__name">
                {product.name}
                {product.flagship ? (
                  <span className="product__flag">Flagship</span>
                ) : null}
              </h3>
              <p className="product__problem">{product.problem}</p>
              <p className="product__audience">{product.audience}</p>
              <p className="product__owned">{product.owned}</p>
              <p className="product__story">{product.story}</p>
              {product.curl ? (
                <pre className="product__curl">
                  <code>{product.curl}</code>
                </pre>
              ) : null}
              {product.diagram ? <ArchitectureDiagram /> : null}
              {product.architecture?.length ? (
                <details className="product__details">
                  <summary>Engineering notes</summary>
                  <ul>
                    {product.architecture.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </details>
              ) : null}
              {product.tradeoffs?.length ? (
                <details className="product__details">
                  <summary>Tradeoffs</summary>
                  <ul>
                    {product.tradeoffs.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </details>
              ) : null}
              <ul className="product__facts">
                {product.facts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
              <p className="product__links">
                <ExternalLink className="product__cta" href={product.href}>
                  Visit {product.name} <span aria-hidden="true">→</span>
                </ExternalLink>
                {product.repo ? (
                  <ExternalLink
                    className="product__repo-link"
                    href={product.repo.href}
                  >
                    {product.repo.label}
                  </ExternalLink>
                ) : null}
              </p>
            </div>
            <figure className="product__figure">
              <img
                src={product.image}
                alt={product.imageAlt}
                width={1200}
                height={750}
                loading={index === 0 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : "auto"}
                decoding="async"
              />
            </figure>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Work;
