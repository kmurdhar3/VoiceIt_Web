"use client";

import GetPolishedVersions from "@/components/voicr/GetPolishedVersions";
import NotesLibrary from "@/components/voicr/NotesLibrary";
import NeverLoseAThought from "@/components/voicr/NeverLoseAThought";
import MakeItYours from "@/components/voicr/MakeItYours";
import CtaLanguageSection from "@/components/voicr/CtaLanguageSection";
import Footer from "@/components/voicr/Footer";

export default function Page() {
  return (
    <main
      style={{
        background: "#000",
        minHeight: "100vh",
        fontFamily: "'Figtree', sans-serif",
        color: "#fff",
      }}
    >
      {/* Nav */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: "20px 48px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "rgba(0,0,0,0.85)",
          backdropFilter: "blur(8px)",
        }}
      >
        <span style={{ fontWeight: 900, fontSize: "20px", letterSpacing: "-0.5px" }}>
          Voicit
        </span>
        <button
          style={{
            background: "#fff",
            color: "#000",
            border: "none",
            borderRadius: "50px",
            padding: "10px 24px",
            fontWeight: 700,
            fontSize: "14px",
            cursor: "pointer",
            fontFamily: "'Figtree', sans-serif",
          }}
        >
          Download
        </button>
      </nav>

      {/* Hero */}
      <section
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "120px 6vw 80px",
          gap: "80px",
          maxWidth: "1280px",
          margin: "0 auto",
        }}
      >
        {/* Phone Mockup */}
        <div
          style={{
            flexShrink: 0,
            width: "290px",
            height: "590px",
            background: "#111",
            borderRadius: "48px",
            border: "8px solid #222",
            position: "relative",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "20px 16px 24px",
            boxShadow: "0 0 0 1px #333, 0 40px 80px rgba(0,0,0,0.8)",
          }}
        >
          {/* Status Bar */}
          <div style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "12px", color: "#fff", padding: "0 4px" }}>
            <span style={{ fontWeight: 700 }}>08:39</span>
            <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
              <svg width="15" height="11" viewBox="0 0 15 11" fill="none">
                <rect x="0" y="3" width="2.5" height="8" rx="1" fill="white" opacity="0.4"/>
                <rect x="3.5" y="2" width="2.5" height="9" rx="1" fill="white" opacity="0.6"/>
                <rect x="7" y="0" width="2.5" height="11" rx="1" fill="white" opacity="0.8"/>
                <rect x="10.5" y="0" width="2.5" height="11" rx="1" fill="white"/>
              </svg>
              <svg width="16" height="12" viewBox="0 0 16 12" fill="white">
                <path d="M8 2.5C10.2 2.5 12.2 3.4 13.6 4.9L15 3.5C13.2 1.8 10.7 0.8 8 0.8C5.3 0.8 2.8 1.8 1 3.5L2.4 4.9C3.8 3.4 5.8 2.5 8 2.5Z" opacity="0.5"/>
                <path d="M8 5C9.5 5 10.9 5.6 11.9 6.6L13.3 5.2C11.9 3.8 9.9 3 8 3C6.1 3 4.1 3.8 2.7 5.2L4.1 6.6C5.1 5.6 6.5 5 8 5Z" opacity="0.75"/>
                <circle cx="8" cy="9.5" r="1.8" fill="white"/>
              </svg>
              <svg width="25" height="12" viewBox="0 0 25 12" fill="none">
                <rect x="0.5" y="0.5" width="21" height="11" rx="3.5" stroke="white" strokeOpacity="0.35"/>
                <rect x="2" y="2" width="16" height="8" rx="2" fill="white"/>
                <path d="M23 4.5V7.5C23.8 7.2 24.5 6.5 24.5 6C24.5 5.5 23.8 4.8 23 4.5Z" fill="white" fillOpacity="0.4"/>
              </svg>
            </div>
          </div>

          {/* Top Icons Row */}
          <div style={{ width: "100%", display: "flex", justifyContent: "space-between", padding: "8px 8px 0" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "4px" }}>
              <div style={{ position: "relative" }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
                  <path d="M3 3v5h5"/>
                  <path d="M12 7v5l4 2"/>
                </svg>
                <div style={{ position: "absolute", top: "-4px", right: "-7px", background: "#fff", color: "#000", borderRadius: "50%", width: "14px", height: "14px", fontSize: "8px", fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Figtree', sans-serif" }}>22</div>
              </div>
              <span style={{ fontSize: "9px", color: "rgba(255,255,255,0.45)", fontFamily: "'Figtree', sans-serif" }}>History</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "4px" }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/>
                <circle cx="12" cy="12" r="3"/>
              </svg>
              <span style={{ fontSize: "9px", color: "rgba(255,255,255,0.45)", fontFamily: "'Figtree', sans-serif" }}>Settings</span>
            </div>
          </div>

          {/* Mic Area */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "16px", flex: 1, justifyContent: "center" }}>
            <div style={{ width: "88px", height: "88px", borderRadius: "50%", border: "2px solid rgba(255,255,255,0.85)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/>
                <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
                <line x1="12" y1="19" x2="12" y2="22"/>
              </svg>
            </div>
            <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.4)", fontFamily: "'Figtree', sans-serif" }}>Tap to record</span>
          </div>

          {/* Bottom Notes */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "4px" }}>
            <div style={{ position: "relative" }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
                <line x1="16" y1="13" x2="8" y2="13"/>
                <line x1="16" y1="17" x2="8" y2="17"/>
                <polyline points="10 9 9 9 8 9"/>
              </svg>
              <div style={{ position: "absolute", top: "-4px", right: "-7px", background: "#fff", color: "#000", borderRadius: "50%", width: "14px", height: "14px", fontSize: "8px", fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Figtree', sans-serif" }}>11</div>
            </div>
            <span style={{ fontSize: "9px", color: "rgba(255,255,255,0.45)", fontFamily: "'Figtree', sans-serif" }}>Notes</span>
          </div>
        </div>

        {/* Right Text */}
        <div style={{ display: "flex", flexDirection: "column", gap: "32px", maxWidth: "520px" }}>
          <h1 style={{ fontSize: "80px", fontWeight: 900, lineHeight: 1.05, letterSpacing: "-2px" }}>
            Speak It.
            <br />
            Perfect It.
            <br />
            <span style={{ color: "#4a4a4a" }}>Share It.</span>
          </h1>

          <p style={{ fontSize: "17px", fontWeight: 400, color: "rgba(255,255,255,0.45)", lineHeight: 1.65, maxWidth: "400px" }}>
            The productivity boost in one app. Speak your thoughts, get polished versions instantly, choose your favorite, post it, send as message or just save as note.
          </p>

          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
            {/* App Store */}
            <button
              className="cta-btn"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                background: "#fff",
                color: "#000",
                border: "none",
                borderRadius: "50px",
                padding: "14px 28px",
                fontSize: "16px",
                fontWeight: 700,
                cursor: "pointer",
                fontFamily: "'Figtree', sans-serif",
              }}
            >
              <svg width="19" height="22" viewBox="0 0 19 22" fill="#000">
                <path d="M15.769 11.512c-.015-2.445 2.001-3.63 2.093-3.69-1.141-1.665-2.914-1.892-3.545-1.914-1.504-.154-2.949.894-3.713.894-.778 0-1.965-.876-3.234-.85C5.672 5.98 4.01 6.994 3.1 8.56 1.223 11.738 2.6 16.462 4.41 19.056c.905 1.297 1.978 2.748 3.378 2.696 1.36-.056 1.872-.87 3.513-.87 1.628 0 2.1.87 3.524.842 1.462-.025 2.382-1.305 3.272-2.61a12.51 12.51 0 0 0 1.49-3.025c-.032-.014-2.853-1.09-2.869-3.577zM13.27 3.906C14.023 3.003 14.543 1.749 14.4.474c-1.065.046-2.369.716-3.14 1.6-.682.775-1.29 2.03-1.13 3.224 1.19.09 2.406-.609 3.14-1.392z"/>
              </svg>
              App Store
            </button>

            {/* Google Play */}
            <button
              className="cta-btn"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                background: "#fff",
                color: "#000",
                border: "none",
                borderRadius: "50px",
                padding: "14px 28px",
                fontSize: "16px",
                fontWeight: 700,
                cursor: "pointer",
                fontFamily: "'Figtree', sans-serif",
              }}
            >
              <svg width="18" height="20" viewBox="0 0 18 20" fill="none">
                <path d="M1.5 0.5L10.5 9.5L1.5 18.5C0.9 18.1 0.5 17.4 0.5 16.6V2.4C0.5 1.6 0.9 0.9 1.5 0.5Z" fill="#4285F4"/>
                <path d="M14.5 7L11.5 9.5L14.5 12.5L17 11C17.6 10.6 18 10 18 9.5C18 9 17.6 8.4 17 8L14.5 7Z" fill="#FBBC05"/>
                <path d="M10.5 9.5L1.5 0.5C2.1 0.1 2.9 0.2 3.6 0.6L13.5 6L10.5 9.5Z" fill="#34A853"/>
                <path d="M10.5 9.5L13.5 13L3.6 18.4C2.9 18.8 2.1 18.9 1.5 18.5L10.5 9.5Z" fill="#EA4335"/>
              </svg>
              Google Play
            </button>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section
        style={{
          background: "#000",
          padding: "100px 6vw",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Section Header */}
        <div style={{ textAlign: "center", marginBottom: "80px" }}>
          <h2
            style={{
              fontSize: "48px",
              fontWeight: 800,
              letterSpacing: "-1px",
              color: "#fff",
              marginBottom: "16px",
              fontFamily: "'Figtree', sans-serif",
            }}
          >
            How It Works
          </h2>
          <p
            style={{
              fontSize: "17px",
              fontWeight: 400,
              color: "rgba(255,255,255,0.45)",
              lineHeight: 1.6,
              maxWidth: "520px",
              margin: "0 auto",
              fontFamily: "'Figtree', sans-serif",
            }}
          >
            Speak your mind, and let AI transform your thoughts into perfectly crafted text in seconds.
          </p>
        </div>

        {/* Step 1: Just Speak */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "80px",
            maxWidth: "1100px",
            width: "100%",
          }}
        >
          {/* Left: Text */}
          <div style={{ flex: 1, maxWidth: "420px", textAlign: "center" }}>
            <h3
              style={{
                fontSize: "36px",
                fontWeight: 800,
                color: "#fff",
                marginBottom: "20px",
                letterSpacing: "-0.5px",
                fontFamily: "'Figtree', sans-serif",
              }}
            >
              Just Speak
            </h3>
            <p
              style={{
                fontSize: "17px",
                fontWeight: 400,
                color: "rgba(255,255,255,0.45)",
                lineHeight: 1.7,
                fontFamily: "'Figtree', sans-serif",
              }}
            >
              Tap the mic and share whatever's on your mind. No keyboards, no typing—just your voice. Perfect for quick notes, social posts, or capturing brilliant ideas before they slip away.
            </p>
          </div>

          {/* Right: Phone Mockup */}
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
              alignItems: "center",
              justifyContent: "space-between",
              padding: "18px 14px 22px",
              boxShadow: "0 0 0 1px #2a2a2a, 0 40px 80px rgba(0,0,0,0.9)",
            }}
          >
            {/* Status Bar */}
            <div style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "11px", color: "#fff", padding: "0 4px" }}>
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

            {/* Top Icons */}
            <div style={{ width: "100%", display: "flex", justifyContent: "space-between", padding: "6px 6px 0" }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "3px" }}>
                <div style={{ position: "relative" }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
                    <path d="M3 3v5h5"/>
                    <path d="M12 7v5l4 2"/>
                  </svg>
                  <div style={{ position: "absolute", top: "-4px", right: "-7px", background: "#fff", color: "#000", borderRadius: "50%", width: "13px", height: "13px", fontSize: "7px", fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Figtree', sans-serif" }}>22</div>
                </div>
                <span style={{ fontSize: "8px", color: "rgba(255,255,255,0.45)", fontFamily: "'Figtree', sans-serif" }}>History</span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "3px" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/>
                  <circle cx="12" cy="12" r="3"/>
                </svg>
                <span style={{ fontSize: "8px", color: "rgba(255,255,255,0.45)", fontFamily: "'Figtree', sans-serif" }}>Settings</span>
              </div>
            </div>

            {/* Mic Area */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "14px", flex: 1, justifyContent: "center" }}>
              <div style={{ width: "80px", height: "80px", borderRadius: "50%", border: "2px solid rgba(255,255,255,0.9)", display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(255,255,255,0.05)" }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/>
                  <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
                  <line x1="12" y1="19" x2="12" y2="22"/>
                </svg>
              </div>
              <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.4)", fontFamily: "'Figtree', sans-serif" }}>Tap to record</span>
            </div>

            {/* Bottom Notes */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "3px" }}>
              <div style={{ position: "relative" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                  <polyline points="14 2 14 8 20 8"/>
                  <line x1="16" y1="13" x2="8" y2="13"/>
                  <line x1="16" y1="17" x2="8" y2="17"/>
                  <polyline points="10 9 9 9 8 9"/>
                </svg>
                <div style={{ position: "absolute", top: "-4px", right: "-7px", background: "#fff", color: "#000", borderRadius: "50%", width: "13px", height: "13px", fontSize: "7px", fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Figtree', sans-serif" }}>11</div>
              </div>
              <span style={{ fontSize: "8px", color: "rgba(255,255,255,0.45)", fontFamily: "'Figtree', sans-serif" }}>Notes</span>
            </div>
          </div>
        </div>
      </section>

      {/* Get Polished Versions */}
      <GetPolishedVersions />

      {/* Your Notes Library */}
      <NotesLibrary />

      {/* Never Lose a Thought */}
      <NeverLoseAThought />

      {/* Make It Yours */}
      <MakeItYours />

      {/* CTA + Language Section */}
      <CtaLanguageSection />

      {/* Footer */}
      <Footer />
    </main>
  );
}
