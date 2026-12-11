import { site } from "../content/site";
import ExternalLink from "./ExternalLink";
import "./Header.scss";

function Header() {
  return (
    <>
      <a className="skip-link" href="#work">
        Skip to work
      </a>
      <header className="site-header">
        <div className="site-header__inner">
          <a className="site-header__name" href="#top">
            {site.name}
          </a>
          <nav aria-label="Primary">
            <ul className="site-header__links">
              <li>
                <a href="#work">Work</a>
              </li>
              <li>
                <a href="#background">Background</a>
              </li>
              <li>
                <a href="#experience">Experience</a>
              </li>
              <li>
                <a href={site.emailHref}>Email</a>
              </li>
              <li>
                <ExternalLink href={site.linkedin.href}>
                  {site.linkedin.label}
                </ExternalLink>
              </li>
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
}

export default Header;
