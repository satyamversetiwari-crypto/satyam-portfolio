"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.88, ease: [0.16, 1, 0.3, 1], delay } },
});

function Tag({ label }: { label: string }) {
  return (
    <span style={{
      fontFamily: "'DM Sans', sans-serif",
      fontSize: "0.6rem",
      letterSpacing: "0.14em",
      textTransform: "uppercase",
      color: "var(--charcoal)",
      background: "transparent",
      border: "1px solid var(--border-dark)",
      padding: "4px 12px",
      borderRadius: "100px",
      whiteSpace: "nowrap",
    }}>
      {label}
    </span>
  );
}

function ProjectCTA({ href, label, external }: { href: string; label: string; external?: boolean }) {
  const [hovered, setHovered] = useState(false);
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "inline-flex", alignItems: "center", gap: "10px",
        fontFamily: "'DM Sans', sans-serif", fontSize: "0.62rem",
        letterSpacing: "0.2em", textTransform: "uppercase",
        color: hovered ? "#B09A6B" : "var(--charcoal)",
        textDecoration: "none", transition: "color 0.22s ease", marginTop: "28px",
      }}
    >
      {label}
      <span style={{ display: "block", height: "1px", background: "#B09A6B", width: hovered ? "36px" : "20px", transition: "width 0.25s ease", flexShrink: 0 }} />
    </a>
  );
}

/* ── VAIDLINK ── */
function VaidLinkProject() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-8%" });
  const [imgHovered, setImgHovered] = useState(false);

  return (
    <div ref={ref} className="grid grid-cols-1 lg:grid-cols-12 items-center" style={{ gap: "0 0" }}>
      {/* Image — 7 cols, 5:4 ratio, no crop */}
      <motion.div
        variants={fadeUp(0)} initial="hidden" animate={inView ? "show" : "hidden"}
        className="lg:col-span-7"
        onMouseEnter={() => setImgHovered(true)} onMouseLeave={() => setImgHovered(false)}
        style={{ overflow: "hidden", borderRadius: "1px" }}
      >
        <div style={{ position: "relative", width: "100%", aspectRatio: "5/4", overflow: "hidden", background: "#F0EDE8" }}>
          <Image
            src="/assets/vaidlink/vaidlinkfirst.webp"
            alt="VaidLink Healthcare Platform"
            fill
            style={{
              objectFit: "contain", objectPosition: "center",
              transform: imgHovered ? "scale(1.02)" : "scale(1)",
              transition: "transform 0.65s cubic-bezier(0.16,1,0.3,1)",
            }}
          />
        </div>
      </motion.div>

      {/* Copy — 5 cols */}
      <motion.div
        variants={fadeUp(0.14)} initial="hidden" animate={inView ? "show" : "hidden"}
        className="lg:col-span-5 flex flex-col justify-center lg:pl-16"
        style={{ paddingTop: "32px" }}
      >
        <div style={{ marginBottom: "12px" }}>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.58rem", letterSpacing: "0.24em", textTransform: "uppercase", color: "#B09A6B" }}>
            Healthcare Infrastructure
          </span>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.56rem", letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--muted)", marginLeft: "14px", padding: "3px 9px", border: "1px solid var(--border)", borderRadius: "100px" }}>
            In Development
          </span>
        </div>

        <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem, 3.2vw, 2.8rem)", fontWeight: 400, color: "var(--charcoal)", lineHeight: 1.1, marginBottom: "8px" }}>
          VaidLink
        </h3>

        <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(1.05rem, 1.6vw, 1.25rem)", fontWeight: 300, fontStyle: "italic", color: "var(--muted)", lineHeight: 1.45, marginBottom: "22px" }}>
          Care should travel faster than complexity.
        </p>

        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.93rem", fontWeight: 300, color: "var(--muted)", lineHeight: 1.82, maxWidth: "380px", marginBottom: "16px" }}>
          VaidLink is a healthcare platform designed to make clinical access more coordinated, trusted, and continuous. Built around verified care networks and operational clarity, it connects patients, practitioners, and institutions through systems that reduce friction and improve care delivery.
        </p>

        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.88rem", fontWeight: 300, color: "var(--muted-light)", lineHeight: 1.8, maxWidth: "360px" }}>
          From consultation pathways to clinical workflows, the focus remains simple. Healthcare that feels connected, accountable, and closer to people.
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "22px" }}>
          {["Clinical Systems", "Healthcare Infrastructure", "Platform Design"].map((t) => <Tag key={t} label={t} />)}
        </div>
      </motion.div>
    </div>
  );
}

