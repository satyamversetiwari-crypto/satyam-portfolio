"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.88, ease: [0.16, 1, 0.3, 1], delay } },
});

/* ── Lucide-style inline SVG icons — minimal stroke, consistent 18×18 ── */
const icons = {
  mail: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="2"/>
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
    </svg>
  ),
  github: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
      <path d="M9 18c-4.51 2-5-2-7-2"/>
    </svg>
  ),
  linkedin: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
      <rect x="2" y="9" width="4" height="12"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  ),
  globe: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/>
      <path d="M2 12h20"/>
    </svg>
  ),
  x: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 6 6 18M6 6l12 12"/>
    </svg>
  ),
  instagram: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
    </svg>
  ),
  download: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
      <polyline points="7 10 12 15 17 10"/>
      <line x1="12" y1="15" x2="12" y2="3"/>
    </svg>
  ),
};

const contactLinks = [
  { label: "Email", display: "satyamversetiwari@gmail.com", href: "mailto:satyamversetiwari@gmail.com", note: "Primary contact", external: false, icon: "mail" },
  { label: "GitHub", display: "satyamversetiwari-crypto", href: "https://github.com/satyamversetiwari-crypto", note: "Open source work", external: true, icon: "github" },
  { label: "LinkedIn", display: "satyam-tiwari", href: "https://www.linkedin.com/in/satyam-tiwari-22a78036a/", note: "Professional profile", external: true, icon: "linkedin" },
  { label: "Venture", display: "rasvra.com", href: "https://rasvra.com", note: "Current venture", external: true, icon: "globe" },
];

const socialLinks = [
  { label: "X (Twitter)", href: "https://x.com/IshantSatyam", icon: "x" },
  { label: "Instagram", href: "https://www.instagram.com/satya.mm_?igsh=dHY0dGsybWp6eW56", icon: "instagram" },
];

