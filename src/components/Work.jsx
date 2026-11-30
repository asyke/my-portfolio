import { site } from "../content/site";
import "./Work.scss";

function ExternalLink({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
      <span className="visually-hidden"> opens in a new tab</span>
    </a>
  );
}

function Work() {
  return (
    <section id="work" className="work" tabIndex={-1} aria-labelledby="work-heading">
      <h2 id="work-heading" className="work__heading">
        Selected work
      </h2>

      <div className="work__list">
        {site.products.map((product, index) => (
          <article
            key={product.id}
            id={product.id}
            className={`product ${index % 2 === 1 ? "product--reverse" : ""}`}
          >
            <div className="product__copy">
              <h3 className="product__name">{product.name}</h3>
              <p className="product__audience">{product.audience}</p>
              <p className="product__story">{product.story}</p>
              {product.curl ? (
                <pre className="product__curl">
                  <code>{product.curl}</code>
                </pre>
              ) : null}
              <ul className="product__facts">
                {product.facts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
              <p className="product__links">
                <ExternalLink href={product.href}>
                  Visit {product.name}
                </ExternalLink>
                {product.repo ? (
                  <>
                    {" · "}
                    <ExternalLink href={product.repo.href}>
                      {product.repo.label}
                    </ExternalLink>
                  </>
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
              />
            </figure>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Work;
