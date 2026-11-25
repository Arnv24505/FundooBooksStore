import Link from "next/link";
import Image from "next/image";

export default function AuthShell({
  title,
  subtitle,
  activeTab,
  mode,
  footer,
  children,
}: {
  title?: string;
  subtitle?: string;
  activeTab?: "login" | "signup";
  mode?: "forgot-password";
  footer?: React.ReactNode;
  children: React.ReactNode;
}) {
  const isAccountPage = Boolean(activeTab);
  const isForgotPassword = mode === "forgot-password";

  return (
    <div className={`auth-page${isForgotPassword ? " auth-page--forgot-password" : ""}`}>
      <div
        className={`auth-card${isAccountPage ? " auth-card--account" : " auth-card--standalone"}${
          isForgotPassword ? " auth-card--forgot-password" : ""
        }`}
      >
        {isAccountPage ? (
          <div className="auth-illustration" aria-hidden="true">
            <Image
              src="/auth-shopping.png"
              alt=""
              width={190}
              height={190}
              priority
              className="auth-illustration-art"
            />
            <div className="auth-illustration-copy">
              <h2>Online book shopping</h2>
            </div>
          </div>
        ) : null}

        {isForgotPassword ? <h1 className="auth-title">{title}</h1> : null}

        <main className="auth-form-panel">
          {activeTab ? (
            <div className="auth-tabs" role="tablist" aria-label="Account">
              <Link
                href="/login"
                role="tab"
                aria-selected={activeTab === "login"}
                className={`auth-tab ${activeTab === "login" ? "active" : ""}`}
              >
                Login
              </Link>
              <Link
                href="/signup"
                role="tab"
                aria-selected={activeTab === "signup"}
                className={`auth-tab ${activeTab === "signup" ? "active" : ""}`}
              >
                Signup
              </Link>
            </div>
          ) : (
            <>
              {!isForgotPassword ? <h1 className="auth-title">{title}</h1> : null}
              <p className="auth-subtitle">{subtitle}</p>
            </>
          )}

          {children}
        </main>
        {footer ? <div className="auth-card-footer">{footer}</div> : null}
      </div>
    </div>
  );
}

