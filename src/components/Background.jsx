import { site } from "../content/site";
import "./Background.scss";

function Background() {
  return (
    <section
      id="background"
      className="background"
      aria-labelledby="background-heading"
    >
      <h2 id="background-heading" className="background__heading">
        {site.background.heading}
      </h2>
      {site.background.paragraphs.map((paragraph) => (
        <p key={paragraph.slice(0, 32)} className="background__text">
          {paragraph}
        </p>
      ))}
    </section>
  );
}

export default Background;
