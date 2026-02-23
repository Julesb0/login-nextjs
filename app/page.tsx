import Image from "next/image";

export default function Home() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #dfc8f0 0%, #edd9f5 50%, #d4b0e0 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 32,
        fontFamily: "Arial, Helvetica, sans-serif",
      }}
      className="p-4! sm:p-8!"
    >
      <div
        style={{
          width: "100%",
          maxWidth: 1060,
          background: "#ffffff",
          borderRadius: 24,
          overflow: "hidden",
          display: "flex",
          boxShadow: "0 20px 60px rgba(100,60,140,0.18)",
        }}
        className="flex-col sm:flex-row"
      >
        {/* ── LEFT PANEL ── */}
        <div
          style={{ flexShrink: 0, position: "relative" }}
          className="w-full h-80 sm:h-auto sm:w-[46%]"
        >
          <Image
            src="https://i.pinimg.com/736x/68/2a/ad/682aade08821a7126fefc540605dbb50.jpg"
            alt="Astronaut on purple alien landscape"
            fill
            style={{ objectFit: "cover", objectPosition: "center center" }}
            priority
          />

          {/* Dark gradient overlay */}
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0) 50%, rgba(0,0,0,0.5) 100%)", zIndex: 1 }} />

          {/* Top-left: brand + tagline */}
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, padding: "20px 22px 0 22px", zIndex: 10 }}>
            <span style={{ color: "#fff", fontWeight: 700, fontSize: 17, display: "block", marginBottom: 50 }}>Astro</span>
            <p style={{ color: "#fff", fontWeight: 700, fontSize: 20, lineHeight: 1.35, margin: 0, textShadow: "0 1px 4px rgba(0,0,0,0.4)" }}>
              Exploring new frontiers,<br />one step at a Time.
            </p>
          </div>

          {/* Bottom caption */}
          <div style={{ position: "absolute", bottom: 0, left: 0, padding: "0 22px 18px 22px", zIndex: 10 }}>
            <span style={{ color: "#ffffff", fontSize: 12 }}>Beyond Earth&apos;s grasp</span>
          </div>
        </div>

        {/* ── RIGHT PANEL ── */}
        <div
          style={{ flex: 1, display: "flex", flexDirection: "column" }}
          className="p-6 sm:p-8 md:p-12"
        >
          {/* Top-right link — hidden on mobile */}
          <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 24 }} className="hidden sm:flex">
            <span style={{ fontSize: 13, color: "#9ca3af" }}>
              Already a member?{" "}
              <a href="#" style={{ color: "#111827", fontWeight: 700, textDecoration: "none" }}>
                Sign in ↑
              </a>
            </span>
          </div>

          {/* Form centred vertically */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", maxWidth: 360, width: "100%", margin: "0 auto" }}>

            <h1 style={{ fontSize: 28, fontWeight: 800, color: "#111827", margin: "0 0 22px 0" }}>
              Create Account
            </h1>

            {/* Social buttons */}
            <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
              {/* Google — purple pill */}
              <button
                style={{
                  flex: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  background: "#5b21b6",
                  border: "none",
                  borderRadius: 999,
                  padding: "10px 12px",
                  color: "#fff",
                  fontSize: 12.5,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24">
                  <path fill="#fff" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#fff" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#fff" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path fill="#fff" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                Sign up with Google
              </button>

              {/* Facebook — white pill */}
              <button
                style={{
                  flex: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  background: "#fff",
                  border: "1.5px solid #e5e7eb",
                  borderRadius: 999,
                  padding: "10px 12px",
                  color: "#374151",
                  fontSize: 12.5,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                <svg width="16" height="16" fill="#111111" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                with Facebook
              </button>
            </div>

            {/* Divider */}
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
              <div style={{ flex: 1, height: 1, background: "#e5e7eb", flexShrink: 0 }} />
              <span style={{ fontSize: 11, color: "#9ca3af", textAlign: "center", lineHeight: 1.4 }}>
                Or sign up using your email address
              </span>
              <div style={{ flex: 1, height: 1, background: "#e5e7eb", flexShrink: 0 }} />
            </div>

            {/* Fields */}
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {(
                [
                  { label: "Name", type: "text" },
                  { label: "Email or Phone no.", type: "text" },
                  { label: "Username", type: "text" },
                  { label: "Password", type: "password" },
                ] as { label: string; type: string }[]
              ).map(({ label, type }) => (
                <div key={label}>
                  <label style={{ fontSize: 13, color: "#111827", fontWeight: 700, display: "block", marginBottom: 6 }}>
                    {label}
                  </label>
                  <input
                    type={type}
                    style={{
                      width: "100%",
                      background: "#ede9f6",
                      border: "none",
                      borderRadius: 10,
                      padding: "10px 14px",
                      fontSize: 14,
                      color: "#111827",
                      outline: "none",
                      boxSizing: "border-box",
                    }}
                  />
                </div>
              ))}
            </div>

            {/* Terms */}
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 18 }}>
              <input
                type="checkbox"
                id="terms"
                style={{ width: 15, height: 15, accentColor: "#5b21b6", cursor: "pointer" }}
              />
              <label htmlFor="terms" style={{ fontSize: 12, color: "#6b7280", cursor: "pointer", userSelect: "none" }}>
                I agree to all terms and{" "}
                <a href="#" style={{ color: "#111827", fontWeight: 600, textDecoration: "none" }}>
                  Privacy Policy
                </a>
              </label>
            </div>

            {/* Sign up button */}
            <button
              style={{
                marginTop: 18,
                width: "100%",
                background: "#160028",
                color: "#fff",
                border: "none",
                borderRadius: 999,
                padding: "14px 0",
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: 0.3,
                cursor: "pointer",
              }}
            >
              Sign up
            </button>

            {/* Log in */}
            <p style={{ textAlign: "center", marginTop: 14, fontSize: 12, color: "#9ca3af" }}>
              Already have an account?{" "}
              <a href="#" style={{ color: "#111827", fontWeight: 700, textDecoration: "none" }}>
                Log in
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

