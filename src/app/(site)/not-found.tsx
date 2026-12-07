import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container center" style={{ padding: "60px 0" }}>
        <div className="eyebrow">404</div>
        <h1 className="h-lg" style={{ color: "var(--green)", marginBottom: 16 }}>Page Not Found</h1>
        <p className="lead">The page you are looking for has moved or no longer exists.</p>
        <Link href="/" className="btn btn-dark" style={{ marginTop: 20 }}>Back to home</Link>
      </div>
    </section>
  );
}
