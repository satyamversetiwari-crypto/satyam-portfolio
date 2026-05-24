"use client";

export default function Footer() {
  return (
    <footer
      style={{
        background: "#141210",
        padding: "20px 0",
        borderTop: "1px solid rgba(247,244,239,0.04)",
      }}
    >
      <div
        className="px-6 md:px-10 lg:px-16 mx-auto flex flex-col sm:flex-row items-center justify-between gap-3"
        style={{ maxWidth: "1320px" }}
      >
        <span
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.58rem",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "rgba(247,244,239,0.18)",
          }}
        >
          Satyam Tiwari, {new Date().getFullYear()}
        </span>

        <span
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "0.85rem",
            fontStyle: "italic",
            color: "rgba(247,244,239,0.15)",
          }}
        >
          Designed with intent. Built with care.
        </span>

        <span
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.56rem",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "rgba(247,244,239,0.14)",
          }}
        >
          All rights reserved
        </span>
      </div>
    </footer>
  );
}
