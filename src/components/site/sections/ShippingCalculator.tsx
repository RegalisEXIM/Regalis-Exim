"use client";
import { useMemo, useState } from "react";
import Icon from "@/components/Icon";
import SmartLink from "../SmartLink";
import { SectionHead } from "./common";

const num = (v: any, d = 0) => (Number.isFinite(Number(v)) ? Number(v) : d);
const fmt = (n: number, dp = 0) => n.toLocaleString("en-US", { maximumFractionDigits: dp, minimumFractionDigits: 0 });

export default function ShippingCalculator({ d }: { d: Record<string, any> }) {
  const bagSizes = String(d.bagSizes || "10, 25, 50").split(",").map((s) => num(s.trim())).filter((n) => n > 0);
  const packaging = String(d.packaging || "Jute bags, PP bags").split(",").map((s) => s.trim()).filter(Boolean);
  const containers: any[] = (d.containers ?? []).filter((c: any) => num(c.capacity) > 0);
  const destinations: any[] = d.destinations ?? [];
  const cur = d.currency || "USD";

  const [qty, setQty] = useState("20");
  const [unit, setUnit] = useState<"MT" | "kg">("MT");
  const [bag, setBag] = useState(bagSizes.includes(25) ? 25 : bagSizes[0] || 25);
  const [pack, setPack] = useState(packaging[0] || "");
  const [mode, setMode] = useState<string>(containers[0] ? "c0" : "lcl");
  const [dest, setDest] = useState(0);

  const r = useMemo(() => {
    const raw = Math.max(0, num(qty));
    const tonnes = unit === "MT" ? raw : raw / 1000;
    const kg = tonnes * 1000;
    const bags = bag > 0 ? Math.ceil(kg / bag) : 0;
    const dst = destinations[dest];
    let containersNeeded = 0, utilisation = 0, cName = "LCL", cbm = 0, freight = 0, cap = 0;
    if (mode === "lcl") {
      cbm = tonnes * num(d.cbmPerTonne, 2.8);
      freight = num(dst?.rateLcl) * cbm;
    } else {
      const idx = Number(mode.slice(1));
      const c = containers[idx];
      cap = num(c?.capacity);
      cName = c?.name || "Container";
      containersNeeded = cap > 0 ? Math.max(1, Math.ceil(tonnes / cap)) : 0;
      utilisation = containersNeeded ? Math.min(100, (tonnes / (containersNeeded * cap)) * 100) : 0;
      const rate = /40/.test(cName) ? num(dst?.rate40) : num(dst?.rate20);
      freight = rate * containersNeeded;
    }
    // Suggest LCL for small volumes
    const smallest = containers.reduce((m, c) => Math.min(m, num(c.capacity)), Infinity);
    const suggestLcl = mode !== "lcl" && Number.isFinite(smallest) && tonnes > 0 && tonnes < smallest * 0.5;
    return { tonnes, kg, bags, containersNeeded, utilisation, cName, cbm, freight, dst, suggestLcl, cap };
  }, [qty, unit, bag, mode, dest, destinations, containers, d.cbmPerTonne]);

  return (
    <section className="section bg-white">
      <div className="container">
        <SectionHead eyebrow={d.eyebrow} title={d.title} text={d.text} />
        <div className="calc">
          <div className="calc-form">
            <div className="field">
              <label htmlFor="qty">Quantity</label>
              <div style={{ display: "flex", gap: 10 }}>
                <input id="qty" type="number" min="0" step="any" inputMode="decimal" value={qty} onChange={(e) => setQty(e.target.value)} />
                <div className="seg" style={{ width: 150, flex: "none" }}>
                  {(["MT", "kg"] as const).map((u) => (
                    <button type="button" key={u} className={unit === u ? "on" : ""} onClick={() => setUnit(u)}>{u}</button>
                  ))}
                </div>
              </div>
            </div>
            <div className="field">
              <label>Bag size</label>
              <div className="seg">
                {bagSizes.map((b) => (
                  <button type="button" key={b} className={bag === b ? "on" : ""} onClick={() => setBag(b)}>{b} kg</button>
                ))}
              </div>
            </div>
            {packaging.length ? (
              <div className="field">
                <label>Packaging</label>
                <div className="seg">
                  {packaging.map((p) => (
                    <button type="button" key={p} className={pack === p ? "on" : ""} onClick={() => setPack(p)}>{p}</button>
                  ))}
                </div>
              </div>
            ) : null}
            <div className="field">
              <label>Shipment type</label>
              <div className="seg">
                {containers.map((c, i) => (
                  <button type="button" key={i} className={mode === `c${i}` ? "on" : ""} onClick={() => setMode(`c${i}`)}>FCL · {c.name}</button>
                ))}
                <button type="button" className={mode === "lcl" ? "on" : ""} onClick={() => setMode("lcl")}>LCL</button>
              </div>
            </div>
            {destinations.length ? (
              <div className="field">
                <label htmlFor="dest">Destination port</label>
                <select id="dest" value={dest} onChange={(e) => setDest(Number(e.target.value))}>
                  {destinations.map((x, i) => (
                    <option key={i} value={i}>{x.port}{x.country ? `, ${x.country}` : ""}</option>
                  ))}
                </select>
              </div>
            ) : null}
          </div>
          <div className="calc-result" aria-live="polite">
            <h3>Your estimate</h3>
            <div className="calc-route">
              <Icon name="anchor" /> {d.originPort || "Origin"} <Icon name="arrowRight" /> {r.dst ? `${r.dst.port}${r.dst.country ? `, ${r.dst.country}` : ""}` : "Destination"}
            </div>
            <div className="rgrid">
              <div className="rbox">
                <div className="k">Net weight</div>
                <div className="v">{fmt(r.tonnes, 3)} MT</div>
                <div className="s">{fmt(r.kg)} kg</div>
              </div>
              <div className="rbox">
                <div className="k">Bags</div>
                <div className="v">{fmt(r.bags)}</div>
                <div className="s">{bag} kg {pack.toLowerCase()}</div>
              </div>
              {mode === "lcl" ? (
                <div className="rbox">
                  <div className="k">Est. volume</div>
                  <div className="v">{fmt(r.cbm, 1)} CBM</div>
                  <div className="s">LCL, shared container</div>
                </div>
              ) : (
                <div className="rbox">
                  <div className="k">Containers</div>
                  <div className="v">{r.containersNeeded} × {r.cName}</div>
                  <div className="s">~{fmt(r.cap, 1)} MT each</div>
                  <div className="util"><i style={{ width: `${r.utilisation}%` }} /></div>
                  <div className="s">{fmt(r.utilisation)}% loaded</div>
                </div>
              )}
              <div className="rbox">
                <div className="k">Transit time</div>
                <div className="v">{r.dst?.transit || "On request"}</div>
                <div className="s">Port to port, approx.</div>
              </div>
              <div className="rbox wide">
                <div className="k">Indicative ocean freight</div>
                <div className="v">{r.freight > 0 ? `${cur} ${fmt(r.freight)}` : "Quoted on request"}</div>
                <div className="s">{r.freight > 0 ? "Excludes local charges, insurance and duties" : "We'll include current freight in your quotation"}</div>
              </div>
            </div>
            {r.suggestLcl ? <p className="disclaimer" style={{ color: "var(--gold-light)" }}>Tip: for this volume, LCL may be more economical than a full container.</p> : null}
            {d.disclaimer ? <p className="disclaimer">{d.disclaimer}</p> : null}
            {d.cta?.label ? (
              <SmartLink
                href={`${d.cta.href}${d.cta.href?.includes("?") ? "&" : "?"}quantity=${encodeURIComponent(`${fmt(r.tonnes, 3)} MT, ${bag} kg ${pack}`)}${r.dst ? `&destination=${encodeURIComponent(r.dst.port)}` : ""}`}
                className="btn btn-gold"
              >
                {d.cta.label}
              </SmartLink>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
