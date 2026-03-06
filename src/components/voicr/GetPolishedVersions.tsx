"use client";

export default function GetPolishedVersions() {
  return (
    <section
      style={{
        background: "#000",
        padding: "100px 6vw",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderTop: "1px solid #1f1f1f",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "80px",
          maxWidth: "1100px",
          width: "100%",
        }}
      >
        {/* Left: Text */}
        <div style={{ flex: 1, maxWidth: "480px" }}>
          <h2
            style={{
              fontSize: "clamp(36px, 4vw, 42px)",
              fontWeight: 800,
              color: "#fff",
              lineHeight: 1.1,
              letterSpacing: "-1px",
              marginBottom: "24px",
              fontFamily: "'Figtree', sans-serif",
            }}
          >
            Share or Save
          </h2>
          <p
            style={{
              fontSize: "17px",
              fontWeight: 400,
              color: "rgba(255,255,255,0.45)",
              lineHeight: 1.7,
              fontFamily: "'Figtree', sans-serif",
              maxWidth: "420px",
            }}
          >
            Copy to clipboard, share to any app, or save as notes for later. Your
            polished text is ready to go wherever you need it.
          </p>
        </div>

        {/* Right: Phone Mockup — Results Screen */}
        <div
          style={{
            flexShrink: 0,
            width: "280px",
            height: "560px",
            background: "#111",
            borderRadius: "44px",
            border: "7px solid #222",
            position: "relative",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            boxShadow: "0 0 0 1px #2a2a2a, 0 40px 80px rgba(0,0,0,0.9)",
          }}
        >
          {/* Status Bar */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "14px 20px 8px",
              fontSize: "12px",
              color: "#fff",
              flexShrink: 0,
            }}
          >
            <span style={{ fontWeight: 700, fontFamily: "'Figtree', sans-serif" }}>08:40</span>
            <div style={{ display: "flex", gap: "5px", alignItems: "center" }}>
              {/* Signal dots */}
              <svg width="6" height="6" viewBox="0 0 6 6" fill="white"><circle cx="3" cy="3" r="3" /></svg>
              <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                <path d="M7 2C8.8 2 10.4 2.7 11.6 3.8L13 2.4C11.5 1 9.3 0.2 7 0.2C4.7 0.2 2.5 1 1 2.4L2.4 3.8C3.6 2.7 5.2 2 7 2Z" fill="white" opacity="0.5" />
                <path d="M7 4.5C8.1 4.5 9.1 4.9 9.9 5.7L11.2 4.4C10.1 3.4 8.6 2.8 7 2.8C5.4 2.8 3.9 3.4 2.8 4.4L4.1 5.7C4.9 4.9 5.9 4.5 7 4.5Z" fill="white" opacity="0.75" />
                <circle cx="7" cy="8.5" r="1.5" fill="white" />
              </svg>
              <svg width="22" height="11" viewBox="0 0 22 11" fill="none">
                <rect x="0.5" y="0.5" width="19" height="10" rx="3" stroke="white" strokeOpacity="0.35" />
                <rect x="2" y="2" width="14" height="7" rx="1.5" fill="white" />
              </svg>
            </div>
          </div>

          {/* Screen Title */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "4px 16px 12px",
              flexShrink: 0,
              position: "relative",
            }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="rgba(255,255,255,0.7)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ position: "absolute", left: "16px" }}
            >
              <path d="M19 12H5M12 5l-7 7 7 7" />
            </svg>
            <span
              style={{
                flex: 1,
                textAlign: "center",
                fontWeight: 700,
                fontSize: "15px",
                color: "#fff",
                fontFamily: "'Figtree', sans-serif",
              }}
            >
              Results
            </span>
          </div>

          {/* Scrollable Cards */}
          <div
            style={{
              flex: 1,
              overflowY: "auto",
              padding: "0 12px 16px",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              scrollbarWidth: "none",
            }}
          >
            {/* Original Card */}
            <div
              style={{
                background: "#1c1c1e",
                borderRadius: "14px",
                padding: "14px",
              }}
            >
              <p
                style={{
                  fontSize: "10px",
                  fontWeight: 600,
                  color: "rgba(255,255,255,0.5)",
                  marginBottom: "8px",
                  fontFamily: "'Figtree', sans-serif",
                  letterSpacing: "0.02em",
                }}
              >
                Original
              </p>
              <p
                style={{
                  fontSize: "11px",
                  color: "rgba(255,255,255,0.85)",
                  lineHeight: 1.6,
                  fontFamily: "'Figtree', sans-serif",
                }}
              >
                Hey um so I just had a meeting with Sarah and she mentioned that we need to push the deadline back by like two weeks because the design team isn&apos;t ready yet and also we need to coordinate with marketing before we launch
              </p>
              <div style={{ display: "flex", gap: "6px", marginTop: "10px" }}>
                {["Copy", "Share", "Save"].map((label) => (
                  <button
                    key={label}
                    style={{
                      background: "#2c2c2e",
                      border: "none",
                      borderRadius: "8px",
                      padding: "5px 9px",
                      fontSize: "9px",
                      color: "rgba(255,255,255,0.7)",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: "4px",
                      fontFamily: "'Figtree', sans-serif",
                      fontWeight: 600,
                    }}
                  >
                    {label === "Copy" && (
                      <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="9" y="9" width="13" height="13" rx="2" ry="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                      </svg>
                    )}
                    {label === "Share" && (
                      <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><line x1="8.59" y1="13.51" x2="15.42" y2="17.49" /><line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                      </svg>
                    )}
                    {label === "Save" && (
                      <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" /><polyline points="17 21 17 13 7 13 7 21" /><polyline points="7 3 7 8 15 8" />
                      </svg>
                    )}
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Professional Card */}
            <div
              style={{
                background: "#1c1c1e",
                borderRadius: "14px",
                padding: "14px",
              }}
            >
              <p
                style={{
                  fontSize: "10px",
                  fontWeight: 600,
                  color: "rgba(255,255,255,0.5)",
                  marginBottom: "8px",
                  fontFamily: "'Figtree', sans-serif",
                  letterSpacing: "0.02em",
                }}
              >
                Professional
              </p>
              <p
                style={{
                  fontSize: "11px",
                  color: "rgba(255,255,255,0.85)",
                  lineHeight: 1.6,
                  fontFamily: "'Figtree', sans-serif",
                }}
              >
                Following my meeting with Sarah, I wanted to confirm that we need to extend the deadline by two weeks. The design team requires additional time to complete their work, and we must coordinate with the marketing department prior to launch.
              </p>
              <div style={{ display: "flex", gap: "6px", marginTop: "10px" }}>
                {["Copy", "Share", "Save"].map((label) => (
                  <button
                    key={label}
                    style={{
                      background: "#2c2c2e",
                      border: "none",
                      borderRadius: "8px",
                      padding: "5px 9px",
                      fontSize: "9px",
                      color: "rgba(255,255,255,0.7)",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: "4px",
                      fontFamily: "'Figtree', sans-serif",
                      fontWeight: 600,
                    }}
                  >
                    {label === "Copy" && (
                      <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="9" y="9" width="13" height="13" rx="2" ry="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                      </svg>
                    )}
                    {label === "Share" && (
                      <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><line x1="8.59" y1="13.51" x2="15.42" y2="17.49" /><line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                      </svg>
                    )}
                    {label === "Save" && (
                      <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" /><polyline points="17 21 17 13 7 13 7 21" /><polyline points="7 3 7 8 15 8" />
                      </svg>
                    )}
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Casual Card */}
            <div
              style={{
                background: "#1c1c1e",
                borderRadius: "14px",
                padding: "14px",
              }}
            >
              <p
                style={{
                  fontSize: "10px",
                  fontWeight: 600,
                  color: "rgba(255,255,255,0.5)",
                  marginBottom: "8px",
                  fontFamily: "'Figtree', sans-serif",
                  letterSpacing: "0.02em",
                }}
              >
                Casual
              </p>
              <p
                style={{
                  fontSize: "11px",
                  color: "rgba(255,255,255,0.85)",
                  lineHeight: 1.6,
                  fontFamily: "'Figtree', sans-serif",
                }}
              >
                Just met with Sarah! Heads up — we&apos;re pushing the deadline back two weeks since the design team needs more time, and we&apos;ve got to sync up with marketing before launch.
              </p>
              <div style={{ display: "flex", gap: "6px", marginTop: "10px" }}>
                {["Copy", "Share", "Save"].map((label) => (
                  <button
                    key={label}
                    style={{
                      background: "#2c2c2e",
                      border: "none",
                      borderRadius: "8px",
                      padding: "5px 9px",
                      fontSize: "9px",
                      color: "rgba(255,255,255,0.7)",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: "4px",
                      fontFamily: "'Figtree', sans-serif",
                      fontWeight: 600,
                    }}
                  >
                    {label === "Copy" && (
                      <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="9" y="9" width="13" height="13" rx="2" ry="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                      </svg>
                    )}
                    {label === "Share" && (
                      <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><line x1="8.59" y1="13.51" x2="15.42" y2="17.49" /><line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                      </svg>
                    )}
                    {label === "Save" && (
                      <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" /><polyline points="17 21 17 13 7 13 7 21" /><polyline points="7 3 7 8 15 8" />
                      </svg>
                    )}
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>


      </div>
    </section>
  );
}
