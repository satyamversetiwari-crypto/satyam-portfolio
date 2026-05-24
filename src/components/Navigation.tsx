"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active section tracking
  useEffect(() => {
    const sections = ["work", "about", "experience", "contact"];
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.3 }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observerRef.current?.observe(el);
    });
    return () => observerRef.current?.disconnect();
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const isActive = (href: string) => activeSection === href.replace("#", "");

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-50"
        style={{ padding: "16px 24px 0" }}
      >
        <div style={{ maxWidth: "1320px", margin: "0 auto" }}>
          <div
            className="flex items-center justify-between transition-all duration-500"
            style={{
              background: scrolled ? "rgba(28, 26, 24, 0.96)" : "rgba(28, 26, 24, 0.88)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              borderRadius: "100px",
              padding: scrolled ? "10px 28px" : "13px 28px",
              border: "1px solid rgba(176, 154, 107, 0.12)",
              boxShadow: scrolled ? "0 8px 40px rgba(0,0,0,0.2)" : "0 4px 20px rgba(0,0,0,0.12)",
            }}
          >
            {/* Name */}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.62rem",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "rgba(247, 244, 239, 0.9)",
                background: "none",
                border: "none",
                cursor: "pointer",
                transition: "color 0.25s ease",
                padding: 0,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#B09A6B")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(247, 244, 239, 0.9)")}
            >
              Satyam Tiwari
            </button>

            {/* Desktop links */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => handleNav(link.href)}
                  onMouseEnter={() => setHoveredLink(link.label)}
                  onMouseLeave={() => setHoveredLink(null)}
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "0.62rem",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    color: isActive(link.href)
                      ? "#B09A6B"
                      : hoveredLink === link.label
                      ? "rgba(247, 244, 239, 0.95)"
                      : "rgba(247, 244, 239, 0.5)",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    padding: "6px 14px",
                    borderRadius: "100px",
                    transition: "all 0.22s ease",
                    position: "relative",
                  }}
                >
                  {link.label}
                  {isActive(link.href) && (
                    <span
                      style={{
                        position: "absolute",
                        bottom: "2px",
                        left: "50%",
                        transform: "translateX(-50%)",
                        width: "3px",
                        height: "3px",
                        borderRadius: "50%",
                        background: "#B09A6B",
                        display: "block",
                      }}
                    />
                  )}
                </button>
              ))}
            </nav>

            {/* Say Hello CTA + mobile hamburger */}
            <div className="flex items-center gap-4">
              <a
                href="mailto:satyamversetiwari@gmail.com"
                className="hidden md:inline-flex items-center gap-2.5 group"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.62rem",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "rgba(247, 244, 239, 0.85)",
                  textDecoration: "none",
                  padding: "7px 18px",
                  border: "1px solid rgba(176, 154, 107, 0.35)",
                  borderRadius: "100px",
                  transition: "all 0.25s ease",
                  background: "transparent",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(176, 154, 107, 0.12)";
                  e.currentTarget.style.borderColor = "rgba(176, 154, 107, 0.7)";
                  e.currentTarget.style.color = "#B09A6B";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.borderColor = "rgba(176, 154, 107, 0.35)";
                  e.currentTarget.style.color = "rgba(247, 244, 239, 0.85)";
                }}
              >
                Say Hello
              </a>

              {/* Hamburger */}
              <button
                onClick={() => setMenuOpen((v) => !v)}
                className="md:hidden flex flex-col gap-1.5 p-2"
                aria-label="Toggle menu"
              >
                <span
                  style={{
                    display: "block",
                    width: "20px",
                    height: "1px",
                    background: "rgba(247,244,239,0.8)",
                    transition: "transform 0.3s ease",
                    transformOrigin: "center",
                    transform: menuOpen ? "rotate(45deg) translate(3.5px, 3.5px)" : "none",
                  }}
                />
                <span
                  style={{
                    display: "block",
                    width: "13px",
                    height: "1px",
                    background: "rgba(247,244,239,0.8)",
                    transition: "opacity 0.3s ease, width 0.3s ease",
                    opacity: menuOpen ? 0 : 1,
                  }}
                />
                <span
                  style={{
                    display: "block",
                    width: "20px",
                    height: "1px",
                    background: "rgba(247,244,239,0.8)",
                    transition: "transform 0.3s ease",
                    transformOrigin: "center",
                    transform: menuOpen ? "rotate(-45deg) translate(3.5px, -3.5px)" : "none",
                  }}
                />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 md:hidden flex flex-col items-center justify-center"
            style={{
              background: "rgba(22, 20, 18, 0.97)",
              backdropFilter: "blur(24px)",
            }}
          >
            <div className="flex flex-col items-center gap-8">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ delay: i * 0.06, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => handleNav(link.href)}
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "3.2rem",
                    fontWeight: 300,
                    color: "rgba(247, 244, 239, 0.9)",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    letterSpacing: "-0.01em",
                    lineHeight: 1,
                    transition: "color 0.2s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#B09A6B")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(247, 244, 239, 0.9)")}
                >
                  {link.label}
                </motion.button>
              ))}
              <motion.a
                href="mailto:satyamversetiwari@gmail.com"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.32, duration: 0.4 }}
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.62rem",
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  color: "#B09A6B",
                  marginTop: "12px",
                  textDecoration: "none",
                }}
              >
                satyamversetiwari@gmail.com
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
