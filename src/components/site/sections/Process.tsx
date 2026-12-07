"use client";
import { useState } from "react";
import Icon from "@/components/Icon";
import { SectionHead } from "./common";

export default function Process({ d }: { d: Record<string, any> }) {
  const steps: any[] = d.steps ?? [];
  const [i, setI] = useState(0);
  if (!steps.length) return null;
  const s = steps[i];
  const n = steps.length;
  return (
    <section className="section bg-mint">
      <div className="container">
        <SectionHead eyebrow={d.eyebrow} title={d.title} text={d.text} />
        <div className="steps-nav" style={{ ["--n" as any]: n }}>
          {steps.map((st, k) => (
            <button key={k} className={`step-btn ${k === i ? "active" : ""}`} onClick={() => setI(k)} aria-label={st.title}>
              <span className="dot">{k + 1}</span>
              <span className="lbl">{st.title}</span>
            </button>
          ))}
        </div>
        <div className="step-panel fade-in" key={i}>
          <div className="txt">
            <div className="big">{String(i + 1).padStart(2, "0")}</div>
            <h3>{s.title}</h3>
            {s.text ? <p>{s.text}</p> : null}
            {s.tag ? <div className="stag">{s.tag}</div> : null}
            <div className="slider-nav">
              <button className="round-btn" aria-label="Previous step" onClick={() => setI((i - 1 + n) % n)}><Icon name="arrowLeft" /></button>
              <span className="slider-count">{String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</span>
              <button className="round-btn" aria-label="Next step" onClick={() => setI((i + 1) % n)}><Icon name="arrowRight" /></button>
            </div>
          </div>
          <div className="img">{s.image ? <img src={s.image} alt={s.title} /> : null}</div>
          {d.decorImage ? <img className="step-seed" src={d.decorImage} alt="" aria-hidden="true" /> : null}
        </div>
      </div>
    </section>
  );
}
