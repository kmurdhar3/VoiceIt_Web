"use client";

const cards = [
  {
    icon: "⚡",
    title: "Real-Time Transcription",
    desc: "Your words appear on screen as you speak. No waiting, no delays — just instant, accurate text that keeps up with you.",
  },
  {
    icon: "✦",
    title: "AI Correction",
    desc: "Our AI cleans up filler words, fixes grammar, and structures your thoughts into polished, readable prose automatically.",
  },
  {
    icon: "↗",
    title: "One-Tap Sharing",
    desc: "Copy, export, or share your transcript anywhere in a single tap. Email, Slack, Notes — your workflow, your choice.",
  },
];

export default function FeatureCards() {
  return (
    <section
      id="features"
      style={{
        padding: "100px 6vw",
        maxWidth: 1280,
        margin: "0 auto",
        boxSizing: "border-box",
        width: "100%",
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
          Features
        </p>
        <h2
          style={{
            color: "#fff",
            fontSize: "clamp(36px, 4vw, 42px)",
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: "-1px",
            maxWidth: 480,
            fontFamily: "'Figtree', sans-serif",
          }}
        >
          Everything you need. Nothing you don&apos;t.
        </h2>
      </div>

      {/* Cards grid */}
      <div
        className="features-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 24,
        }}
      >
        {cards.map((card) => (
          <div
            key={card.title}
            style={{
              background: "#0d0d0d",
              border: "1px solid #1f1f1f",
              borderRadius: 24,
              padding: 32,
              transition: "transform 200ms ease, border-color 200ms ease",
              cursor: "default",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.transform =
                "translateY(-4px)";
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.12)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.transform =
                "translateY(0)";
              (e.currentTarget as HTMLElement).style.borderColor = "#1f1f1f";
            }}
          >
            <div
              style={{
                fontSize: 28,
                marginBottom: 20,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 48,
                height: 48,
                background: "rgba(255,255,255,0.05)",
                borderRadius: 12,
                border: "1px solid #2a2a2a",
              }}
            >
              {card.icon}
            </div>
            <h3
              style={{
                color: "#fff",
                fontSize: 18,
                fontWeight: 800,
                marginBottom: 12,
                letterSpacing: "-0.01em",
              }}
            >
              {card.title}
            </h3>
            <p
              style={{
                color: "rgba(255,255,255,0.45)",
                fontSize: 15,
                fontWeight: 400,
                lineHeight: 1.65,
              }}
            >
              {card.desc}
            </p>
          </div>
        ))}
      </div>

      <style>{`
        @media (max-width: 800px) {
          .features-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
