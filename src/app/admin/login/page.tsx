import LoginForm from "./LoginForm";

export default function LoginPage() {
  return (
    <div className="login-wrap">
      <div className="login-card">
        <img src="/images/logo-r.png" alt="" width={64} height={64} />
        <h1>Admin panel</h1>
        <p className="muted">Sign in to manage your website.</p>
        <LoginForm />
      </div>
    </div>
  );
}
