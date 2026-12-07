"use client";
import { useActionState, useEffect, useId, useState } from "react";
import type { Field } from "@/lib/fields";
import { ICONS } from "@/lib/fields";
import Icon from "@/components/Icon";
import ImageInput from "./ImageInput";

export type ActionState = { ok?: boolean; error?: string; message?: string; t?: number };
type Props = {
  fields: Field[];
  initial: Record<string, any>;
  action: (prev: ActionState, fd: FormData) => Promise<ActionState>;
  hidden?: Record<string, string>;
  groups?: { title: string; fields: string[] }[];
  submitLabel?: string;
  extraButtons?: React.ReactNode;
};

function emptyFor(f: Field): any {
  switch (f.type) {
    case "list": return [];
    case "boolean": return false;
    case "link": return { label: "", href: "" };
    case "number": return 0;
    default: return "";
  }
}

export function newItem(fields: Field[]) {
  const o: Record<string, any> = {};
  for (const f of fields) o[f.name] = f.type === "boolean" && f.name === "visible" ? true : emptyFor(f);
  return o;
}

function FieldInput({ f, value, onChange }: { f: Field; value: any; onChange: (v: any) => void }) {
  const id = useId();
  switch (f.type) {
    case "textarea":
      return <textarea id={id} rows={3} value={value ?? ""} placeholder={f.placeholder} onChange={(e) => onChange(e.target.value)} />;
    case "markdown":
      return (
        <>
          <textarea id={id} rows={10} className="mono" value={value ?? ""} onChange={(e) => onChange(e.target.value)} />
          <div className="hint">Formatting: **bold**, *italic*, ## Heading, - bullet list, 1. numbered list, [link text](https://...). Leave a blank line between paragraphs.</div>
        </>
      );
    case "number":
      return <input id={id} type="number" step="any" value={value ?? 0} onChange={(e) => onChange(e.target.value === "" ? "" : Number(e.target.value))} />;
    case "boolean":
      return (
        <label className="switch">
          <input type="checkbox" checked={!!value} onChange={(e) => onChange(e.target.checked)} />
          <span className="slider" /> <span>{value ? "Yes" : "No"}</span>
        </label>
      );
    case "color":
      return (
        <div className="color-row">
          <input type="color" value={/^#[0-9a-f]{6}$/i.test(value || "") ? value : "#000000"} onChange={(e) => onChange(e.target.value)} />
          <input id={id} value={value ?? ""} placeholder="#1f3d2c" onChange={(e) => onChange(e.target.value)} />
        </div>
      );
    case "image":
      return <ImageInput value={value ?? ""} onChange={onChange} />;
    case "select":
      return (
        <select id={id} value={value ?? ""} onChange={(e) => onChange(e.target.value)}>
          <option value="">Select...</option>
          {f.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      );
    case "icon":
      return (
        <div className="icon-pick">
          {ICONS.map((n) => (
            <button type="button" key={n} title={n} className={value === n ? "on" : ""} onClick={() => onChange(n)}><Icon name={n} /></button>
          ))}
        </div>
      );
    case "link": {
      const v = value && typeof value === "object" ? value : { label: "", href: "" };
      return (
        <div className="two">
          <input placeholder="Button text" value={v.label ?? ""} onChange={(e) => onChange({ ...v, label: e.target.value })} />
          <input placeholder="Link, e.g. /contact" value={v.href ?? ""} onChange={(e) => onChange({ ...v, href: e.target.value })} />
        </div>
      );
    }
    case "list":
      return <ListInput f={f} value={Array.isArray(value) ? value : []} onChange={onChange} />;
    default:
      return <input id={id} type="text" value={value ?? ""} placeholder={f.placeholder} onChange={(e) => onChange(e.target.value)} />;
  }
}

function ListInput({ f, value, onChange }: { f: Extract<Field, { type: "list" }>; value: any[]; onChange: (v: any[]) => void }) {
  const [open, setOpen] = useState<number | null>(null);
  const move = (i: number, d: number) => {
    const j = i + d;
    if (j < 0 || j >= value.length) return;
    const c = [...value];
    [c[i], c[j]] = [c[j], c[i]];
    onChange(c);
    if (open === i) setOpen(j);
  };
  const title = (it: any, i: number) => {
    const t = f.titleField ? it?.[f.titleField] : Object.values(it ?? {}).find((x) => typeof x === "string" && x);
    return (typeof t === "string" && t) || `${f.itemLabel || "Item"} ${i + 1}`;
  };
  return (
    <div className="list">
      {value.map((it, i) => (
        <div className={`list-item ${open === i ? "open" : ""}`} key={i}>
          <div className="list-head">
            <button type="button" className="list-title" onClick={() => setOpen(open === i ? null : i)}>
              <span className="chev">{open === i ? "▾" : "▸"}</span> {title(it, i)}
            </button>
            <div className="list-actions">
              <button type="button" title="Move up" onClick={() => move(i, -1)} disabled={i === 0}>↑</button>
              <button type="button" title="Move down" onClick={() => move(i, 1)} disabled={i === value.length - 1}>↓</button>
              <button type="button" title="Duplicate" onClick={() => { const c = [...value]; c.splice(i + 1, 0, structuredClone(it)); onChange(c); }}>⧉</button>
              <button type="button" title="Remove" className="danger" onClick={() => { if (confirm("Remove this item?")) onChange(value.filter((_, k) => k !== i)); }}>✕</button>
            </div>
          </div>
          {open === i ? (
            <div className="list-body">
              {f.fields.map((sf) => (
                <FieldRow key={sf.name} f={sf} value={it?.[sf.name]} onChange={(v) => { const c = [...value]; c[i] = { ...c[i], [sf.name]: v }; onChange(c); }} />
              ))}
            </div>
          ) : null}
        </div>
      ))}
      <button type="button" className="btn-add" onClick={() => { onChange([...value, newItem(f.fields)]); setOpen(value.length); }}>+ Add {f.itemLabel || "item"}</button>
    </div>
  );
}

export function FieldRow({ f, value, onChange }: { f: Field; value: any; onChange: (v: any) => void }) {
  return (
    <div className={`frow t-${f.type}`}>
      <label className="flabel">{f.label}</label>
      <FieldInput f={f} value={value} onChange={onChange} />
      {f.help ? <div className="hint">{f.help}</div> : null}
    </div>
  );
}

export default function SchemaForm({ fields, initial, action, hidden, groups, submitLabel = "Save changes", extraButtons }: Props) {
  const [data, setData] = useState<Record<string, any>>(initial);
  const [dirty, setDirty] = useState(false);
  const [state, formAction, pending] = useActionState(action, {});
  const [toast, setToast] = useState<ActionState | null>(null);

  useEffect(() => {
    if (state.ok || state.error) {
      setToast(state);
      if (state.ok) setDirty(false);
      const t = setTimeout(() => setToast(null), 3500);
      return () => clearTimeout(t);
    }
  }, [state]);

  useEffect(() => {
    const h = (e: BeforeUnloadEvent) => { if (dirty) { e.preventDefault(); } };
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [dirty]);

  const set = (name: string, v: any) => { setData((d) => ({ ...d, [name]: v })); setDirty(true); };
  const byName = Object.fromEntries(fields.map((f) => [f.name, f]));
  const blocks = groups ?? [{ title: "", fields: fields.map((f) => f.name) }];

  return (
    <form action={formAction} className="sform">
      <input type="hidden" name="data" value={JSON.stringify(data)} />
      {hidden ? Object.entries(hidden).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />) : null}
      {blocks.map((g) => (
        <div className={g.title ? "card" : "plain"} key={g.title || "all"}>
          {g.title ? <h3 className="card-title">{g.title}</h3> : null}
          {g.fields.map((n) => byName[n] ? <FieldRow key={n} f={byName[n]} value={data[n]} onChange={(v) => set(n, v)} /> : null)}
        </div>
      ))}
      <div className="save-bar">
        {dirty ? <span className="unsaved">Unsaved changes</span> : <span />}
        <div className="save-actions">
          {extraButtons}
          <button className="abtn primary" type="submit" disabled={pending}>{pending ? "Saving..." : submitLabel}</button>
        </div>
      </div>
      {toast ? <div className={`toast ${toast.ok ? "ok" : "err"}`}>{toast.ok ? toast.message || "Saved" : toast.error}</div> : null}
    </form>
  );
}
