import { site } from "../content/site";
import "./Hero.scss";

function Hero() {
  return (
    <section className="hero" aria-labelledby="site-name">
      <div>
        <p className="eyebrow hero__location">{site.location}</p>
        <h1 id="site-name" className="hero__name">{site.name}</h1>
        <p className="hero__line">{site.line}</p>
        <div className="hero__links">
          <a className="action action--primary" href="#pdflines">
            PDFLines case study <span aria-hidden="true">↓</span>
          </a>
          <a className="action" href="#experience">Experience</a>
        </div>
      </div>
      <aside className="hero__aside" aria-label="Engineering highlight">
        <p className="eyebrow">Inside PDFLines</p>
        <p className="hero__path">Next.js 16 → Express → Redis</p>
        <p>Server-sent events stream job progress back to the browser.</p>
      </aside>
    </section>
  );
}

export default Hero;
