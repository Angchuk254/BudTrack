import { useState } from "react";
import { useAuth } from "../../hooks/useAuth";
import type { UserRole } from "../../types/role";
import "./LoginPage.css";

type FormMode = "login" | "request";

export default function LoginPage() {
  const { login } = useAuth();
  const [selected] = useState<UserRole>("SUPER_ADMIN");
  const [mode, setMode] = useState<FormMode>("login");
  const [submitted, setSubmitted] = useState(false);

  const handleLogin = () => {
    const mockUser = {
      id: "mock-" + selected.toLowerCase(),
      name: selected.replace(/_/g, " "),
      email: `${selected.toLowerCase().replace(/_/g, ".")}@budtrack.com`,
      role: selected,
    };
    login(mockUser);
  };

  const handleRequestSubmit = () => {
    setSubmitted(true);
  };

  const handleBackToLogin = () => {
    setMode("login");
    setSubmitted(false);
  };

  return (
    <div className="loginPage">
      <div className="loginCard">
        {/* ── Left brand panel ── */}
        <aside className="loginBrand">
          <div>
            <div className="logo">
              <span className="primary">biorad</span>
              <span className="secondary">medisys</span>
            </div>
            <div className="brandTagline">
              <h2>
                Your finances,
                <br />
                <span>crystal clear.</span>
              </h2>
              <p>
                Track budgets, monitor expenses,
                <br />
                and make smarter decisions.
              </p>
            </div>
          </div>

          <div className="brandStats d-none">
            <div className="statRow">
              <span className="statDot income" />
              <span className="statLabel">Monthly income</span>
              <span className="statValue">₹ 1,24,500</span>
            </div>
            <div className="statRow">
              <span className="statDot expense" />
              <span className="statLabel">Total expenses</span>
              <span className="statValue">₹ 68,320</span>
            </div>
            <div className="statRow">
              <span className="statDot invest" />
              <span className="statLabel">Investments</span>
              <span className="statValue">₹ 22,000</span>
            </div>
          </div>
        </aside>

        {/* ── Right form panel ── */}
        <main className="loginForm">
          {/* LOGIN MODE */}
          {mode === "login" && (
            <div className="formPane" key="login">
              <div className="formHead">
                <h1>Welcome back</h1>
                <p>Sign in to your BudTrack account</p>
              </div>

              <div className="formFields">
                <div className="fieldGroup">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    placeholder="you@budtrack.com"
                    autoComplete="email"
                  />
                </div>

                <div className="fieldGroup">
                  <label htmlFor="password">Password</label>
                  <input
                    type="password"
                    id="password"
                    placeholder="••••••••"
                    autoComplete="current-password"
                  />
                </div>
              </div>

              <div className="formMeta">
                <a href="#" className="forgotLink">
                  Forgot password?
                </a>
              </div>

              <button className="loginBtn" onClick={handleLogin}>
                Sign in
              </button>

              <div className="formDivider">
                <span>or</span>
              </div>

              <div className="requestAccessRow">
                <span>Don't have an account?</span>
                <button
                  className="requestAccessLink"
                  onClick={() => setMode("request")}
                >
                  Request access
                </button>
              </div>
            </div>
          )}

          {/* REQUEST ACCESS MODE */}
          {mode === "request" && !submitted && (
            <div className="formPane" key="request">
              <div className="formHead">
                <button className="backBtn" onClick={handleBackToLogin}>
                  Back to sign in
                </button>
                <h1>Request access</h1>
                <p>Fill in your details and we'll get back to you shortly</p>
              </div>

              <div className="formFields formFieldsScroll">
                <div className="fieldRow">
                  <div className="fieldGroup">
                    <label htmlFor="req-firstname">First name</label>
                    <input type="text" id="req-firstname" placeholder="Arjun" />
                  </div>
                  <div className="fieldGroup">
                    <label htmlFor="req-lastname">Last name</label>
                    <input type="text" id="req-lastname" placeholder="Sharma" />
                  </div>
                </div>

                <div className="fieldGroup">
                  <label htmlFor="req-email">Work email</label>
                  <input
                    type="email"
                    id="req-email"
                    placeholder="arjun.sharma@company.com"
                    autoComplete="email"
                  />
                </div>

             

                <div className="fieldGroup">
                  <label htmlFor="req-reason">Reason for access</label>
                  <textarea
                    id="req-reason"
                    className="fieldTextarea"
                    placeholder="Briefly describe why you need access to BudTrack…"
                    rows={3}
                  />
                </div>
              </div>

              <button
                className="loginBtn requestBtn"
                onClick={handleRequestSubmit}
              >
                Submit request
              </button>
            </div>
          )}

          {/* SUCCESS STATE */}
          {mode === "request" && submitted && (
            <div className="formPane formPaneCenter" key="success">
              <div className="successIcon">✓</div>
              <h1 className="successTitle">Request sent!</h1>
              <p className="successMsg">
                Your access request has been submitted. An administrator will
                review it and reach out to your work email within 1–2 business
                days.
              </p>
              <button className="loginBtn" onClick={handleBackToLogin}>
                Back to sign in
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
