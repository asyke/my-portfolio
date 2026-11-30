import { site } from "../content/site";
import "./Experience.scss";

function Experience() {
  const { experience } = site;

  return (
    <section id="experience" className="site-section experience" aria-labelledby="experience-heading">
      <h2 id="experience-heading" className="section-heading">{experience.heading}</h2>
      <div className="experience__intro">
        <p className="experience__tenure">{experience.tenure}</p>
        <p>{experience.description}</p>
      </div>
      <h3 className="eyebrow experience__label">{experience.selectedHeading}</h3>
      <ol className="experience__list" role="list">
        {experience.roles.map((role) => (
          <li key={role.company} className="experience__role">
            <p className="experience__dates">{role.dates}</p>
            <div>
              <h4 className="experience__company">{role.company}</h4>
              <p className="experience__title">{role.title}</p>
              <p className="experience__summary">{role.summary}</p>
              <ul className="experience__tech" role="list" aria-label={`${role.company} technologies`}>
                {role.tech.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </li>
        ))}
      </ol>
      <p className="experience__earlier">{experience.earlier}</p>
    </section>
  );
}

export default Experience;
