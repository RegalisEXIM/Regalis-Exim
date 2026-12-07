"use client";
import { useActionState } from "react";
import { login } from "../actions";

export default function LoginForm() {
  const [state, action, pending] = useActionState(login, {});
  return (
    <form action={action} className="login-form">
      {state.error ? <div className="alert-a err">{state.error}</div> : null}
      <label>Email<input name="email" type="email" autoComplete="username" required /></label>
      <label>Password<input name="password" type="password" autoComplete="current-password" required /></label>
      <button className="abtn primary block" disabled={pending}>{pending ? "Signing in..." : "Sign in"}</button>
    </form>
  );
}
