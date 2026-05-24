"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.88, ease: [0.16, 1, 0.3, 1], delay },
  },
});

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-8%" });

  return (
    <section
      id="about"
      ref={ref}
      style={{
        background: "#1E1C1A",   /* warm charcoal — not pure black, not dark mode */
        padding: "120px 0",
      }}
    >
      <div className="px-6 md:px-10 lg:px-16 mx-auto" style={{ maxWidth: "1320px" }}>

        {/* Section label */}
        <motion.div
          variants={fadeUp(0)}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "64px" }}
        >
          <span
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "0.85rem",
              color: "rgba(176,154,107,0.55)",
              fontWeight: 300,
            }}
          >
            02
          </span>
          <span style={{ display: "block", width: "32px", height: "1px", background: "rgba(176,154,107,0.45)" }} />
          <span
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "0.62rem",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "rgba(247,244,239,0.38)",
            }}
          >
            About
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12" style={{ gap: "0 0" }}>

          {/* ── LEFT: headline + copy ── 6 cols */}
          <div className="lg:col-span-6 lg:pr-16" style={{ marginBottom: "48px" }}>

            {/* Editorial headline — calm, mature, no anti-developer positioning */}
            <motion.h2
              variants={fadeUp(0.06)}
              initial="hidden"
              animate={inView ? "show" : "hidden"}
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(2.2rem, 4vw, 3.6rem)",
                fontWeight: 300,
                color: "rgba(247,244,239,0.96)",
                lineHeight: 1.1,
                marginBottom: "36px",
                letterSpacing: "-0.01em",
              }}
            >
              Trained in biology.
              <br />
              <em style={{ fontStyle: "italic", color: "#B09A6B" }}>
                Building in software.
              </em>
            </motion.h2>

            {/* Paragraph 1 — Identity */}
            <motion.p
              variants={fadeUp(0.13)}
              initial="hidden"
              animate={inView ? "show" : "hidden"}
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 300,
                fontSize: "0.97rem",
                lineHeight: 1.82,
                color: "rgba(247,244,239,0.6)",
                marginBottom: "22px",
                maxWidth: "480px",
              }}
            >
              I am a biotech student in India building products at the edge of
              healthcare and software. The work spans clinical systems, platform
              architecture, and independent ventures.
            </motion.p>

            {/* Paragraph 2 — How I work */}
            <motion.p
              variants={fadeUp(0.19)}
              initial="hidden"
              animate={inView ? "show" : "hidden"}
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 300,
                fontSize: "0.97rem",
                lineHeight: 1.82,
                color: "rgba(247,244,239,0.6)",
                marginBottom: "22px",
                maxWidth: "480px",
              }}
            >
              I think in systems before I think in features. Biology trained me
              to respect complexity. Software taught me to resolve it. Both
              demand the same thing: honest problem definition.
            </motion.p>

            {/* Paragraph 3 — Why building matters */}
            <motion.p
              variants={fadeUp(0.25)}
              initial="hidden"
              animate={inView ? "show" : "hidden"}
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 300,
                fontSize: "0.97rem",
                lineHeight: 1.82,
                color: "rgba(247,244,239,0.6)",
                maxWidth: "480px",
              }}
            >
              Building independently is a choice. It keeps the work close to the
              problem and the product close to the person making it.
            </motion.p>

            {/* Lifestyle image — founderlifestyle.webp ONLY, editorial framing */}
            <motion.div
              variants={fadeUp(0.32)}
              initial="hidden"
              animate={inView ? "show" : "hidden"}
              style={{ marginTop: "48px", maxWidth: "360px", position: "relative" }}
            >
              <div
                style={{
                  position: "relative",
                  aspectRatio: "3/2",
                  overflow: "hidden",
                  borderRadius: "1px",
                }}
              >
                <Image
                  src="/assets/founder/founderlifestyle.webp"
                  alt="Satyam Tiwari"
                  fill
                  style={{
                    objectFit: "cover",
                    objectPosition: "center",
                    filter: "brightness(0.88) saturate(0.9)",
                    transition: "transform 0.7s cubic-bezier(0.16,1,0.3,1)",
                  }}
                />
              </div>
              {/* Caption */}
              <div
                style={{
                  position: "absolute",
                  bottom: "14px",
                  right: "-4px",
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.55rem",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "rgba(247,244,239,0.3)",
                  background: "#1E1C1A",
                  padding: "5px 10px",
                }}
              >
                Founder, 2025
              </div>
            </motion.div>
          </div>

          {/* ── RIGHT: principles ── 6 cols */}
          <div className="lg:col-span-6 lg:pl-8">
            <motion.div
              variants={fadeUp(0.08)}
              initial="hidden"
              animate={inView ? "show" : "hidden"}
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.6rem",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "rgba(176,154,107,0.5)",
                marginBottom: "32px",
              }}
            >
              Working principles
            </motion.div>

            {[
              {
                n: "01",
                title: "Interdisciplinary by nature",
                body: "The best solutions rarely live inside a single discipline. Thinking across biology, product, and software has shaped how I frame every problem I work on.",
              },
              {
                n: "02",
                title: "Execution over ideation",
                body: "Ideas are available. Sustained execution is the work. Every product I have built started with a clear problem and a commitment to follow it through.",
              },
              {
                n: "03",
                title: "Craft over velocity",
                body: "Speed is easy to optimize for. Quality requires intention. I care about what gets shipped, not just that something ships.",
              },
            ].map((p, i) => (
              <motion.div
                key={p.n}
                variants={fadeUp(0.16 + i * 0.1)}
                initial="hidden"
                animate={inView ? "show" : "hidden"}
                style={{
                  padding: "28px 0",
                  borderTop: "1px solid rgba(247,244,239,0.07)",
                  borderBottom: i === 2 ? "1px solid rgba(247,244,239,0.07)" : "none",
                }}
              >
                <div style={{ display: "flex", gap: "20px", alignItems: "flex-start" }}>
                  <span
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "0.95rem",
                      color: "rgba(176,154,107,0.5)",
                      flexShrink: 0,
                      marginTop: "3px",
                    }}
                  >
                    {p.n}
                  </span>
                  <div>
                    <h3
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: "1.35rem",
                        fontWeight: 400,
                        color: "rgba(247,244,239,0.9)",
                        marginBottom: "10px",
                        lineHeight: 1.2,
                      }}
                    >
                      {p.title}
                    </h3>
                    <p
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: "0.88rem",
                        fontWeight: 300,
                        color: "rgba(247,244,239,0.5)",
                        lineHeight: 1.78,
                      }}
                    >
                      {p.body}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Skills grid */}
            <motion.div
              variants={fadeUp(0.46)}
              initial="hidden"
              animate={inView ? "show" : "hidden"}
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "1px",
                background: "rgba(247,244,239,0.06)",
                marginTop: "36px",
              }}
            >
              {[
                { area: "Frontend", skills: "React, Next.js, TypeScript" },
                { area: "Backend", skills: "Node.js, Python, REST APIs" },
                { area: "Design", skills: "Figma, UI systems, Brand" },
                { area: "Healthcare", skills: "ERP, Clinical workflows" },
              ].map((s) => (
                <div
                  key={s.area}
                  style={{
                    background: "#1E1C1A",
                    padding: "18px 20px",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "0.58rem",
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      color: "rgba(176,154,107,0.55)",
                      marginBottom: "5px",
                    }}
                  >
                    {s.area}
                  </div>
                  <div
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "0.83rem",
                      fontWeight: 300,
                      color: "rgba(247,244,239,0.5)",
                    }}
                  >
                    {s.skills}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
