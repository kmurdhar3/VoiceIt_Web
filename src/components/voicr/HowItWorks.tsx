"use client";

const steps = [
  {
    number: "01",
    label: "Record",
    desc: "Open Voicit, tap record, and start speaking. The app captures every word in real time with no setup required.",
  },
  {
    number: "02",
    label: "Refine",
    desc: "AI automatically cleans your transcript — removing filler words, fixing grammar, and formatting your content.",
  },
  {
    number: "03",
    label: "Export",
    desc: "Share your polished transcript via any app on your phone. Copy, email, post — one tap is all it takes.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      style={{
        padding: "100px 6vw",
        maxWidth: 1280,
        margin: "0 auto",
        boxSizing: "border-box",
        width: "100%",
        borderTop: "1px solid #1f1f1f",
      }}
    >
      {/* Section heading */}
      <div style={{ marginBottom: 60 }}>
        <p
          style={{
            color: "rgba(255,255,255,0.3)",
            fontSize: 12,
            fontWeight: 600,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            marginBottom: 16,
            fontFamily: "'Figtree', sans-serif",
          }}
        >
          How It Works
        </p>
        <h2
          style={{
            color: "#fff",
            fontSize: "clamp(36px, 4vw, 42px)",
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: "-1px",
            maxWidth: 420,
            fontFamily: "'Figtree', sans-serif",
          }}
        >
          Three steps. Zero friction.
        </h2>
      </div>

      {/* Steps */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {steps.map((step, i) => (
          <div
            key={step.number}
            style={{
              background: "#0d0d0d",
              border: "1px solid #1f1f1f",
              borderRadius: 24,
              padding: "32px 40px",
              display: "flex",
              alignItems: "center",
              gap: 40,
              transition: "border-color 200ms ease",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.12)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "#1f1f1f";
            }}
          >
            {/* Step number */}
            <div
              style={{
                fontSize: "clamp(48px, 5vw, 72px)",
                fontWeight: 900,
                color: "#1f1f1f",
                lineHeight: 1,
                letterSpacing: "-0.04em",
                flexShrink: 0,
                minWidth: 80,
                fontFamily: "'Figtree', sans-serif",
              }}
            >
              {step.number}
            </div>

            {/* Divider */}
            <div
              style={{
                width: 1,
                height: 48,
                background: "#1f1f1f",
                flexShrink: 0,
              }}
            />

            {/* Content */}
            <div>
              <h3
                style={{
                  color: "#fff",
                  fontSize: 20,
                  fontWeight: 800,
                  marginBottom: 8,
                  letterSpacing: "-0.01em",
                }}
              >
                {step.label}
              </h3>
              <p
                style={{
                  color: "rgba(255,255,255,0.45)",
                  fontSize: 15,
                  fontWeight: 400,
                  lineHeight: 1.6,
                  maxWidth: 520,
                }}
              >
                {step.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
