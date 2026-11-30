import { site } from "../content/site";
import "./Stack.scss";

function Stack() {
  return (
    <section className="stack" aria-labelledby="stack-heading">
      <h2 id="stack-heading" className="stack__heading">
        Stack
      </h2>
      <dl className="stack__groups">
        {site.stack.map((group) => (
          <div key={group.label} className="stack__group">
            <dt>{group.label}</dt>
            <dd>{group.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default Stack;
