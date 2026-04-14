"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { label: "Home",       href: "#hero" },
  { label: "Menu",       href: "#menu" },
  { label: "Calculator", href: "#calculator" },
  { label: "Catering",   href: "#catering" },
  { label: "About",      href: "#trust" },
  { label: "Contact",    href: "#quote" },
];

export default function Navbar() {
  const [open, setOpen]       = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive]   = useState("Home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const handleNav = (href: string, label: string) => {
    setActive(label);
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* ── MAIN NAV ── */}
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-[9999]"
        style={{
          background: scrolled ? "#FFFFFF" : "rgba(255,255,255,0.97)",
          borderBottom: scrolled ? "3px solid #EA1D25" : "3px solid rgba(234,29,37,0.3)",
          boxShadow: scrolled ? "0 4px 24px rgba(0,0,0,0.1)" : "none",
          transition: "all 0.3s ease",
        }}
      >
        <div className="section-container">
          <div className="flex items-center justify-between h-16">

            {/* ── Logo ── */}
            <motion.a
              href="#hero"
              onClick={() => handleNav("#hero", "Home")}
              className="flex items-center gap-3 group"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              style={{ cursor: "pointer" }}
            >
              <div
                className="w-10 h-10 flex items-center justify-center text-white font-display text-sm"
                style={{ background: "#EA1D25" }}
              >
                ICCO
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-accent text-lg text-[#0D0D0D] tracking-[0.15em]">
                  ICCO
                </span>
                <span
                  className="text-[0.58rem] tracking-[0.2em] uppercase font-bold"
                  style={{ color: "#EA1D25" }}
                >
                  Pizza Catering
                </span>
              </div>
            </motion.a>

            {/* ── Desktop Links ── */}
            <ul className="hidden md:flex items-center gap-0">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleNav(link.href, link.label)}
                    className="relative px-4 py-5 text-sm font-bold uppercase tracking-wider transition-colors duration-200 group"
                    style={{
                      color: active === link.label ? "#EA1D25" : "#0D0D0D",
                      cursor: "pointer",
                    }}
                  >
                    {link.label}
                    {/* active underline */}
                    {active === link.label ? (
                      <motion.span
                        layoutId="activeNavBar"
                        className="absolute bottom-0 left-0 right-0 h-[3px]"
                        style={{ background: "#EA1D25" }}
                        transition={{ type: "spring", stiffness: 400, damping: 35 }}
                      />
                    ) : (
                      <span
                        className="absolute bottom-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left"
                        style={{ background: "#EA1D25" }}
                      />
                    )}
                  </button>
                </li>
              ))}
            </ul>

            {/* ── Desktop CTA ── */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href="tel:+442076369098"
                className="flex items-center gap-2 text-sm font-semibold text-[#3D3D3D] hover:text-[#EA1D25] transition-colors duration-200"
                style={{ cursor: "pointer" }}
              >
                <Phone size={14} />
                <span>020 7636 9098</span>
              </a>
              <motion.button
                onClick={() => handleNav("#quote", "Contact")}
                className="btn-primary text-xs py-3 px-5"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Get a Quote
              </motion.button>
            </div>

            {/* ── Mobile Hamburger ── */}
            <button
              onClick={() => setOpen(!open)}
              className="md:hidden w-10 h-10 flex items-center justify-center text-white"
              style={{ background: "#EA1D25", cursor: "pointer" }}
              aria-label="Toggle menu"
            >
              <AnimatePresence mode="wait">
                {open ? (
                  <motion.span key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
                    <X size={20} />
                  </motion.span>
                ) : (
                  <motion.span key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
                    <Menu size={20} />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* ── Mobile Menu ── */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-black/30 z-[9998] md:hidden"
              style={{ cursor: "pointer" }}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="fixed top-0 right-0 bottom-0 w-72 z-[9999] md:hidden overflow-y-auto"
              style={{ background: "#FFFFFF", borderLeft: "3px solid #EA1D25" }}
            >
              {/* Mobile header */}
              <div
                className="flex items-center justify-between px-6 py-4"
                style={{ background: "#EA1D25" }}
              >
                <span className="font-display text-white text-lg tracking-wider">ICCO</span>
                <button
                  onClick={() => setOpen(false)}
                  className="text-white hover:opacity-70 transition-opacity"
                  style={{ cursor: "pointer" }}
                >
                  <X size={20} />
                </button>
              </div>

              {/* Links */}
              <nav className="px-0 py-2 flex flex-col">
                {navLinks.map((link, i) => (
                  <motion.button
                    key={link.label}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                    onClick={() => handleNav(link.href, link.label)}
                    className="flex items-center justify-between w-full px-6 py-4 text-base font-bold uppercase tracking-wider border-b text-left transition-all duration-200"
                    style={{
                      borderColor: "rgba(0,0,0,0.06)",
                      color: active === link.label ? "#EA1D25" : "#0D0D0D",
                      background: active === link.label ? "rgba(234,29,37,0.05)" : "transparent",
                      borderLeft: active === link.label ? "4px solid #EA1D25" : "4px solid transparent",
                      cursor: "pointer",
                    }}
                  >
                    {link.label}
                    {active === link.label && (
                      <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#EA1D25" }} />
                    )}
                  </motion.button>
                ))}
              </nav>

              {/* Mobile CTA */}
              <div className="px-6 py-6 flex flex-col gap-3">
                <button
                  onClick={() => handleNav("#quote", "Contact")}
                  className="btn-primary w-full justify-center"
                  style={{ cursor: "pointer" }}
                >
                  Get a Quote
                </button>
                <a
                  href="tel:+442076369098"
                  className="flex items-center justify-center gap-2 py-3 text-sm font-semibold text-[#3D3D3D]"
                  style={{ cursor: "pointer" }}
                >
                  <Phone size={14} />
                  020 7636 9098
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
