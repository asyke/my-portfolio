import { site } from "../content/site";
import "./Hero.scss";

function Hero() {
  return (
    <section className="hero" aria-labelledby="site-name">
      <h1 id="site-name" className="hero__name">
        {site.name}
      </h1>
      <p className="hero__role">{site.role}</p>
      <p className="hero__line">{site.line}</p>
    </section>
  );
}

export default Hero;
