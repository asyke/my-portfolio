import { site } from "../content/site";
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
                <a href={site.emailHref}>Email</a>
              </li>
              <li>
                <a
                  href={site.linkedin.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {site.linkedin.label}
                  <span className="visually-hidden"> opens in a new tab</span>
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
}

export default Header;
