"use client";

export default function PhoneMockup() {
  const transcriptLines = [
    { text: "Meeting notes from Tuesday...", full: true },
    { text: "The product team discussed the", full: true },
    { text: "Q2 roadmap and feature", full: true },
    { text: "prioritization framework.", full: true },
    { text: "Action items were assigned", full: false },
  ];

  const waveBars = [
    40, 65, 85, 55, 90, 70, 45, 80, 60, 75,
    50, 88, 68, 42, 78, 55, 92, 63, 48, 72,
  ];

  return (
    <div
      className="hero-mockup"
      style={{
        width: 290,
        height: 590,
        borderRadius: 48,
        background: "#111",
        border: "2px solid #2a2a2a",
        overflow: "hidden",
        position: "relative",
        flexShrink: 0,
        boxShadow: "0 60px 120px rgba(0,0,0,0.9)",
      }}
    >
      {/* Status bar */}
      <div
        style={{
          padding: "16px 20px 0",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 11, fontWeight: 600 }}>
          9:41
        </span>
        <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              style={{
                width: 3,
                height: 4 + i * 2,
                background: i < 3 ? "#fff" : "rgba(255,255,255,0.3)",
                borderRadius: 1,
              }}
            />
          ))}
          <div
            style={{
              width: 14,
              height: 8,
              border: "1px solid rgba(255,255,255,0.4)",
              borderRadius: 2,
              marginLeft: 3,
              padding: "1px",
              display: "flex",
              alignItems: "center",
            }}
          >
            <div
              style={{
                width: "75%",
                height: "100%",
                background: "#fff",
                borderRadius: 1,
              }}
            />
          </div>
        </div>
      </div>

      {/* App header */}
      <div style={{ padding: "20px 20px 0" }}>
        <div style={{ color: "rgba(255,255,255,0.35)", fontSize: 11, fontWeight: 500, marginBottom: 4, letterSpacing: "0.05em", textTransform: "uppercase" }}>
          Voicit
        </div>
        <div style={{ color: "#fff", fontSize: 15, fontWeight: 700 }}>
          Recording
        </div>
      </div>

      {/* Waveform */}
      <div
        style={{
          margin: "20px 20px",
          padding: "16px",
          background: "rgba(255,255,255,0.04)",
          borderRadius: 16,
          border: "1px solid #1f1f1f",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 3,
          height: 72,
        }}
      >
        {waveBars.map((h, i) => (
          <div
            key={i}
            className="wave-bar"
            style={{
              width: 3,
              height: h * 0.5,
              background: "#fff",
              borderRadius: 2,
              transformOrigin: "center",
            }}
          />
        ))}
      </div>

      {/* Recording time */}
      <div style={{ textAlign: "center", marginBottom: 16 }}>
        <span style={{ color: "#fff", fontSize: 24, fontWeight: 800, letterSpacing: "0.05em" }}>
          0:42
        </span>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, marginTop: 4 }}>
          <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#ff4444", animation: "pulse 1.5s ease-in-out infinite" }} />
          <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 11, fontWeight: 500 }}>LIVE</span>
        </div>
      </div>

      {/* Transcript section */}
      <div
        style={{
          margin: "0 16px",
          padding: "16px",
          background: "rgba(255,255,255,0.03)",
          borderRadius: 16,
          border: "1px solid #1f1f1f",
          flex: 1,
        }}
      >
        <div style={{ color: "rgba(255,255,255,0.35)", fontSize: 10, fontWeight: 600, marginBottom: 10, letterSpacing: "0.06em", textTransform: "uppercase" }}>
          Live Transcript
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
          {transcriptLines.map((line, i) => (
            <div
              key={i}
              style={{
                height: 10,
                background: i < transcriptLines.length - 1
                  ? "rgba(255,255,255,0.12)"
                  : "rgba(255,255,255,0.06)",
                borderRadius: 4,
                width: i === transcriptLines.length - 1 ? "60%" : "100%",
              }}
            />
          ))}
        </div>
      </div>

      {/* Bottom controls */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          padding: "16px 20px 28px",
          display: "flex",
          justifyContent: "center",
          gap: 16,
          alignItems: "center",
          background: "linear-gradient(to top, #111 60%, transparent)",
        }}
      >
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.08)",
            border: "1px solid #2a2a2a",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div style={{ width: 12, height: 12, borderRadius: 2, background: "rgba(255,255,255,0.5)" }} />
        </div>
        <div
          style={{
            width: 60,
            height: 60,
            borderRadius: "50%",
            background: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div style={{ width: 16, height: 16, borderRadius: 3, background: "#000" }} />
        </div>
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.08)",
            border: "1px solid #2a2a2a",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div style={{ width: 12, height: 12, borderRadius: "50%", border: "2px solid rgba(255,255,255,0.5)" }} />
        </div>
      </div>
    </div>
  );
}
