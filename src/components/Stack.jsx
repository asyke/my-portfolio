import { site } from "../content/site";
import "./Stack.scss";

function Stack() {
  return (
    <section id="stack" className="stack" aria-labelledby="stack-heading">
      <h2 id="stack-heading" className="stack__heading">
        Stack
      </h2>
      <p className="stack__intro">
        Tools from featured products and from professional systems work. Notes
        under each group keep that distinction honest.
      </p>
      <dl className="stack__groups">
        {site.stack.map((group) => (
          <div key={group.label} className="stack__group">
            <dt>{group.label}</dt>
            <dd>
              <span className="stack__items">{group.items.join(", ")}</span>
              {group.note ? <span className="stack__note">{group.note}</span> : null}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default Stack;
