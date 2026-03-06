"use client";

const quotes = [
  { initials: "JM", text: "I've never taken meeting notes faster in my life." },
  { initials: "AL", text: "The AI cleanup is actually scary good." },
  { initials: "SR", text: "My go-to for voice memos and ideas on the go." },
  { initials: "TK", text: "Clean, fast, no fluff. Exactly what I needed." },
  { initials: "CB", text: "Replaced three other apps for me." },
  { initials: "PD", text: "The sharing feature alone is worth it." },
  { initials: "MW", text: "Transcription accuracy is genuinely impressive." },
  { initials: "RN", text: "Feels premium without trying too hard." },
];

// Duplicate for seamless loop
const allQuotes = [...quotes, ...quotes];

function QuoteItem({ initials, text }: { initials: string; text: string }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 16,
        padding: "0 40px",
        flexShrink: 0,
      }}
    >
      {/* Initials circle */}
      <div
        style={{
          width: 32,
          height: 32,
          borderRadius: "50%",
          background: "rgba(255,255,255,0.06)",
          border: "1px solid #2a2a2a",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <span
          style={{
            color: "rgba(255,255,255,0.35)",
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: "0.02em",
          }}
        >
          {initials}
        </span>
      </div>

      {/* Quote */}
      <p
        style={{
          color: "rgba(255,255,255,0.4)",
          fontSize: 14,
          fontWeight: 400,
          whiteSpace: "nowrap",
          fontStyle: "italic",
        }}
      >
        &ldquo;{text}&rdquo;
      </p>

      {/* Divider */}
      <div
        style={{
          width: 1,
          height: 20,
          background: "#1f1f1f",
          marginLeft: 16,
          flexShrink: 0,
        }}
      />
    </div>
  );
}

export default function SocialProof() {
  return (
    <section
      id="reviews"
      style={{
        padding: "100px 0",
        borderTop: "1px solid #1f1f1f",
        overflow: "hidden",
      }}
    >
      {/* Section header */}
      <div
        style={{
          padding: "0 6vw",
          maxWidth: 1280,
          margin: "0 auto 48px",
          boxSizing: "border-box",
          width: "100%",
        }}
      >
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
          What People Say
        </p>
        <h2
          style={{
            color: "#fff",
            fontSize: "clamp(36px, 4vw, 42px)",
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: "-1px",
            fontFamily: "'Figtree', sans-serif",
          }}
        >
          Trusted by thousands of people.
        </h2>
      </div>

      {/* Marquee */}
      <div
        style={{
          position: "relative",
          display: "flex",
          overflow: "hidden",
        }}
      >
        {/* Fade edges */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            width: 120,
            background: "linear-gradient(to right, #000, transparent)",
            zIndex: 2,
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 0,
            top: 0,
            bottom: 0,
            width: 120,
            background: "linear-gradient(to left, #000, transparent)",
            zIndex: 2,
            pointerEvents: "none",
          }}
        />

        {/* Scrolling strip */}
        <div
          className="animate-marquee"
          style={{
            display: "flex",
            alignItems: "center",
            padding: "20px 0",
            willChange: "transform",
          }}
        >
          {allQuotes.map((q, i) => (
            <QuoteItem key={i} initials={q.initials} text={q.text} />
          ))}
        </div>
      </div>
    </section>
  );
}
