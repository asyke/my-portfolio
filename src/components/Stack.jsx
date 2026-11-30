import { site } from "../content/site";
import "./Stack.scss";

function Stack() {
  return (
    <section id="stack" className="site-section stack" aria-labelledby="stack-heading">
      <h2 id="stack-heading" className="section-heading">Technical Expertise</h2>
      <p id="background" className="stack__intro">{site.background}</p>
      <dl className="stack__groups">
        {site.stack.map((group) => (
          <div key={group.label} className="stack__group">
            <dt>{group.label}</dt>
            <dd>
              <span className="stack__items">{group.items.join(" · ")}</span>
              <span className="stack__note">{group.note}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default Stack;
