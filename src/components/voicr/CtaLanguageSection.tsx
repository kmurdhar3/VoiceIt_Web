"use client";

const languages = [
  "English", "Español", "Français", "Deutsch", "Italiano", "Português",
  "Nederlands", "Polski", "Русский", "Українська", "日本語", "한국어", "中文",
  "العربية", "हिंदी", "Türkçe", "Tiếng Việt", "Īnụ", "Bahasa Indonesia",
  "Svenska", "Dansk", "Norsk", "Suomi", "Čeština", "Română", "Magyar",
  "Ελληνικά", "עברית",
];

export default function CtaLanguageSection() {
  return (
    <section
      style={{
        background: "#000",
        padding: "120px 6vw 0",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
      }}
    >
      {/* CTA Block */}
      <h2
        style={{
          fontSize: "clamp(40px, 6vw, 72px)",
          fontWeight: 900,
          color: "#fff",
          letterSpacing: "-2px",
          lineHeight: 1.05,
          marginBottom: "20px",
          fontFamily: "'Figtree', sans-serif",
        }}
      >
        Stop Typing. Start Speaking.
      </h2>

      <p
        style={{
          fontSize: "17px",
          fontWeight: 400,
          color: "rgba(255,255,255,0.45)",
          lineHeight: 1.65,
          maxWidth: "480px",
          marginBottom: "40px",
          fontFamily: "'Figtree', sans-serif",
        }}
      >
        Join thousands who&apos;ve discovered the fastest way to capture and perfect
        their thoughts.
      </p>

      {/* CTA Buttons */}
      <div
        style={{
          display: "flex",
          gap: "14px",
          flexWrap: "wrap",
          justifyContent: "center",
          marginBottom: "100px",
        }}
      >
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
            fontSize: "15px",
            fontWeight: 700,
            letterSpacing: "-0.2px",
            cursor: "pointer",
            fontFamily: "'Figtree', sans-serif",
            transition: "transform 200ms ease, background 200ms ease, box-shadow 200ms ease",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.03)";
            (e.currentTarget as HTMLButtonElement).style.background = "#f0f0f0";
            (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 8px 32px rgba(255,255,255,0.15)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)";
            (e.currentTarget as HTMLButtonElement).style.background = "#fff";
            (e.currentTarget as HTMLButtonElement).style.boxShadow = "none";
          }}
          onMouseDown={(e) => {
            (e.currentTarget as HTMLButtonElement).style.transform = "scale(0.97)";
          }}
          onMouseUp={(e) => {
            (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.03)";
          }}
        >
          <svg width="19" height="22" viewBox="0 0 19 22" fill="#000">
            <path d="M15.769 11.512c-.015-2.445 2.001-3.63 2.093-3.69-1.141-1.665-2.914-1.892-3.545-1.914-1.504-.154-2.949.894-3.713.894-.778 0-1.965-.876-3.234-.85C5.672 5.98 4.01 6.994 3.1 8.56 1.223 11.738 2.6 16.462 4.41 19.056c.905 1.297 1.978 2.748 3.378 2.696 1.36-.056 1.872-.87 3.513-.87 1.628 0 2.1.87 3.524.842 1.462-.025 2.382-1.305 3.272-2.61a12.51 12.51 0 0 0 1.49-3.025c-.032-.014-2.853-1.09-2.869-3.577zM13.27 3.906C14.023 3.003 14.543 1.749 14.4.474c-1.065.046-2.369.716-3.14 1.6-.682.775-1.29 2.03-1.13 3.224 1.19.09 2.406-.609 3.14-1.392z"/>
          </svg>
          Download on App Store
        </button>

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
            fontSize: "15px",
            fontWeight: 700,
            letterSpacing: "-0.2px",
            cursor: "pointer",
            fontFamily: "'Figtree', sans-serif",
            transition: "transform 200ms ease, background 200ms ease, box-shadow 200ms ease",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.03)";
            (e.currentTarget as HTMLButtonElement).style.background = "#f0f0f0";
            (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 8px 32px rgba(255,255,255,0.15)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)";
            (e.currentTarget as HTMLButtonElement).style.background = "#fff";
            (e.currentTarget as HTMLButtonElement).style.boxShadow = "none";
          }}
          onMouseDown={(e) => {
            (e.currentTarget as HTMLButtonElement).style.transform = "scale(0.97)";
          }}
          onMouseUp={(e) => {
            (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.03)";
          }}
        >
          <svg width="18" height="20" viewBox="0 0 18 20" fill="none">
            <path d="M1.5 0.5L10.5 9.5L1.5 18.5C0.9 18.1 0.5 17.4 0.5 16.6V2.4C0.5 1.6 0.9 0.9 1.5 0.5Z" fill="#4285F4"/>
            <path d="M14.5 7L11.5 9.5L14.5 12.5L17 11C17.6 10.6 18 10 18 9.5C18 9 17.6 8.4 17 8L14.5 7Z" fill="#FBBC05"/>
            <path d="M10.5 9.5L1.5 0.5C2.1 0.1 2.9 0.2 3.6 0.6L13.5 6L10.5 9.5Z" fill="#34A853"/>
            <path d="M10.5 9.5L13.5 13L3.6 18.4C2.9 18.8 2.1 18.9 1.5 18.5L10.5 9.5Z" fill="#EA4335"/>
          </svg>
          Get it on Google Play
        </button>
      </div>

      {/* Divider */}
      <div
        style={{
          width: "100%",
          maxWidth: 1280,
          height: "1px",
          background: "#1f1f1f",
          marginBottom: "60px",
        }}
      />

      {/* Language Section */}
      <div style={{ width: "100%", maxWidth: 1280, paddingBottom: "60px" }}>
        <p
          style={{
            fontSize: "11px",
            fontWeight: 600,
            color: "rgba(255,255,255,0.3)",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            marginBottom: "28px",
            fontFamily: "'Figtree', sans-serif",
          }}
        >
          Available in
        </p>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "8px 0",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {languages.map((lang, i) => (
            <span key={lang} style={{ display: "flex", alignItems: "center" }}>
              <a
                href="#"
                style={{
                  color: i === 0 ? "#fff" : "rgba(255,255,255,0.35)",
                  fontSize: "13px",
                  fontWeight: i === 0 ? 600 : 400,
                  letterSpacing: "0.3px",
                  textDecoration: "none",
                  padding: "4px 16px",
                  fontFamily: "'Figtree', sans-serif",
                  transition: "color 150ms",
                  whiteSpace: "nowrap",
                }}
                onMouseEnter={(e) =>
                  ((e.target as HTMLElement).style.color = "rgba(255,255,255,0.8)")
                }
                onMouseLeave={(e) =>
                  ((e.target as HTMLElement).style.color = i === 0 ? "#fff" : "rgba(255,255,255,0.35)")
                }
              >
                {lang}
              </a>
              {i < languages.length - 1 && (
                <span
                  style={{
                    display: "inline-block",
                    width: "1px",
                    height: "12px",
                    background: "#1f1f1f",
                    flexShrink: 0,
                  }}
                />
              )}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
