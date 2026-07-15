import { useState } from "react";
import { useNavigate } from "react-router-dom";
import upsLogo from "../assets/logos/ups-logo.png";

export default function Login() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    setError("");
    navigate("/portal");
  };

  return (
    <div className="login">
      <div className="login__shell">
        <form className="login__card" onSubmit={submit}>
          <div className="login__brand">
            <img src={upsLogo} alt="UPS" className="login__brand-logo" />
            <span className="login__brand-divider">|</span>
            <span className="login__brand-name">UPS Digital</span>
          </div>
          <h1 className="login__title">Create your password</h1>
          <p className="login__sub">Welcome! Set a password to finish activating your InsureShield&reg; Connect account.</p>

          <div className="login__field">
            <label htmlFor="login-email">Email</label>
            <input id="login-email" type="email" placeholder="you@company.com" defaultValue="jenaholt@ups.com" />
          </div>
          <div className="login__field">
            <label htmlFor="login-password">Create password</label>
            <input
              id="login-password"
              type="password"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <div className="login__field">
            <label htmlFor="login-confirm">Confirm password</label>
            <input
              id="login-confirm"
              type="password"
              placeholder="Re-enter your password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
            />
          </div>

          {error && <p className="login__error">{error}</p>}

          <button className="login__submit" type="submit">
            Create password &amp; continue
          </button>
          <p className="login__hint">Demo login &mdash; matching passwords continue to the portal.</p>
        </form>

        <div className="login__aside" aria-hidden="true">
          <span className="login__blob login__blob--1" />
          <span className="login__blob login__blob--2" />
          <span className="login__blob login__blob--3" />
          <span className="login__blob login__blob--4" />
        </div>
      </div>
    </div>
  );
}
