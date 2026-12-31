
import Link from "next/link";
import LoginForm from "../../components/LoginForm";

export const metadata = {
  title: "micro-link | Sign In",
  description: "Sign in or create your micro-link account.",
};

export default function LoginPage() {
  return (
    <main className="login-root">
      {/* Left brand panel */}
      <div className="brand-panel">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
        <div className="grid-overlay" />

        <div className="brand-content">
          <Link href="/" className="brand-logo">
            <div className="logo-dot" />
            <span>micro-link</span>
          </Link>

          <div className="brand-headline">
            <h1 className="brand-title">
              Your world<br />is waiting.
            </h1>

            <p className="brand-sub">
              Connect, create, and grow with a community built around you.
            </p>
          </div>
        </div>
      </div>

      {/* Right form panel */}
      <div className="form-panel">
        <div className="form-wrapper">
          <Link href="/" className="mobile-logo">
            <div className="logo-dot small" />
            <span>micro-link</span>
          </Link>

          <LoginForm />

          <p className="terms">
            By continuing you agree to our{" "}
            <a href="#">Terms</a> and{" "}
            <a href="#">Privacy Policy</a>.
          </p>
        </div>
      </div>
    </main>
  );
}
