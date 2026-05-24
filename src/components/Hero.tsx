"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const seq = (delay: number) => ({
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1], delay },
  },
});

export default function Hero() {
  const scrollToWork = () => {
    const el = document.getElementById("work");
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      style={{
        background: "var(--ivory)",
        paddingTop: "80px",
        paddingBottom: "80px",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
      }}
    >
      <div className="w-full px-6 md:px-10 lg:px-16" style={{ maxWidth: "1320px", margin: "0 auto" }}>
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center" style={{ gap: "0 0" }}>

          {/* ── LEFT: 7 cols ── */}
          <div className="lg:col-span-7 flex flex-col justify-center lg:pr-20 order-2 lg:order-1" style={{ paddingTop: "24px" }}>

            {/* Identity strip — updated */}
            <motion.div variants={seq(0.05)} initial="hidden" animate="show" style={{ marginBottom: "28px" }}>
              <span style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.62rem",
                letterSpacing: "0.28em",
                textTransform: "uppercase",
                color: "#B09A6B",
                fontWeight: 400,
              }}>
                Founder&nbsp;&nbsp;•&nbsp;&nbsp;Systems&nbsp;&nbsp;•&nbsp;&nbsp;Software
              </span>
            </motion.div>

            {/* Headline — two-line with gold italic third line */}
            <motion.h1
              variants={seq(0.15)}
              initial="hidden"
              animate="show"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 300,
                fontSize: "clamp(2.6rem, 5vw, 4.6rem)",
                lineHeight: 1.1,
                color: "var(--charcoal)",
                letterSpacing: "-0.01em",
                marginBottom: "20px",
              }}
            >
              Biology taught me complexity.
              <br />
              Software taught me systems.
            </motion.h1>

            {/* Gold accent line */}
            <motion.p
              variants={seq(0.22)}
              initial="hidden"
              animate="show"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 300,
                fontStyle: "italic",
                fontSize: "clamp(1.2rem, 2vw, 1.55rem)",
                color: "#B09A6B",
                lineHeight: 1.4,
                marginBottom: "30px",
                letterSpacing: "0.01em",
              }}
            >
              I build where both meet.
            </motion.p>

            {/* Supporting copy — exact supplied text */}
            <motion.p
              variants={seq(0.30)}
              initial="hidden"
              animate="show"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 300,
                fontSize: "0.97rem",
                lineHeight: 1.82,
                color: "#4A4642",
                maxWidth: "460px",
                marginBottom: "40px",
              }}
            >
              Satyam Tiwari is a biotech student and independent builder creating products across software, healthcare, and venture ecosystems, guided by systems thinking and a preference for work that is useful, enduring, and human.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={seq(0.38)}
              initial="hidden"
              animate="show"
              style={{ display: "flex", alignItems: "center", gap: "28px", flexWrap: "wrap" }}
            >
              <button
                onClick={scrollToWork}
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.65rem",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  fontWeight: 400,
                  color: "var(--ivory)",
                  background: "var(--charcoal)",
                  border: "none",
                  cursor: "pointer",
                  padding: "14px 28px",
                  borderRadius: "2px",
                  transition: "background 0.25s ease, transform 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#B09A6B";
                  e.currentTarget.style.transform = "translateY(-1px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "var(--charcoal)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                View Work
              </button>

              <a
                href="mailto:satyamversetiwari@gmail.com"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.65rem",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  fontWeight: 400,
                  color: "var(--charcoal)",
                  textDecoration: "none",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  transition: "color 0.22s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "#B09A6B";
                  const line = e.currentTarget.querySelector(".cta-line") as HTMLElement;
                  if (line) line.style.width = "36px";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "var(--charcoal)";
                  const line = e.currentTarget.querySelector(".cta-line") as HTMLElement;
                  if (line) line.style.width = "20px";
                }}
              >
                Start Conversation
                <span className="cta-line" style={{ display: "block", width: "20px", height: "1px", background: "#B09A6B", transition: "width 0.25s ease", flexShrink: 0 }} />
              </a>
            </motion.div>
          </div>

          {/* ── RIGHT: 5 cols ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.22 }}
            className="lg:col-span-5 relative flex justify-center lg:justify-end order-1 lg:order-2"
            style={{ marginBottom: "32px" }}
          >
            <div style={{ position: "relative", width: "100%", maxWidth: "460px" }}>
              <div style={{ position: "relative", aspectRatio: "4/5", overflow: "hidden", borderRadius: "1px" }}>
                <Image
                  src="/assets/founder/founderprofile.webp"
                  alt="Satyam Tiwari, Founder"
                  fill
                  priority
                  style={{ objectFit: "cover", objectPosition: "center top" }}
                />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, transparent 55%, rgba(28,26,24,0.08) 100%)" }} />
              </div>

              <motion.div
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.72, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  position: "absolute",
                  bottom: "-18px",
                  left: "-20px",
                  background: "var(--parchment)",
                  padding: "14px 18px",
                  borderLeft: "2px solid #B09A6B",
                  maxWidth: "220px",
                }}
              >
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.58rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#B09A6B", marginBottom: "5px" }}>
                  Currently Building
                </div>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem", fontWeight: 400, color: "var(--charcoal)", lineHeight: 1.2 }}>
                  VaidLink
                </div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.7rem", color: "var(--muted)", marginTop: "3px", fontWeight: 300 }}>
                  Healthcare ERP ecosystem
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
