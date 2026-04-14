"use client";

import dynamic from "next/dynamic";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import Navbar      from "@/components/Navbar";
import Hero        from "@/components/Hero3D";
import TrustStrip  from "@/components/TrustStrip";
import QuoteSection from "@/components/QuoteSection";

const CateringMenu    = dynamic(() => import("@/components/CateringMenu"),    { ssr: false });
const PizzaCalculator = dynamic(() => import("@/components/PizzaCalculator"), { ssr: false });
const Testimonials    = dynamic(() => import("@/components/Testimonials"),    { ssr: false });
const Footer          = dynamic(() => import("@/components/Footer"),          { ssr: false });
const PizzaLoader     = dynamic(() => import("@/components/PizzaLoader"),     { ssr: false });

const LOADER_FLAG = "icco_loader_seen";

export default function HomePage() {
  const [loaderState, setLoaderState] = useState<"loading" | "transitioning" | "done">("loading");
  const [showLoader,  setShowLoader]  = useState(false);

  useEffect(() => {
    try {
      const seen = localStorage.getItem(LOADER_FLAG);
      if (seen === "1") {
        setLoaderState("done");
        setShowLoader(false);
      } else {
        setShowLoader(true);
        setLoaderState("loading");
      }
    } catch {
      setShowLoader(true);
      setLoaderState("loading");
    }
  }, []);

  const handleLoaderComplete = () => {
    try { localStorage.setItem(LOADER_FLAG, "1"); } catch { /* ignore */ }
    setLoaderState("transitioning");
    setTimeout(() => setLoaderState("done"), 200);
  };

  const siteVisible = loaderState !== "loading";

  return (
    <>
      {showLoader && loaderState === "loading" && (
        <PizzaLoader onComplete={handleLoaderComplete} />
      )}

      <AnimatePresence>
        {siteVisible && (
          <motion.main
            key="main-site"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-x-hidden"
          >
            <Navbar />
            <Hero />
            <TrustStrip />
            <CateringMenu />
            <PizzaCalculator />
            <Testimonials />
            <QuoteSection />
            <Footer />
          </motion.main>
        )}
      </AnimatePresence>
    </>
  );
}