/* ── MEOW ── */
function MeowProject() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-8%" });

  return (
    <div ref={ref} className="grid grid-cols-1 lg:grid-cols-12 items-start" style={{ gap: "0 0" }}>
      {/* Copy — 5 cols, left */}
      <motion.div
        variants={fadeUp(0)} initial="hidden" animate={inView ? "show" : "hidden"}
        className="lg:col-span-5 flex flex-col justify-center lg:pr-16 order-2 lg:order-1"
        style={{ paddingTop: "32px" }}
      >
        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.58rem", letterSpacing: "0.24em", textTransform: "uppercase", color: "var(--muted)", marginBottom: "14px", display: "block" }}>
          Digital Communities
        </span>

        <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem, 3.2vw, 2.8rem)", fontWeight: 400, color: "var(--charcoal)", lineHeight: 1.1, marginBottom: "8px" }}>
          MEOW
        </h3>

        <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(1.05rem, 1.6vw, 1.25rem)", fontWeight: 300, fontStyle: "italic", color: "var(--muted)", lineHeight: 1.45, marginBottom: "22px" }}>
          Conversation without performance.
        </p>

        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.93rem", fontWeight: 300, color: "var(--muted)", lineHeight: 1.82, maxWidth: "380px", marginBottom: "16px" }}>
          MEOW is an anonymous discussion platform built around openness, curiosity, and identity-light participation. Inspired by community-first ecosystems, it creates space for people to speak more honestly and engage beyond algorithmic performance.
        </p>

        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.88rem", fontWeight: 300, color: "var(--muted-light)", lineHeight: 1.8, maxWidth: "360px" }}>
          Human voices remain central, while AI participation exists transparently as part of the ecosystem, not its identity.
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "22px" }}>
          {["Community Systems", "Platform Design", "Digital Identity"].map((t) => <Tag key={t} label={t} />)}
        </div>
      </motion.div>

      {/* Images — stacked editorial, 7 cols, right */}
      <motion.div
        variants={fadeUp(0.14)} initial="hidden" animate={inView ? "show" : "hidden"}
        className="lg:col-span-7 order-1 lg:order-2"
        style={{ display: "flex", flexDirection: "column", gap: "12px" }}
      >
        {/* Upper image — 520×346 proportion */}
        <div style={{ position: "relative", width: "100%", aspectRatio: "520/346", overflow: "hidden", borderRadius: "1px", background: "#1A1714" }}>
          <Image
            src="/assets/meow/meowfirst.webp"
            alt="MEOW Platform — community view"
            fill
            style={{ objectFit: "contain", objectPosition: "center" }}
          />
        </div>
        {/* Lower image — 520×293 proportion */}
        <div style={{ position: "relative", width: "100%", aspectRatio: "520/293", overflow: "hidden", borderRadius: "1px", background: "#1A1714" }}>
          <Image
            src="/assets/meow/meowsecond.webp"
            alt="MEOW Platform — conversation view"
            fill
            style={{ objectFit: "contain", objectPosition: "center" }}
          />
        </div>
      </motion.div>
    </div>
  );
}

