import Markdown from "../Markdown";
import { bgClass } from "./common";

export default function RichText({ d }: { d: Record<string, any> }) {
  const center = d.align === "center";
  return (
    <section className={`section ${bgClass(d.background)}`}>
      <div className="container" style={{ maxWidth: 860 }}>
        <div className={center ? "center" : ""}>
          {d.eyebrow ? <div className="eyebrow">{d.eyebrow}</div> : null}
          {d.title ? <h2 className="h-lg" style={{ color: "var(--green)", marginBottom: 24 }}>{d.title}</h2> : null}
          <Markdown>{d.body}</Markdown>
        </div>
      </div>
    </section>
  );
}
