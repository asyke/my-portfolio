import { site } from "../content/site";
import "./Close.scss";

function ExternalLink({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
      <span className="visually-hidden"> opens in a new tab</span>
    </a>
  );
}

function Close() {
  const year = new Date().getFullYear();

  return (
    <section id="contact" className="close" aria-labelledby="contact-heading">
      <h2 id="contact-heading" className="close__heading">
        Contact
      </h2>
      <p className="close__line">
        Write to{" "}
        <a href={site.emailHref}>{site.email}</a>
        {" · "}
        <ExternalLink href={site.linkedin.href}>{site.linkedin.label}</ExternalLink>
        {" · "}
        <ExternalLink href={site.github.href}>{site.github.label}</ExternalLink>
        {" · "}
        <ExternalLink href={site.gitlab.href}>{site.gitlab.label}</ExternalLink>
      </p>
      <p className="close__copy">
        &copy; {year} {site.name}
      </p>
    </section>
  );
}

export default Close;
