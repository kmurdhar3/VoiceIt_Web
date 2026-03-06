"use client";

export default function NotesLibrary() {
  const notes = [
    {
      text: "Meeting with Sarah: deadline extended 2 weeks. Design team needs more time; must coordinate with marketing before launch.",
      date: "Feb 22, 2026 at 06:34",
    },
    {
      text: "Just discovered an amazing pasta recipe! Roast cherry tomatoes with garlic and olive oil for 20 minutes, toss with pasta and fresh basil – it's absolutely delicious! You've got to try this.",
      date: "Feb 22, 2026 at 03:29",
    },
    {
      text: "OMG Emma took her first steps today! Can't believe it – she just let go of the couch and walked about five steps before tumbling down. She looked so proud of herself! Cutest thing ever!",
      date: "Feb 22, 2026 at 00:24",
    },
  ];

  const yesterdayNotes = [
    {
      text: "Best creativity tip: take breaks when stuck. A simple walk can unlock your creative flow.",
      date: "Feb 21, 2026 at 05:19",
    },
  ];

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
        {/* Left: Phone Mockup — Notes Screen */}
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
            <span style={{ fontWeight: 700, fontFamily: "'Figtree', sans-serif" }}>08:40</span>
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
            <span style={{ flex: 1, textAlign: "center", fontSize: "13px", fontWeight: 600, color: "#fff", fontFamily: "'Figtree', sans-serif" }}>Notes</span>
            <div style={{ width: "16px" }} />
          </div>

          {/* Notes List */}
          <div style={{ flex: 1, overflowY: "hidden", padding: "12px 12px 0" }}>
            {/* Today Label */}
            <div style={{ fontSize: "10px", fontWeight: 600, color: "rgba(255,255,255,0.35)", fontFamily: "'Figtree', sans-serif", marginBottom: "8px", paddingLeft: "4px", letterSpacing: "0.5px" }}>
              Today
            </div>

            {notes.map((note, i) => (
              <div
                key={i}
                style={{
                  background: "#1a1a1a",
                  borderRadius: "10px",
                  padding: "10px 12px",
                  marginBottom: "6px",
                  position: "relative",
                }}
              >
                <p style={{ fontSize: "10px", color: "rgba(255,255,255,0.85)", fontFamily: "'Figtree', sans-serif", lineHeight: 1.5, margin: "0 0 6px 0", display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                  {note.text}
                </p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "9px", color: "rgba(255,255,255,0.3)", fontFamily: "'Figtree', sans-serif" }}>{note.date}</span>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
                  </svg>
                </div>
              </div>
            ))}

            {/* Yesterday Label */}
            <div style={{ fontSize: "10px", fontWeight: 600, color: "rgba(255,255,255,0.35)", fontFamily: "'Figtree', sans-serif", margin: "10px 0 8px", paddingLeft: "4px", letterSpacing: "0.5px" }}>
              Yesterday
            </div>
            {yesterdayNotes.map((note, i) => (
              <div
                key={i}
                style={{
                  background: "#1a1a1a",
                  borderRadius: "10px",
                  padding: "10px 12px",
                  marginBottom: "6px",
                }}
              >
                <p style={{ fontSize: "10px", color: "rgba(255,255,255,0.85)", fontFamily: "'Figtree', sans-serif", lineHeight: 1.5, margin: "0 0 6px 0" }}>
                  {note.text}
                </p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "9px", color: "rgba(255,255,255,0.3)", fontFamily: "'Figtree', sans-serif" }}>{note.date}</span>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
                  </svg>
                </div>
              </div>
            ))}

            {/* Last Week Label */}
            <div style={{ fontSize: "10px", fontWeight: 600, color: "rgba(255,255,255,0.35)", fontFamily: "'Figtree', sans-serif", margin: "10px 0 4px", paddingLeft: "4px", letterSpacing: "0.5px" }}>
              Last Week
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
            Your Notes Library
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
            All your saved notes in one place, organized and ready whenever you
            need them. Access your polished text anytime, anywhere.
          </p>
        </div>
      </div>
    </section>
  );
}
