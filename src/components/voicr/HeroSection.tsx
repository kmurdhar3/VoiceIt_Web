"use client";

import PhoneMockup from "./PhoneMockup";

function CtaButton({
  label,
  icon,
}: {
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <a
      href="#"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        background: "#fff",
        color: "#000",
        borderRadius: 50,
        padding: "14px 28px",
        fontSize: 15,
        fontWeight: 700,
        letterSpacing: "-0.2px",
        textDecoration: "none",
        transition: "transform 200ms ease, background 200ms ease, box-shadow 200ms ease",
        cursor: "pointer",
        userSelect: "none",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.transform = "scale(1.03)";
        (e.currentTarget as HTMLElement).style.background = "#f0f0f0";
        (e.currentTarget as HTMLElement).style.boxShadow =
          "0 8px 30px rgba(255,255,255,0.12)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.transform = "scale(1)";
        (e.currentTarget as HTMLElement).style.background = "#fff";
        (e.currentTarget as HTMLElement).style.boxShadow = "none";
      }}
      onMouseDown={(e) => {
        (e.currentTarget as HTMLElement).style.transform = "scale(0.97)";
      }}
      onMouseUp={(e) => {
        (e.currentTarget as HTMLElement).style.transform = "scale(1.03)";
      }}
    >
      {icon}
      {label}
    </a>
  );
}

function AppleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="#000">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
    </svg>
  );
}

function GooglePlayIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="#000">
      <path d="M3.18 23.76A2 2 0 0 1 2 22V2a2 2 0 0 1 1.18-1.76L13.12 12l-9.94 11.76zm3.7-3.57l9.55-5.51-2.73-2.74-6.82 8.25zm9.55-14.38L7.43 3.8l6.28 7.62 2.72-2.61zm1.71.97L22 11.21a1.22 1.22 0 0 1 0 1.58l-3.86 4.43-2.97-2.93 2.97-5.51z" />
    </svg>
  );
}

export default function HeroSection() {
  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        padding: "120px 6vw 100px",
        maxWidth: 1280,
        margin: "0 auto",
        boxSizing: "border-box",
        width: "100%",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 60,
          width: "100%",
        }}
        className="hero-layout"
      >
        {/* Right column — headline & copy */}
        <div style={{ flex: 1, minWidth: 0 }} className="hero-text-col">
          <div
            style={{
              fontSize: "clamp(64px, 6vw, 88px)",
              fontWeight: 900,
              lineHeight: 1.0,
              letterSpacing: "-2px",
              fontFamily: "'Figtree', sans-serif",
              marginBottom: 28,
            }}
          >
            <div className="hero-line-1" style={{ color: "#fff", display: "block" }}>
              Speak It.
            </div>
            <div className="hero-line-2" style={{ color: "#fff", display: "block" }}>
              Perfect It.
            </div>
            <div className="hero-line-3" style={{ color: "#4a4a4a", display: "block" }}>
              Share It.
            </div>
          </div>

          <p
            className="hero-body"
            style={{
              color: "rgba(255,255,255,0.45)",
              fontSize: 17,
              fontWeight: 400,
              lineHeight: 1.65,
              maxWidth: 440,
              marginBottom: 40,
              letterSpacing: 0,
            }}
          >
            Voicit turns your voice into polished, shareable text in seconds.
            Real-time transcription, AI-powered correction, and one-tap sharing
            — all in your pocket.
          </p>

          <div
            className="hero-body"
            style={{ display: "flex", flexWrap: "wrap", gap: 14 }}
          >
            <CtaButton label="App Store" icon={<AppleIcon />} />
            <CtaButton label="Google Play" icon={<GooglePlayIcon />} />
          </div>

          <p
            className="hero-body"
            style={{
              color: "rgba(255,255,255,0.2)",
              fontSize: 13,
              marginTop: 20,
              fontWeight: 400,
            }}
          >
            Free to download · Available on iOS & Android
          </p>
        </div>

        {/* Left column — phone mockup */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            flexShrink: 0,
          }}
          className="hero-phone-col"
        >
          <PhoneMockup />
        </div>
      </div>

      <style>{`
        @media (max-width: 800px) {
          .hero-layout {
            flex-direction: column-reverse !important;
            align-items: center !important;
          }
          .hero-text-col {
            text-align: center;
          }
          .hero-text-col p, .hero-text-col div:last-child {
            margin-left: auto;
            margin-right: auto;
          }
        }
      `}</style>
    </section>
  );
}
