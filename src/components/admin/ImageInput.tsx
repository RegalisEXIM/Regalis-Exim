"use client";
import { useRef, useState } from "react";

export default function ImageInput({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const ref = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [lib, setLib] = useState<{ name: string; url: string }[] | null>(null);

  async function upload(file: File) {
    setBusy(true); setErr("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const j = await res.json();
      if (!res.ok) throw new Error(j.error || "Upload failed");
      onChange(j.url);
    } catch (e: any) {
      setErr(e.message);
    } finally {
      setBusy(false);
      if (ref.current) ref.current.value = "";
    }
  }
  async function openLib() {
    setErr("");
    const res = await fetch("/api/admin/media");
    const j = await res.json();
    if (!res.ok) return setErr(j.error || "Could not load the media library");
    setLib(j.files);
  }
  return (
    <div className="img-input">
      <div className="img-preview">{value ? <img src={value} alt="" /> : <span>No image</span>}</div>
      <div className="img-controls">
        <input value={value} placeholder="Image URL, or upload one" onChange={(e) => onChange(e.target.value)} />
        <div className="img-btns">
          <button type="button" className="abtn sm" onClick={() => ref.current?.click()} disabled={busy}>{busy ? "Uploading..." : "Upload"}</button>
          <button type="button" className="abtn sm ghost" onClick={openLib}>Media library</button>
          {value ? <button type="button" className="abtn sm ghost danger" onClick={() => onChange("")}>Remove</button> : null}
        </div>
        {err ? <div className="ferr">{err}</div> : null}
        <input ref={ref} type="file" accept="image/*" hidden onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
      </div>
      {lib ? (
        <div className="modal" onClick={() => setLib(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head"><strong>Choose an image</strong><button type="button" className="abtn sm ghost" onClick={() => setLib(null)}>Close</button></div>
            {lib.length ? (
              <div className="media-grid">
                {lib.map((f) => (
                  <button type="button" key={f.url} className="media-tile" onClick={() => { onChange(f.url); setLib(null); }}>
                    <img src={f.url} alt="" /><span>{f.name}</span>
                  </button>
                ))}
              </div>
            ) : <p className="muted">No uploaded images yet. Use Upload to add one.</p>}
          </div>
        </div>
      ) : null}
    </div>
  );
}
