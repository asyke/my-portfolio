import { site } from "../content/site";
import ExternalLink from "./ExternalLink";
import "./Close.scss";

function Close() {
  const year = new Date().getFullYear();

  return (
    <section id="contact" className="close" aria-labelledby="contact-heading">
      <h2 id="contact-heading" className="section-heading">Contact</h2>
      <a className="action close__email" href={site.emailHref}>{site.email}</a>
      <ul className="close__links" role="list">
        {[site.linkedin, site.github, site.gitlab].map(({ href, label }) => (
          <li key={href}>
            <ExternalLink className="action" href={href}>
              {label} <span aria-hidden="true">↗</span>
            </ExternalLink>
          </li>
        ))}
      </ul>
      <p className="close__copy">&copy; {year} {site.name}</p>
    </section>
  );
}

export default Close;
