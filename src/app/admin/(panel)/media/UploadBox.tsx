"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function UploadBox() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  async function onFiles(files: FileList | null) {
    if (!files?.length) return;
    setBusy(true); setMsg("");
    let okCount = 0;
    for (const file of Array.from(files)) {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      if (res.ok) okCount++;
      else setMsg((await res.json()).error || "Upload failed");
    }
    setBusy(false);
    if (okCount) router.refresh();
  }
  return (
    <label className={`upload-box ${busy ? "busy" : ""}`} onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); onFiles(e.dataTransfer.files); }}>
      <input type="file" accept="image/*" multiple hidden onChange={(e) => onFiles(e.target.files)} />
      <strong>{busy ? "Uploading..." : "Click or drop images here to upload"}</strong>
      {msg ? <span className="ferr">{msg}</span> : null}
    </label>
  );
}
