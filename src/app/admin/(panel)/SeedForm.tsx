"use client";
import { useActionState } from "react";
import { seedContent } from "../actions";

export default function SeedForm({ seeded }: { seeded: boolean }) {
  const [state, action, pending] = useActionState(seedContent, {});
  return (
    <form action={action} className="seed-form">
      {state.error ? <div className="alert-a err">{state.error}</div> : null}
      {state.ok ? <div className="alert-a ok">{state.message}</div> : null}
      {seeded ? (
        <>
          <p className="muted">This deletes all pages, sections, menus, products, articles and FAQs and puts the original content back. Enquiries and uploaded images are kept. Type <strong>RESET</strong> to confirm.</p>
          <input type="hidden" name="mode" value="reset" />
          <div className="inline">
            <input name="confirm" placeholder="Type RESET" className="ainput" />
            <button className="abtn danger" disabled={pending}>{pending ? "Resetting..." : "Reset to default content"}</button>
          </div>
        </>
      ) : (
        <>
          <p className="muted">Copies the starter content (all pages, sections, menus, both cumin products, articles and FAQs) into your database so you can edit it.</p>
          <input type="hidden" name="mode" value="seed" />
          <button className="abtn primary" disabled={pending}>{pending ? "Loading..." : "Load default content"}</button>
        </>
      )}
    </form>
  );
}
