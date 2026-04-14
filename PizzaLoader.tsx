"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Instagram, Facebook, Clock, ArrowRight } from "lucide-react";

const footerLinks = {
  "Quick Links": [
    { label: "Our Menu",          href: "#menu" },
    { label: "Pizza Calculator",  href: "#calculator" },
    { label: "Catering Packages", href: "#catering" },
    { label: "Get a Quote",       href: "#quote" },
    { label: "Testimonials",      href: "#testimonials" },
  ],
  Information: [
    { label: "About ICCO",      href: "#trust" },
    { label: "Halal Certified", href: "#menu" },
    { label: "Delivery Areas",  href: "#quote" },
    { label: "Corporate Plans", href: "#catering" },
    { label: "Privacy Policy",  href: "#" },
  ],
};

export default function Footer() {
  const handleNav = (href: string) => {
    if (href === "#") return;
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden" style={{ background: "#0D0D0D" }}>
      {/* Red top bar */}
      <div className="h-1 w-full" style={{ background: "#EA1D25" }} />

      <div className="section-container py-12 md:py-16">
        <div
          className="grid gap-10 pb-12 border-b"
          style={{
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 220px), 1fr))",
            borderColor: "rgba(255,255,255,0.08)",
          }}
        >
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div
                className="w-10 h-10 flex items-center justify-center font-display text-xs text-white"
                style={{ background: "#EA1D25" }}
              >
                ICCO
              </div>
              <div>
                <div className="font-accent text-lg text-white tracking-[0.15em]">ICCO</div>
                <div className="text-[0.58rem] tracking-[0.2em] uppercase font-bold" style={{ color: "#EA1D25" }}>
                  Pizza Catering
                </div>
              </div>
            </div>

            <p className="text-[#9A9A9A] text-sm leading-relaxed mb-5">
              London&apos;s legendary pizza catering since 1999. Family-run,
              Halal-certified, trusted by London&apos;s top offices and events.
            </p>

            {/* Socials */}
            <div className="flex gap-2">
              {[
                { icon: Instagram, href: "https://www.instagram.com/icco_pizza/",  label: "Instagram" },
                { icon: Facebook,  href: "https://www.facebook.com/iccopizza/",     label: "Facebook" },
              ].map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-9 h-9 flex items-center justify-center text-[#9A9A9A] hover:text-white border transition-all duration-200"
                  style={{ borderColor: "rgba(255,255,255,0.15)", cursor: "pointer" }}
                >
                  <Icon size={15} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h3
                className="font-bold text-xs uppercase tracking-[0.14em] mb-5"
                style={{ color: "#EA1D25" }}
              >
                {heading}
              </h3>
              <ul className="flex flex-col gap-2.5">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <button
                      onClick={() => handleNav(href)}
                      className="text-[#9A9A9A] text-sm hover:text-white transition-colors duration-200 flex items-center gap-1.5 group"
                      style={{ cursor: "pointer" }}
                    >
                      <ArrowRight
                        size={11}
                        className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200 flex-shrink-0"
                        style={{ color: "#EA1D25" }}
                      />
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div>
            <h3
              className="font-bold text-xs uppercase tracking-[0.14em] mb-5"
              style={{ color: "#EA1D25" }}
            >
              Contact
            </h3>
            <div className="flex flex-col gap-3.5">
              {[
                { icon: MapPin, text: "46 Goodge St, Fitzrovia\nLondon W1T 4LU" },
                { icon: Phone,  text: "020 7636 9098" },
                { icon: Mail,   text: "catering@icco.co.uk" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-start gap-3">
                  <Icon size={13} className="mt-0.5 flex-shrink-0" style={{ color: "#EA1D25" }} />
                  <span className="text-[#9A9A9A] text-sm whitespace-pre-line leading-snug">{text}</span>
                </div>
              ))}
              <div className="flex items-start gap-3">
                <Clock size={13} className="mt-0.5 flex-shrink-0" style={{ color: "#EA1D25" }} />
                <div className="text-sm text-[#9A9A9A]">
                  <p>Mon–Fri: 10:00–22:00</p>
                  <p>Sat–Sun: 11:00–22:00</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[#6B6B6B] text-xs">
            © {new Date().getFullYear()} ICCO Pizza Ltd. All rights reserved.
            Registered in England &amp; Wales.
          </p>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <p className="text-[#6B6B6B] text-xs">
              Halal Certified · Family Business · Est. 1999
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
