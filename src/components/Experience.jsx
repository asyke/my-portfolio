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
          <li className="role" key={`${role.company}-${role.start}`}>
            <div className="role__header">
              <h3 className="role__title">
                {role.title} · {role.company}
                {role.contractFor ? (
                  <span className="role__contract">
                    {" "}
                    (contractor, {role.contractFor})
                  </span>
                ) : null}
              </h3>
              <p className="role__meta">
                {role.location} · {role.start}–{role.end}
                {role.end === "Present" ? (
                  <span className="role__current">Current</span>
                ) : null}
              </p>
            </div>
            <ul className="role__points">
              {role.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default Experience;