function ContactRow({ item, delay, inView, isLast }: {
  item: typeof contactLinks[0]; delay: number; inView: boolean; isLast: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.a
      variants={fadeUp(delay)} initial="hidden" animate={inView ? "show" : "hidden"}
      href={item.href}
      target={item.external ? "_blank" : undefined}
      rel={item.external ? "noopener noreferrer" : undefined}
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "20px 0", borderBottom: isLast ? "none" : "1px solid rgba(247,244,239,0.06)",
        textDecoration: "none", gap: "12px", transition: "all 0.2s ease",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
        {/* Icon */}
        <span style={{ color: hovered ? "#B09A6B" : "rgba(247,244,239,0.3)", transition: "color 0.22s ease", display: "flex", flexShrink: 0 }}>
          {icons[item.icon as keyof typeof icons]}
        </span>
        <div>
          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.55rem", letterSpacing: "0.2em", textTransform: "uppercase", color: hovered ? "rgba(176,154,107,0.85)" : "rgba(176,154,107,0.45)", marginBottom: "4px", transition: "color 0.22s ease" }}>
            {item.label}
          </div>
          <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(0.95rem, 1.5vw, 1.2rem)", fontWeight: 400, color: hovered ? "#F7F4EF" : "rgba(247,244,239,0.7)", transition: "color 0.22s ease" }}>
            {item.display}
          </div>
        </div>
      </div>
      <div style={{ textAlign: "right", flexShrink: 0 }}>
        <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.56rem", color: "rgba(247,244,239,0.2)", letterSpacing: "0.1em", marginBottom: "5px" }}>
          {item.note}
        </div>
        <div style={{ height: "1px", background: "#B09A6B", width: hovered ? "32px" : "0px", transition: "width 0.28s ease", marginLeft: "auto" }} />
      </div>
    </motion.a>
  );
}

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-8%" });
  const [ctaHovered, setCtaHovered] = useState(false);
  const [resumeHovered, setResumeHovered] = useState(false);

  return (
    <section id="contact" ref={ref} style={{ background: "#1A1814", padding: "120px 0 100px" }}>
      <div className="px-6 md:px-10 lg:px-16 mx-auto" style={{ maxWidth: "1320px" }}>

        {/* Section label */}
        <motion.div variants={fadeUp(0)} initial="hidden" animate={inView ? "show" : "hidden"}
          style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "60px" }}>
          <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "0.85rem", color: "rgba(176,154,107,0.45)", fontWeight: 300 }}>04</span>
          <span style={{ display: "block", width: "32px", height: "1px", background: "rgba(176,154,107,0.38)" }} />
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.62rem", letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(247,244,239,0.3)" }}>Contact</span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12" style={{ gap: "0 0" }}>

          {/* ── LEFT: headline + CTAs ── 5 cols */}
          <div className="lg:col-span-5 lg:pr-16" style={{ marginBottom: "56px" }}>

            {/* Headline — exact: "Keep." with supporting */}
            <motion.h2 variants={fadeUp(0.07)} initial="hidden" animate={inView ? "show" : "hidden"}
              style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(3rem, 6vw, 5.5rem)", fontWeight: 300, color: "rgba(247,244,239,0.95)", lineHeight: 1.0, marginBottom: "24px", letterSpacing: "-0.02em" }}>
              Keep.
            </motion.h2>

            <motion.p variants={fadeUp(0.13)} initial="hidden" animate={inView ? "show" : "hidden"}
              style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.95rem", lineHeight: 1.82, color: "rgba(247,244,239,0.45)", maxWidth: "360px", marginBottom: "44px" }}>
              Open to thoughtful conversations around healthcare, systems, and founder-led ventures, where ideas are matched by seriousness of execution.
            </motion.p>

            {/* Primary email CTA */}
            <motion.div variants={fadeUp(0.19)} initial="hidden" animate={inView ? "show" : "hidden"} style={{ marginBottom: "16px" }}>
              <a
                href="mailto:satyamversetiwari@gmail.com"
                onMouseEnter={() => setCtaHovered(true)} onMouseLeave={() => setCtaHovered(false)}
                style={{
                  display: "inline-flex", alignItems: "center", gap: "12px",
                  fontFamily: "'DM Sans', sans-serif", fontSize: "0.65rem",
                  letterSpacing: "0.2em", textTransform: "uppercase", fontWeight: 400,
                  color: "#1A1814", background: ctaHovered ? "rgba(176,154,107,0.85)" : "#B09A6B",
                  padding: "15px 28px", borderRadius: "2px", textDecoration: "none",
                  transition: "background 0.25s ease, transform 0.2s ease",
                  transform: ctaHovered ? "translateY(-1px)" : "translateY(0)",
                }}
              >
                <span style={{ display: "flex", color: "#1A1814" }}>{icons.mail}</span>
                Start Conversation
              </a>
            </motion.div>

            {/* Resume — direct download link with download icon */}
            <motion.div variants={fadeUp(0.24)} initial="hidden" animate={inView ? "show" : "hidden"} style={{ marginBottom: "32px" }}>
              <a
                href="/assets/satyam_tiwari_resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setResumeHovered(true)} onMouseLeave={() => setResumeHovered(false)}
                style={{
                  display: "inline-flex", alignItems: "center", gap: "10px",
                  fontFamily: "'DM Sans', sans-serif", fontSize: "0.62rem",
                  letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 400,
                  color: resumeHovered ? "#B09A6B" : "rgba(247,244,239,0.45)",
                  textDecoration: "none", transition: "color 0.22s ease",
                  marginTop: "12px",
                }}
              >
                <span style={{ display: "flex", transition: "color 0.22s ease" }}>{icons.download}</span>
                View Resume
              </a>
            </motion.div>

            {/* Social icon links */}
            <motion.div variants={fadeUp(0.29)} initial="hidden" animate={inView ? "show" : "hidden"}
              style={{ display: "flex", gap: "20px", alignItems: "center" }}>
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href} target="_blank" rel="noopener noreferrer"
                  title={s.label}
                  style={{ color: "rgba(247,244,239,0.28)", textDecoration: "none", display: "flex", transition: "color 0.22s ease" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#B09A6B")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(247,244,239,0.28)")}
                >
                  {icons[s.icon as keyof typeof icons]}
                </a>
              ))}
            </motion.div>
          </div>

          {/* ── RIGHT: contact link rows ── 7 cols */}
          <div className="lg:col-span-7 lg:pl-12">
            <motion.div variants={fadeUp(0.1)} initial="hidden" animate={inView ? "show" : "hidden"}
              style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.58rem", letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(247,244,239,0.2)", marginBottom: "16px" }}>
              Connect
            </motion.div>

            <div style={{ height: "1px", background: "rgba(247,244,239,0.06)" }} />

            {contactLinks.map((item, i) => (
              <ContactRow key={item.label} item={item} delay={0.16 + i * 0.07} inView={inView} isLast={i === contactLinks.length - 1} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