/* ── RASVRA ── */
function RasvraProject() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-8%" });
  const [imgHovered, setImgHovered] = useState(false);

  return (
    <div ref={ref} className="grid grid-cols-1 lg:grid-cols-12 items-center" style={{ gap: "0 0" }}>
      {/* Image — 7 cols, 16:9, no crop */}
      <motion.div
        variants={fadeUp(0)} initial="hidden" animate={inView ? "show" : "hidden"}
        className="lg:col-span-7"
        onMouseEnter={() => setImgHovered(true)} onMouseLeave={() => setImgHovered(false)}
        style={{ overflow: "hidden", borderRadius: "1px" }}
      >
        <div style={{ position: "relative", width: "100%", aspectRatio: "16/9", overflow: "hidden" }}>
          <Image
            src="/assets/rasvra/rasvrafirst.webp"
            alt="RASVRA — Ritual and Devotional Venture"
            fill
            style={{
              objectFit: "cover", objectPosition: "center",
              transform: imgHovered ? "scale(1.03)" : "scale(1)",
              transition: "transform 0.7s cubic-bezier(0.16,1,0.3,1)",
            }}
          />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(160deg, rgba(28,26,24,0.1) 0%, transparent 55%)" }} />
        </div>
      </motion.div>

      {/* Copy — 5 cols */}
      <motion.div
        variants={fadeUp(0.14)} initial="hidden" animate={inView ? "show" : "hidden"}
        className="lg:col-span-5 flex flex-col justify-center lg:pl-16"
        style={{ paddingTop: "32px" }}
      >
        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.58rem", letterSpacing: "0.24em", textTransform: "uppercase", color: "#B09A6B", marginBottom: "14px", display: "block" }}>
          Founder Venture
        </span>

        <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2.2rem, 3.5vw, 3.2rem)", fontWeight: 400, color: "var(--charcoal)", lineHeight: 1.05, letterSpacing: "-0.01em", marginBottom: "8px" }}>
          RASVRA
        </h3>

        <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(1.05rem, 1.6vw, 1.25rem)", fontWeight: 300, fontStyle: "italic", color: "var(--muted)", lineHeight: 1.45, marginBottom: "22px" }}>
          Built with devotion, not urgency.
        </p>

        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.93rem", fontWeight: 300, color: "var(--muted)", lineHeight: 1.82, maxWidth: "380px", marginBottom: "16px" }}>
          RASVRA is an independent ritual and devotional brand rooted in craft, cultural memory, and ethical creation. Inspired by the spiritual and material traditions of Kashi, it approaches commerce as an extension of meaning rather than mere transaction.
        </p>

        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.88rem", fontWeight: 300, color: "var(--muted-light)", lineHeight: 1.8, maxWidth: "360px" }}>
          The work spans product, storytelling, and ecosystem design, bringing sacred rituals into contemporary life with dignity and care.
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "22px" }}>
          {["Ritual Commerce", "Brand Systems", "Product Design"].map((t) => <Tag key={t} label={t} />)}
        </div>

        <ProjectCTA href="https://rasvra.com" label="Visit rasvra.com" external />
      </motion.div>
    </div>
  );
}

/* ── SECTION WRAPPER ── */
export default function Work() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true });

  return (
    <section id="work" style={{ background: "var(--ivory)", padding: "110px 0 120px" }}>
      <div className="px-6 md:px-10 lg:px-16 mx-auto" style={{ maxWidth: "1320px" }}>

        {/* Section header */}
        <motion.div ref={headerRef} variants={fadeUp(0)} initial="hidden" animate={headerInView ? "show" : "hidden"} style={{ marginBottom: "72px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "22px" }}>
            <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "0.85rem", color: "var(--muted-light)", fontWeight: 300 }}>01</span>
            <span style={{ display: "block", width: "32px", height: "1px", background: "#B09A6B" }} />
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.62rem", letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--muted)" }}>Selected Work</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12" style={{ gap: "0 0" }}>
            <div className="lg:col-span-7">
              <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem, 3.8vw, 3.4rem)", fontWeight: 300, color: "var(--charcoal)", lineHeight: 1.12, maxWidth: "540px", marginBottom: "12px" }}>
                Work shaped by systems, not spectacle.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pl-12 flex items-end">
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", fontWeight: 300, color: "var(--muted)", lineHeight: 1.78, maxWidth: "320px", paddingTop: "12px" }}>
                Products, platforms, and ventures built through research, architecture, and sustained execution.
              </p>
            </div>
          </div>
        </motion.div>

        <div style={{ display: "flex", flexDirection: "column", gap: "120px" }}>
          <VaidLinkProject />
          <MeowProject />
          <RasvraProject />
        </div>
      </div>
    </section>
  );
}
