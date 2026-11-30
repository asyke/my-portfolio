import { site } from "../content/site";
import "./Experience.scss";

function Experience() {
  return (
    <section
      id="experience"
      className="experience"
      aria-labelledby="experience-heading"
    >
      <h2 id="experience-heading" className="experience__heading">
        {site.experience.heading}
      </h2>
      <ol className="experience__list">
        {site.experience.roles.map((role) => (
          <li key={`${role.company}-${role.dates}`} className="experience__role">
            <div className="experience__meta">
              <h3 className="experience__company">{role.company}</h3>
              <p className="experience__title">
                <span>{role.title}</span>
                <span aria-hidden="true"> · </span>
                <span className="experience__dates">{role.dates}</span>
              </p>
            </div>
            <p className="experience__summary">{role.summary}</p>
            <ul className="experience__tech" aria-label={`${role.company} technologies`}>
              {role.tech.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default Experience;
