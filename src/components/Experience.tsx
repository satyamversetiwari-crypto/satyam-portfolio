"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.88, ease: [0.16, 1, 0.3, 1], delay } },
});

const chapters = [
  {
    index: "01",
    period: "2025 — Present",
    role: "Founder & CEO",
    orgItalic: "Independent Venture · Present",
    description: "Building RASVRA as a founder-led venture across product, ritual design, brand architecture, and commercial strategy, treating venture creation as a long-term craft.",
  },
  {
    index: "02",
    period: "2023 — 2024",
    role: "Freelance Web Developer & Designer",
    orgItalic: "Independent · Remote",
    description: "Designed and developed digital products across industries, combining interface thinking with practical engineering and full ownership from concept to delivery.",
  },
  {
    index: "03",
    period: "2022 — 2023",
    role: "Freelance Social Media Manager & Content Writer",
    orgItalic: "Independent · Remote",
    description: "Built communication systems, editorial structures, and audience strategies for independent brands and clients across digital platforms.",
  },
];

function Chapter({ chapter, delay, inView, isLast }: {
  chapter: (typeof chapters)[0]; delay: number; inView: boolean; isLast: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      variants={fadeUp(delay)} initial="hidden" animate={inView ? "show" : "hidden"}
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      style={{ paddingTop: "48px", paddingBottom: "48px", borderBottom: isLast ? "none" : "1px solid rgba(28,26,24,0.08)", transition: "all 0.25s ease" }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12" style={{ gap: "0 0" }}>
        {/* Date — 2 cols */}
        <div className="lg:col-span-2" style={{ marginBottom: "12px" }}>
          <div style={{
            fontFamily: "'Cormorant Garamond', serif", fontSize: "0.9rem", fontWeight: 300,
            color: hovered ? "#B09A6B" : "var(--muted-light)", transition: "color 0.22s ease", paddingTop: "3px",
          }}>
            {chapter.period}
          </div>
        </div>

        {/* Content — 10 cols */}
        <div className="lg:col-span-10 lg:pl-8">
          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.56rem", letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(176,154,107,0.55)", marginBottom: "10px" }}>
            {chapter.index}
          </div>

          <h3 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(1.5rem, 2.6vw, 2.1rem)", fontWeight: 400,
            color: hovered ? "var(--deep-brown)" : "var(--charcoal)",
            lineHeight: 1.15, marginBottom: "6px", transition: "color 0.22s ease",
          }}>
            {chapter.role}
          </h3>

          {/* Italic org line — as specified */}
          <div style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(0.95rem, 1.5vw, 1.15rem)", fontWeight: 300,
            fontStyle: "italic", color: "var(--muted)", marginBottom: "18px",
          }}>
            {chapter.orgItalic}
          </div>

          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", fontWeight: 300, color: "var(--muted)", lineHeight: 1.82, maxWidth: "580px" }}>
            {chapter.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-8%" });

  return (
    <section id="experience" ref={ref} style={{ background: "var(--warm-white)", padding: "120px 0" }}>
      <div className="px-6 md:px-10 lg:px-16 mx-auto" style={{ maxWidth: "1320px" }}>

        {/* Label */}
        <motion.div variants={fadeUp(0)} initial="hidden" animate={inView ? "show" : "hidden"}
          style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "24px" }}>
          <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "0.85rem", color: "var(--muted-light)", fontWeight: 300 }}>03</span>
          <span style={{ display: "block", width: "32px", height: "1px", background: "#B09A6B" }} />
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.62rem", letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--muted)" }}>Experience</span>
        </motion.div>

        {/* Header grid — updated right-side copy */}
        <motion.div variants={fadeUp(0.07)} initial="hidden" animate={inView ? "show" : "hidden"}
          className="grid grid-cols-1 lg:grid-cols-12" style={{ marginBottom: "64px", gap: "0 0" }}>
          <div className="lg:col-span-7">
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem, 3.5vw, 3.1rem)", fontWeight: 300, color: "var(--charcoal)", lineHeight: 1.12, maxWidth: "520px" }}>
              A path shaped through building, across clients, ventures, and independent work.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pl-12 flex flex-col justify-end">
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", fontWeight: 300, color: "var(--muted)", lineHeight: 1.78, maxWidth: "320px", paddingTop: "12px", marginBottom: "8px" }}>
              Different domains. One constant. Turning ideas into working systems.
            </p>
          </div>
        </motion.div>

        {/* Chapters */}
        <div style={{ borderTop: "1px solid rgba(28,26,24,0.08)" }}>
          {chapters.map((ch, i) => (
            <Chapter key={ch.index} chapter={ch} delay={0.12 + i * 0.1} inView={inView} isLast={i === chapters.length - 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
