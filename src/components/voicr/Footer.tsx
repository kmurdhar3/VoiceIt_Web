"use client";

export default function Footer() {
  const legalLinks = [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
  ];

  return (
    <footer
      style={{
        padding: "40px 6vw 40px",
        background: "#000",
        fontFamily: "'Figtree', sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 20,
        }}
      >
        {/* Wordmark */}
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <img
            src="/voicit-icon.png"
            alt="Voicit icon"
            style={{ width: 20, height: 20, objectFit: "contain" }}
          />
          <span
            style={{
              fontFamily: "'Figtree', sans-serif",
              fontWeight: 700,
              fontSize: 15,
              color: "#fff",
              letterSpacing: "0.3px",
            }}
          >
            Voicit
          </span>
        </div>

        {/* Legal links */}
        <nav
          style={{
            display: "flex",
            gap: "32px",
            justifyContent: "center",
          }}
        >
          {legalLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              style={{
                color: "rgba(255,255,255,0.35)",
                fontSize: 13,
                fontWeight: 500,
                textDecoration: "none",
                transition: "color 150ms",
              }}
              onMouseEnter={(e) =>
                ((e.target as HTMLElement).style.color = "rgba(255,255,255,0.7)")
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLElement).style.color = "rgba(255,255,255,0.35)")
              }
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Copyright */}
        <p
          style={{
            color: "rgba(255,255,255,0.2)",
            fontSize: 13,
            fontWeight: 400,
            margin: 0,
          }}
        >
          © {new Date().getFullYear()} Voicit. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
