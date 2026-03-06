"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(0,0,0,0.85)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(12px)" : "none",
      }}
    >
      <div
        className="flex items-center justify-between"
        style={{ maxWidth: 1280, margin: "0 auto", padding: "20px 6vw" }}
      >
        {/* Wordmark */}
        <div className="flex items-center gap-2">
          <img
            src="/voicit-icon.png"
            alt="Voicit icon"
            style={{ width: 24, height: 24, objectFit: "contain" }}
          />
          <span
            style={{
              fontFamily: "'Figtree', sans-serif",
              fontWeight: 400,
              fontSize: 16,
              color: "#fff",
              letterSpacing: "0.5px",
            }}
          >
            Voicit
          </span>
        </div>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-8">
          {["Features", "How It Works", "Reviews"].map((link) => (
            <a
              key={link}
              href="#"
              style={{
                color: "#555555",
                fontSize: 13,
                fontWeight: 400,
                letterSpacing: "0.3px",
                textDecoration: "none",
                transition: "color 150ms",
              }}
              onMouseEnter={(e) =>
                ((e.target as HTMLElement).style.color = "#fff")
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLElement).style.color =
                  "rgba(255,255,255,0.5)")
              }
            >
              {link}
            </a>
          ))}
          <a
            href="#"
            style={{
              background: "#fff",
              color: "#000",
              borderRadius: 50,
              padding: "14px 28px",
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: "-0.2px",
              textDecoration: "none",
              transition: "transform 150ms, background 150ms, box-shadow 150ms",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.transform = "scale(1.03)";
              (e.currentTarget as HTMLElement).style.background = "#f0f0f0";
              (e.currentTarget as HTMLElement).style.boxShadow =
                "0 0 20px rgba(255,255,255,0.15)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.transform = "scale(1)";
              (e.currentTarget as HTMLElement).style.background = "#fff";
              (e.currentTarget as HTMLElement).style.boxShadow = "none";
            }}
          >
            Download
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-white"
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{ background: "none", border: "none", cursor: "pointer" }}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          style={{
            background: "rgba(0,0,0,0.95)",
            borderTop: "1px solid #1f1f1f",
            padding: "24px 6vw",
          }}
        >
          <div className="flex flex-col gap-5">
            {["Features", "How It Works", "Reviews"].map((link) => (
              <a
                key={link}
                href="#"
                style={{
                  color: "#555555",
                  fontSize: 13,
                  fontWeight: 400,
                  letterSpacing: "0.3px",
                  textDecoration: "none",
                }}
                onClick={() => setMobileOpen(false)}
              >
                {link}
              </a>
            ))}
            <a
              href="#"
              style={{
                background: "#fff",
                color: "#000",
                borderRadius: 50,
                padding: "14px 28px",
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: "-0.2px",
                textDecoration: "none",
                display: "inline-block",
                width: "fit-content",
              }}
            >
              Download
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
