import { site } from "../content/site";
import "./Header.scss";

function Header() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <header className="site-header">
        <div className="site-header__inner">
          <a className="site-header__name" href="#top">
            {site.name}
          </a>
          <nav aria-label="Primary">
            <ul className="site-header__links" role="list">
              <li><a href="#experience">Experience</a></li>
              <li><a href="#work">Work</a></li>
              <li><a href="#stack">Expertise</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
}

export default Header;
