import { site } from "../content/site";
import ExternalLink from "./ExternalLink";
import "./Hero.scss";

function Hero() {
  return (
    <section className="hero" aria-labelledby="site-name">
      <h1 id="site-name" className="hero__name">
        {site.name}
      </h1>
      <p className="hero__role">
        <span className="hero__role-bar" aria-hidden="true" />
        {site.role}
      </p>
      <p className="hero__line">{site.line}</p>
      <p className="hero__links">
        <a href="#work">Selected work</a>
        {" · "}
        <ExternalLink href={site.github.href}>{site.github.label}</ExternalLink>
        {" · "}
        <a href="#contact">Contact</a>
      </p>
    </section>
  );
}

export default Hero;
