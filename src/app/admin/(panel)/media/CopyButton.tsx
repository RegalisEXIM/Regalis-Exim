"use client";
import { useState } from "react";
export default function CopyButton({ text }: { text: string }) {
  const [c, setC] = useState(false);
  return <button type="button" className="abtn sm ghost" onClick={async () => { await navigator.clipboard.writeText(text); setC(true); setTimeout(() => setC(false), 1500); }}>{c ? "Copied" : "Copy URL"}</button>;
}
