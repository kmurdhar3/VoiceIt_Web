"use client";

export default function MakeItYours() {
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
        {/* Left: Phone Mockup — Settings Screen */}
        <div
          style={{
            flexShrink: 0,
            width: "260px",
            height: "530px",
            background: "#0d0d0d",
            borderRadius: "44px",
            border: "6px solid #222",
            position: "relative",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            padding: "18px 0 22px",
            boxShadow: "0 0 0 1px #2a2a2a, 0 40px 80px rgba(0,0,0,0.9)",
          }}
        >
          {/* Status Bar */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "11px", color: "#fff", padding: "0 18px 10px" }}>
            <span style={{ fontWeight: 700, fontFamily: "'Figtree', sans-serif" }}>08:39</span>
            <div style={{ display: "flex", gap: "5px", alignItems: "center" }}>
              <svg width="6" height="6" viewBox="0 0 6 6" fill="white"><circle cx="3" cy="3" r="3"/></svg>
              <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                <path d="M7 2C8.8 2 10.4 2.7 11.6 3.8L13 2.4C11.5 1 9.3 0.2 7 0.2C4.7 0.2 2.5 1 1 2.4L2.4 3.8C3.6 2.7 5.2 2 7 2Z" fill="white" opacity="0.5"/>
                <path d="M7 4.5C8.1 4.5 9.1 4.9 9.9 5.7L11.2 4.4C10.1 3.4 8.6 2.8 7 2.8C5.4 2.8 3.9 3.4 2.8 4.4L4.1 5.7C4.9 4.9 5.9 4.5 7 4.5Z" fill="white" opacity="0.75"/>
                <circle cx="7" cy="8.5" r="1.5" fill="white"/>
              </svg>
              <svg width="22" height="11" viewBox="0 0 22 11" fill="none">
                <rect x="0.5" y="0.5" width="19" height="10" rx="3" stroke="white" strokeOpacity="0.35"/>
                <rect x="2" y="2" width="14" height="7" rx="1.5" fill="white"/>
                <path d="M21 3.5V7.5C21.8 7.2 22.4 6.7 22.4 5.5C22.4 4.3 21.8 3.8 21 3.5Z" fill="white" fillOpacity="0.4"/>
              </svg>
            </div>
          </div>

          {/* Header */}
          <div style={{ display: "flex", alignItems: "center", padding: "0 14px 14px", borderBottom: "1px solid #1a1a1a" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "auto" }}>
              <path d="M15 18l-6-6 6-6"/>
            </svg>
            <span style={{ flex: 1, textAlign: "center", fontSize: "13px", fontWeight: 600, color: "#fff", fontFamily: "'Figtree', sans-serif" }}>Settings</span>
            <div style={{ width: "16px" }} />
          </div>

          {/* Settings Content */}
          <div style={{ flex: 1, overflowY: "hidden", padding: "14px 14px 0" }}>
            {/* Language */}
            <div style={{ marginBottom: "16px" }}>
              <p style={{ fontSize: "11px", fontWeight: 700, color: "#fff", fontFamily: "'Figtree', sans-serif", marginBottom: "8px" }}>Language</p>
              <div style={{ background: "#1a1a1a", borderRadius: "8px", padding: "8px 12px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.75)", fontFamily: "'Figtree', sans-serif" }}>English</span>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 9l6 6 6-6"/>
                </svg>
              </div>
            </div>

            {/* Prompts */}
            <div>
              <p style={{ fontSize: "11px", fontWeight: 700, color: "#fff", fontFamily: "'Figtree', sans-serif", marginBottom: "4px" }}>Prompts</p>
              <p style={{ fontSize: "9px", color: "rgba(255,255,255,0.35)", fontFamily: "'Figtree', sans-serif", marginBottom: "10px" }}>Customize how your text is rewritten (max 200 characters each)</p>

              {/* Prompt 1 */}
              <div style={{ marginBottom: "10px" }}>
                <p style={{ fontSize: "9px", color: "rgba(255,255,255,0.5)", fontFamily: "'Figtree', sans-serif", marginBottom: "4px" }}>1. Professional</p>
                <div style={{ background: "#1a1a1a", borderRadius: "8px", padding: "8px 10px" }}>
                  <p style={{ fontSize: "10px", color: "rgba(255,255,255,0.7)", fontFamily: "'Figtree', sans-serif", lineHeight: 1.4, margin: "0 0 4px 0" }}>Rewrite this in a formal, professional tone suitable for business communication</p>
                  <p style={{ fontSize: "8px", color: "rgba(255,255,255,0.25)", fontFamily: "'Figtree', sans-serif", textAlign: "right" }}>79/200</p>
                </div>
              </div>

              {/* Prompt 2 */}
              <div style={{ marginBottom: "10px" }}>
                <p style={{ fontSize: "9px", color: "rgba(255,255,255,0.5)", fontFamily: "'Figtree', sans-serif", marginBottom: "4px" }}>2. Casual</p>
                <div style={{ background: "#1a1a1a", borderRadius: "8px", padding: "8px 10px" }}>
                  <p style={{ fontSize: "10px", color: "rgba(255,255,255,0.7)", fontFamily: "'Figtree', sans-serif", lineHeight: 1.4, margin: "0 0 4px 0" }}>Rewrite this in a friendly, conversational tone while keeping the meaning</p>
                  <p style={{ fontSize: "8px", color: "rgba(255,255,255,0.25)", fontFamily: "'Figtree', sans-serif", textAlign: "right" }}>73/200</p>
                </div>
              </div>

              {/* Prompt 3 */}
              <div>
                <p style={{ fontSize: "9px", color: "rgba(255,255,255,0.5)", fontFamily: "'Figtree', sans-serif", marginBottom: "4px" }}>3. Concise</p>
                <div style={{ background: "#1a1a1a", borderRadius: "8px", padding: "8px 10px" }}>
                  <p style={{ fontSize: "10px", color: "rgba(255,255,255,0.7)", fontFamily: "'Figtree', sans-serif", lineHeight: 1.4, margin: "0 0 4px 0" }}>Make this shorter and more direct while preserving the key message</p>
                  <p style={{ fontSize: "8px", color: "rgba(255,255,255,0.25)", fontFamily: "'Figtree', sans-serif", textAlign: "right" }}>66/200</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Text */}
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
            Make It Yours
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
            Customize the AI prompts to create exactly the tone you need.
            Whether it&apos;s for work, social media, or personal notes—tailor Voicit to
            match your style.
          </p>
        </div>
      </div>
    </section>
  );
}
