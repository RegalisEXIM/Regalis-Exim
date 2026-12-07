import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { adminStatus } from "@/lib/admin-data";
import { logout } from "../actions";
import Nav from "./Nav";

export const dynamic = "force-dynamic";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const admin = await requireAdmin();
  const status = await adminStatus();
  return (
    <div className="admin">
      <aside className="sidebar">
        <Link href="/admin" className="brand"><img src="/images/logo-r.png" alt="" /> <span>Admin panel</span></Link>
        <Nav />
        <div className="side-foot">
          <div className="who">{admin.email}</div>
          <form action={logout}><button className="abtn sm ghost block">Sign out</button></form>
        </div>
      </aside>
      <div className="main">
        <header className="topbar">
          <div />
          <a href="/" target="_blank" rel="noreferrer" className="abtn sm ghost">View website ↗</a>
        </header>
        {!status.configured ? (
          <div className="alert-a warn">Supabase is not connected. Add <code>NEXT_PUBLIC_SUPABASE_URL</code> and <code>SUPABASE_SERVICE_ROLE_KEY</code> to your <code>.env</code> file and restart the server. The website is showing built-in default content until then.</div>
        ) : status.error ? (
          <div className="alert-a err">Database error: {status.error}. Did you run <code>supabase/schema.sql</code> in the Supabase SQL editor?</div>
        ) : !status.seeded ? (
          <div className="alert-a warn">Your database is empty, so the website is showing built-in default content. Go to the <Link href="/admin">Dashboard</Link> and click <strong>Load default content</strong> to start editing.</div>
        ) : null}
        <div className="content">{children}</div>
      </div>
    </div>
  );
}
