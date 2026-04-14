"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Calculator, MapPin, Star } from "lucide-react";

const scrollTo = (id: string) =>
  document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });

// Floating pizza emoji decorations
const PIZZAS = [
  { emoji: "🍕", x: "8%",  y: "15%", size: 56, delay: 0,    dur: 6 },
  { emoji: "🍕", x: "88%", y: "10%", size: 40, delay: 1.5,  dur: 7 },
  { emoji: "🌿", x: "5%",  y: "70%", size: 32, delay: 0.8,  dur: 8 },
  { emoji: "🍕", x: "92%", y: "65%", size: 48, delay: 2,    dur: 5 },
  { emoji: "⭐", x: "78%", y: "30%", size: 28, delay: 1,    dur: 9 },
  { emoji: "🍅", x: "15%", y: "85%", size: 30, delay: 2.5,  dur: 7 },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: "#0D0D0D" }}
    >
      {/* ── Background Image with parallax ── */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero-pizza.png"
          alt="ICCO Pizza"
          fill
          priority
          className="object-cover"
          style={{ opacity: 0.35 }}
        />
        {/* Dark overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(13,13,13,0.92) 0%, rgba(13,13,13,0.75) 50%, rgba(13,13,13,0.85) 100%)",
          }}
        />
        {/* Bottom fade to white */}
        <div
          className="absolute bottom-0 left-0 right-0 h-48"
          style={{ background: "linear-gradient(to top, #ffffff 0%, transparent 100%)" }}
        />
      </div>

      {/* ── Floating decorative elements ── */}
      {PIZZAS.map((item, i) => (
        <motion.div
          key={i}
          className="absolute select-none pointer-events-none z-[1]"
          style={{ left: item.x, top: item.y, fontSize: item.size }}
          animate={{ y: [0, -16, 0], rotate: [0, item.delay > 1 ? 8 : -8, 0], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: item.dur, delay: item.delay, repeat: Infinity, ease: "easeInOut" }}
        >
          {item.emoji}
        </motion.div>
      ))}

      {/* ── Red diagonal stripe decoration ── */}
      <div
        className="absolute top-0 right-0 w-1/3 h-full z-[1] pointer-events-none hidden lg:block"
        style={{
          background: "linear-gradient(135deg, transparent 40%, rgba(234,29,37,0.08) 100%)",
          borderLeft: "1px solid rgba(234,29,37,0.15)",
        }}
      />

      {/* ── Hero Content ── */}
      <div className="relative z-[2] section-container w-full pt-24 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* ── Left: Text ── */}
          <div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-6"
            >
              <span
                className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-bold uppercase tracking-widest"
                style={{ background: "#EA1D25", color: "white" }}
              >
                <MapPin size={10} />
                Est. 1999 · Fitzrovia, London
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              className="font-display text-white mb-6"
              style={{ fontSize: "clamp(2rem, 6vw, 5rem)", lineHeight: 1.05 }}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <motion.span
                className="block"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
              >
                LONDON&apos;S
              </motion.span>
              <motion.span
                className="block"
                style={{ color: "#EA1D25" }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.45 }}
              >
                LEGENDARY
              </motion.span>
              <motion.span
                className="block"
                style={{ color: "#F5C518" }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.6 }}
              >
                PIZZA CATERING
              </motion.span>
            </motion.h1>

            <motion.p
              className="text-base md:text-lg mb-2 leading-relaxed max-w-lg"
              style={{ color: "rgba(255,255,255,0.75)" }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7 }}
            >
              Serving London since 1999. Family-run pizza kitchens trusted by
              offices, events and gatherings for over 25 years.
            </motion.p>

            <motion.p
              className="text-sm mb-8"
              style={{ color: "rgba(255,255,255,0.5)" }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.8 }}
            >
              12&quot; pizzas from{" "}
              <span style={{ color: "#F5C518" }} className="font-bold">£3.95</span> &middot;
              Minimum 30 pizzas &middot; Halal available
            </motion.p>

            {/* Star ratings */}
            <motion.div
              className="flex items-center gap-2 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.85 }}
            >
              <div className="flex gap-0.5">
                {[1,2,3,4,5].map(i => <Star key={i} size={14} className="fill-[#F5C518] text-[#F5C518]" />)}
              </div>
              <span className="text-xs font-semibold" style={{ color: "rgba(255,255,255,0.6)" }}>
                25+ Years · 500k+ Pizzas Served
              </span>
            </motion.div>

            {/* CTAs */}
            <motion.div
              className="flex flex-col sm:flex-row gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.95 }}
            >
              <motion.button
                onClick={() => scrollTo("#quote")}
                className="btn-primary group justify-center sm:justify-start"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
              >
                Get Catering Quote
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform duration-200" />
              </motion.button>
              <motion.button
                onClick={() => scrollTo("#calculator")}
                className="btn-secondary justify-center sm:justify-start"
                style={{
                  background: "transparent",
                  color: "white",
                  borderColor: "rgba(255,255,255,0.4)",
                  boxShadow: "4px 4px 0 rgba(255,255,255,0.1)",
                }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
              >
                <Calculator size={15} />
                Calculate Pizzas
              </motion.button>
            </motion.div>
          </div>

          {/* ── Right: Pizza Image Card ── */}
          <motion.div
            className="hidden lg:flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative">
              {/* Outer glow */}
              <div
                className="absolute inset-0 rounded-full blur-3xl"
                style={{ background: "rgba(234,29,37,0.25)", transform: "scale(1.2)" }}
              />

              {/* Pizza image */}
              <motion.div
                className="relative w-80 h-80 rounded-full overflow-hidden border-4"
                style={{ borderColor: "#EA1D25" }}
                animate={{ rotate: [0, 3, 0, -3, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              >
                <Image
                  src="/hero-pizza.png"
                  alt="Fresh ICCO Pizza"
                  fill
                  className="object-cover"
                />
              </motion.div>

              {/* Floating badge — price */}
              <motion.div
                className="absolute -top-4 -right-4 w-20 h-20 rounded-full flex flex-col items-center justify-center text-white font-bold"
                style={{ background: "#EA1D25" }}
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <span className="text-xs uppercase tracking-wider leading-none">From</span>
                <span className="font-display text-xl leading-tight">£3.95</span>
              </motion.div>

              {/* Floating badge — halal */}
              <motion.div
                className="absolute -bottom-2 -left-6 px-3 py-1.5 text-white text-xs font-bold uppercase tracking-wider"
                style={{ background: "#248F44" }}
                animate={{ y: [-4, 4, -4] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                ✓ Halal Certified
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* ── Stats bar ── */}
        <motion.div
          className="mt-16 grid grid-cols-3 gap-0 max-w-lg"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.1 }}
        >
          {[
            { value: "25+",  label: "Years in London" },
            { value: "30+",  label: "Min. Pizza Order" },
            { value: "100%", label: "Halal Certified" },
          ].map(({ value, label }, i) => (
            <div
              key={label}
              className="flex flex-col items-center py-4 px-3"
              style={{
                borderRight: i < 2 ? "1px solid rgba(255,255,255,0.12)" : "none",
              }}
            >
              <span
                className="font-accent text-3xl md:text-4xl leading-none"
                style={{ color: "#F5C518" }}
              >
                {value}
              </span>
              <span
                className="text-[0.65rem] mt-1.5 uppercase tracking-widest text-center"
                style={{ color: "rgba(255,255,255,0.45)" }}
              >
                {label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* ── Scroll hint ── */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-[2] flex flex-col items-center gap-1.5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <span
          className="text-[0.6rem] tracking-[0.25em] uppercase font-semibold"
          style={{ color: "rgba(255,255,255,0.35)" }}
        >
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.4, repeat: Infinity }}
          className="w-5 h-8 rounded-full border-2 flex items-start justify-center pt-1.5"
          style={{ borderColor: "rgba(255,255,255,0.25)" }}
        >
          <div className="w-1 h-1.5 rounded-full" style={{ background: "#EA1D25" }} />
        </motion.div>
      </motion.div>
    </section>
  );
}
