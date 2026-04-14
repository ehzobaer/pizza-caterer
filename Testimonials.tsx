"use client";

import React, { useState, useCallback } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  Pizza,
  ChefHat,
  ArrowRight,
  Minus,
  Plus,
  Calculator,
  CheckCircle2,
  SlidersHorizontal,
} from "lucide-react";

const FloatingPizzaBackground = dynamic(
  () => import("@/components/FloatingPizzaBackground"),
  { ssr: false },
);

/* ─── PIZZA DATA ───────────────────────────────── */
interface PizzaItem {
  name: string;
  category: string;
  emoji: string;
  description: string;
  priceMin: number;
  priceMax: number;
  ratio: number;
}

const pizzaMenu: PizzaItem[] = [
  {
    name: "Margherita",
    category: "Classic",
    emoji: "🍕",
    description: "San Marzano tomato, buffalo mozzarella, fresh basil",
    ratio: 0.25,
    priceMin: 3.95,
    priceMax: 5.95,
  },
  {
    name: "Pepperoni",
    category: "Meat",
    emoji: "🔴",
    description: "Double pepperoni, smoked mozzarella, tomato base",
    ratio: 0.22,
    priceMin: 4.95,
    priceMax: 6.95,
  },
  {
    name: "Vegetarian Supreme",
    category: "Veggie",
    emoji: "🥦",
    description: "Roasted peppers, courgette, olives, feta, spinach",
    ratio: 0.18,
    priceMin: 4.95,
    priceMax: 6.95,
  },
  {
    name: "Grilled Chicken",
    category: "Chicken",
    emoji: "🍗",
    description: "BBQ chicken, red onion, sweetcorn, honey glaze",
    ratio: 0.2,
    priceMin: 5.95,
    priceMax: 7.95,
  },
  {
    name: "Halal Meat Feast",
    category: "Halal",
    emoji: "🥩",
    description: "Halal beef, lamb kofta, chicken tikka, chilli",
    ratio: 0.15,
    priceMin: 5.95,
    priceMax: 7.95,
  },
  {
    name: "Four Cheese",
    category: "Classic",
    emoji: "🧀",
    description: "Mozzarella, gorgonzola, parmesan, ricotta, truffle oil",
    ratio: 0.1,
    priceMin: 5.45,
    priceMax: 7.45,
  },
  {
    name: "Spicy Nduja",
    category: "Meat",
    emoji: "🌶️",
    description: "Nduja sausage, roasted garlic, chilli, mozzarella",
    ratio: 0.1,
    priceMin: 5.95,
    priceMax: 7.95,
  },
  {
    name: "Vegan Delight",
    category: "Vegan",
    emoji: "🌱",
    description: "Cashew cream, roasted veg, sun-dried tomatoes, rocket",
    ratio: 0.1,
    priceMin: 4.95,
    priceMax: 6.95,
  },
];

const categoryColors: Record<
  string,
  { badge: string; accent: string; bg: string }
> = {
  Classic: {
    badge: "bg-yellow-50 border-yellow-200 text-yellow-700",
    accent: "#d97706",
    bg: "rgba(251,191,36,0.08)",
  },
  Meat: {
    badge: "bg-red-50 border-red-200 text-red-600",
    accent: "#dc2626",
    bg: "rgba(220,38,38,0.06)",
  },
  Veggie: {
    badge: "bg-emerald-50 border-emerald-200 text-emerald-700",
    accent: "#059669",
    bg: "rgba(5,150,105,0.06)",
  },
  Chicken: {
    badge: "bg-amber-50 border-amber-200 text-amber-700",
    accent: "#d97706",
    bg: "rgba(245,158,11,0.08)",
  },
  Halal: {
    badge: "bg-violet-50 border-violet-200 text-violet-700",
    accent: "#7c3aed",
    bg: "rgba(124,58,237,0.06)",
  },
  Vegan: {
    badge: "bg-green-50 border-green-200 text-green-700",
    accent: "#16a34a",
    bg: "rgba(22,163,74,0.06)",
  },
};

/* ─── COST ESTIMATION ──────────────────────────── */
interface SelectedPizza {
  name: string;
  qty: number;
}

function calculateCost(selected: SelectedPizza[]) {
  let costMin = 0;
  let costMax = 0;
  let totalPizzas = 0;

  selected.forEach(({ name, qty }) => {
    const item = pizzaMenu.find((p) => p.name === name);
    if (item && qty > 0) {
      costMin += qty * item.priceMin;
      costMax += qty * item.priceMax;
      totalPizzas += qty;
    }
  });

  return { costMin, costMax, totalPizzas };
}

function suggestedQty(guests: number, ratio: number) {
  const raw = Math.ceil(guests * 0.75);
  const total = Math.round(raw);
  return Math.max(1, Math.round(total * ratio));
}

/* ─── PIZZA CALCULATOR ──────────────────────────── */
export default function PizzaCalculator() {
  const [guests, setGuests] = useState(50);
  const [customInput, setCustomInput] = useState("50");
  const [showMenu, setShowMenu] = useState(false);
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(false);

  const increment = () => {
    const next = Math.min(500, guests + 5);
    setGuests(next);
    setCustomInput(String(next));
  };
  const decrement = () => {
    const next = Math.max(1, guests - 5);
    setGuests(next);
    setCustomInput(String(next));
  };

  const handleCustomInput = (val: string) => {
    setCustomInput(val);
    const n = parseInt(val, 10);
    if (!isNaN(n) && n >= 1 && n <= 500) setGuests(n);
  };

  const handleCalculate = useCallback(() => {
    setLoading(true);
    setTimeout(() => {
      // Pre-fill suggested quantities
      const suggested: Record<string, number> = {};
      pizzaMenu.forEach((p) => {
        suggested[p.name] = suggestedQty(guests, p.ratio);
      });
      setQuantities(suggested);
      setShowMenu(true);
      setLoading(false);
    }, 600);
  }, [guests]);

  const setQty = (name: string, val: number) => {
    setQuantities((prev) => ({
      ...prev,
      [name]: Math.max(0, Math.min(200, val)),
    }));
  };

  const selectedItems: SelectedPizza[] = pizzaMenu
    .map((p) => ({ name: p.name, qty: quantities[p.name] ?? 0 }))
    .filter((s) => s.qty > 0);

  const { costMin, costMax, totalPizzas } = calculateCost(selectedItems);

  const scrollToQuote = () =>
    document.querySelector("#quote")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="calculator"
      className="relative py-28 bg-[#F8F5F2] overflow-hidden"
    >
      <FloatingPizzaBackground count={4} opacity={0.08} />
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#EA1D25]/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#F5C518]/8 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none" />

      <div className="section-container relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="badge mb-4 mx-auto">
            <Calculator size={12} />
            Pizza Calculator
          </span>
          <h2 className="font-display text-3xl md:text-5xl text-[#1A1A1A] mb-4">
            How Many Pizzas{" "}
            <span className="text-gradient-red italic">Do You Need?</span>
          </h2>
          <p className="text-[#6B6B6B] text-lg max-w-xl mx-auto">
            Enter your guest count, pick your pizzas, and get an instant cost
            estimate.
          </p>
          <div className="divider mx-auto mt-6" />
        </motion.div>

        {/* ── Step 1: Guest Input ── */}
        <motion.div
          className="max-w-lg mx-auto bg-white rounded-2xl p-8 border border-black/6 shadow-sm mb-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-[#EA1D25]/10 flex items-center justify-center">
              <Users size={20} className="text-[#EA1D25]" />
            </div>
            <div>
              <p className="font-semibold text-[#1A1A1A] text-lg leading-none">
                Number of Guests
              </p>
              <p className="text-[#9A9A9A] text-sm mt-0.5">
                How many people are you feeding?
              </p>
            </div>
          </div>

          {/* Counter + custom input */}
          <div className="flex items-center justify-between bg-[#F8F5F2] rounded-xl p-4 mb-6 border border-black/5">
            <motion.button
              onClick={decrement}
              whileTap={{ scale: 0.9 }}
              disabled={guests <= 1}
              className="w-12 h-12 rounded-lg bg-white hover:bg-[#EA1D25]/10 border border-black/8 hover:border-[#EA1D25]/30 flex items-center justify-center text-[#1A1A1A] transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed shadow-sm"
            >
              <Minus size={18} />
            </motion.button>

            <div className="text-center">
              <input
                type="number"
                min={1}
                max={500}
                value={customInput}
                onChange={(e) => handleCustomInput(e.target.value)}
                onBlur={() => {
                  const n = parseInt(customInput, 10);
                  if (isNaN(n) || n < 1) {
                    setGuests(1);
                    setCustomInput("1");
                  } else if (n > 500) {
                    setGuests(500);
                    setCustomInput("500");
                  } else {
                    setGuests(n);
                    setCustomInput(String(n));
                  }
                }}
                className="font-accent text-6xl text-[#1A1A1A] leading-none bg-transparent w-28 text-center outline-none border-none focus:ring-0 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              />
              <span className="text-[#9A9A9A] text-xs uppercase tracking-widest block -mt-1">
                Guests
              </span>
            </div>

            <motion.button
              onClick={increment}
              whileTap={{ scale: 0.9 }}
              disabled={guests >= 500}
              className="w-12 h-12 rounded-lg bg-white hover:bg-[#EA1D25]/10 border border-black/8 hover:border-[#EA1D25]/30 flex items-center justify-center text-[#1A1A1A] transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed shadow-sm"
            >
              <Plus size={18} />
            </motion.button>
          </div>

          {/* Slider */}
          <div className="mb-6">
            <input
              type="range"
              min={1}
              max={500}
              step={1}
              value={guests}
              onChange={(e) => {
                const n = Number(e.target.value);
                setGuests(n);
                setCustomInput(String(n));
              }}
              className="w-full h-2 appearance-none rounded-full cursor-pointer"
              style={{
                background: `linear-gradient(to right, #EA1D25 ${((guests - 1) / 499) * 100}%, rgba(0,0,0,0.1) ${((guests - 1) / 499) * 100}%)`,
              }}
            />
            <div className="flex justify-between text-[0.7rem] text-[#9A9A9A] mt-2">
              <span>1</span>
              <span>500</span>
            </div>
          </div>

          {/* Quick presets */}
          <div className="flex flex-wrap gap-2 mb-8">
            {[30, 50, 75, 100, 150, 200].map((n) => (
              <button
                key={n}
                onClick={() => {
                  setGuests(n);
                  setCustomInput(String(n));
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200
                  ${
                    guests === n
                      ? "bg-[#EA1D25] border-[#EA1D25] text-white shadow-sm"
                      : "border-black/12 text-[#6B6B6B] hover:border-[#EA1D25]/30 hover:text-[#EA1D25] bg-white"
                  }`}
              >
                {n}
              </button>
            ))}
          </div>

          <motion.button
            onClick={handleCalculate}
            disabled={loading}
            whileTap={{ scale: 0.97 }}
            whileHover={{ scale: 1.02 }}
            className="btn-primary w-full justify-center text-sm py-4 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <motion.span
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="block w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                />
                Calculating…
              </>
            ) : (
              <>
                <Pizza size={16} />
                {showMenu ? "Recalculate" : "Calculate My Order"}
              </>
            )}
          </motion.button>
        </motion.div>

        {/* ── Step 2: Pizza Menu ── */}
        <AnimatePresence>
          {showMenu && (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              transition={{ duration: 0.6 }}
              className="max-w-5xl mx-auto"
            >
              {/* Menu header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#EA1D25]/10 flex items-center justify-center">
                    <SlidersHorizontal size={16} className="text-[#EA1D25]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#1A1A1A] text-lg leading-none">
                      Choose Your Pizzas
                    </h3>
                    <p className="text-[#9A9A9A] text-sm mt-0.5">
                      Adjust sliders to customise quantities for {guests} guests
                    </p>
                  </div>
                </div>
                {totalPizzas > 0 && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="flex items-center gap-2 bg-[#EA1D25]/8 rounded-full px-4 py-2"
                  >
                    <CheckCircle2 size={14} className="text-[#EA1D25]" />
                    <span className="text-[#EA1D25] font-semibold text-sm">
                      {totalPizzas} pizzas selected
                    </span>
                  </motion.div>
                )}
              </div>

              {/* Pizza grid */}
              <div
                className="grid mb-8 gap-4"
                style={{
                  gridTemplateColumns:
                    "repeat(auto-fill, minmax(min(100%, 280px), 1fr))",
                }}
              >
                {pizzaMenu.map((pizza, i) => {
                  const qty = quantities[pizza.name] ?? 0;
                  const maxQty = Math.ceil(guests * 0.75);
                  const colors =
                    categoryColors[pizza.category] ?? categoryColors["Classic"];
                  const isChosen = qty > 0;

                  return (
                    <motion.div
                      key={pizza.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.07 }}
                      className={`bg-white rounded-2xl p-5 border transition-all duration-300 ${
                        isChosen
                          ? "border-[#EA1D25]/30 shadow-md"
                          : "border-black/6 shadow-sm"
                      }`}
                      style={{
                        background: isChosen
                          ? `linear-gradient(135deg, white 60%, ${colors.bg})`
                          : "white",
                      }}
                    >
                      {/* Pizza header */}
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-start gap-3">
                          <span className="text-2xl">{pizza.emoji}</span>
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-semibold text-[#1A1A1A] text-sm">
                                {pizza.name}
                              </span>
                              <span
                                className={`text-xs px-2 py-0.5 rounded-full border ${colors.badge}`}
                              >
                                {pizza.category}
                              </span>
                            </div>
                            <p className="text-[#9A9A9A] text-xs leading-relaxed">
                              {pizza.description}
                            </p>
                          </div>
                        </div>
                        <div className="text-right shrink-0 ml-2">
                          <span className="font-accent text-2xl text-[#1A1A1A] leading-none block">
                            {qty}
                          </span>
                          <span className="text-[#9A9A9A] text-[10px] uppercase tracking-wider">
                            pizzas
                          </span>
                        </div>
                      </div>

                      {/* Quantity slider */}
                      <div>
                        <input
                          type="range"
                          min={0}
                          max={maxQty}
                          step={1}
                          value={qty}
                          onChange={(e) =>
                            setQty(pizza.name, Number(e.target.value))
                          }
                          className="w-full h-2 appearance-none rounded-full cursor-pointer"
                          style={{
                            background: `linear-gradient(to right, ${colors.accent} ${(qty / maxQty) * 100}%, rgba(0,0,0,0.1) ${(qty / maxQty) * 100}%)`,
                          }}
                        />
                        <div className="flex justify-between text-[0.68rem] text-[#9A9A9A] mt-1.5">
                          <span>0</span>
                          <span
                            className="text-xs font-medium"
                            style={{ color: colors.accent }}
                          >
                            £{pizza.priceMin.toFixed(2)} – £
                            {pizza.priceMax.toFixed(2)}/pizza
                          </span>
                          <span>{maxQty}</span>
                        </div>
                      </div>

                      {/* Cost for this pizza */}
                      {isChosen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          className="mt-3 pt-3 border-t border-black/6 flex items-center justify-between"
                        >
                          <span className="text-xs text-[#9A9A9A]">
                            Subtotal for {qty} × {pizza.name}
                          </span>
                          <span className="text-sm font-semibold text-[#EA1D25]">
                            £{(qty * pizza.priceMin).toFixed(0)} – £
                            {(qty * pizza.priceMax).toFixed(0)}
                          </span>
                        </motion.div>
                      )}
                    </motion.div>
                  );
                })}
              </div>

              {/* ── Step 3: Estimation Summary ── */}
              <AnimatePresence>
                {totalPizzas > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 20, scale: 0.97 }}
                    transition={{
                      duration: 0.5,
                      type: "spring",
                      stiffness: 300,
                    }}
                    className="bg-white rounded-2xl border border-[#EA1D25]/20 shadow-lg overflow-hidden"
                  >
                    {/* Red top bar */}
                    <div className="h-1.5 w-full bg-gradient-to-r from-[#EA1D25] via-[#e8192e] to-[#F5C518]" />

                    <div className="p-6">
                      {/* Pizza burst emoji */}
                      <div className="flex justify-center gap-1.5 mb-5">
                        {Array.from({
                          length: Math.min(7, Math.ceil(totalPizzas / 10) + 2),
                        }).map((_, i) => (
                          <motion.span
                            key={i}
                            className="text-xl"
                            initial={{ y: 10, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: i * 0.06 }}
                          >
                            🍕
                          </motion.span>
                        ))}
                      </div>

                      <div className="grid grid-cols-3 gap-4 mb-5">
                        {/* Total pizzas */}
                        <div className="text-center p-4 bg-[#F8F5F2] rounded-xl">
                          <p className="text-[#9A9A9A] text-xs uppercase tracking-widest mb-1">
                            Total Pizzas
                          </p>
                          <p className="font-accent text-4xl text-[#1A1A1A] leading-none">
                            {totalPizzas}
                          </p>
                          <p className="text-[#9A9A9A] text-xs mt-1">ordered</p>
                        </div>
                        {/* Estimated cost */}
                        <div className="text-center p-4 bg-[#EA1D25]/5 rounded-xl border border-[#EA1D25]/10">
                          <p className="text-[#9A9A9A] text-xs uppercase tracking-widest mb-1">
                            Est. Cost
                          </p>
                          <p className="font-semibold text-[#EA1D25] text-xl leading-tight">
                            £{costMin.toFixed(0)}
                          </p>
                          <p className="text-[#EA1D25]/60 text-xs">
                            – £{costMax.toFixed(0)}
                          </p>
                        </div>
                        {/* Per person */}
                        <div className="text-center p-4 bg-[#F8F5F2] rounded-xl">
                          <p className="text-[#9A9A9A] text-xs uppercase tracking-widest mb-1">
                            Per Person
                          </p>
                          <p className="font-semibold text-[#1A1A1A] text-xl leading-tight">
                            £
                            {guests > 0
                              ? ((costMin + costMax) / 2 / guests).toFixed(2)
                              : "0.00"}
                          </p>
                          <p className="text-[#9A9A9A] text-xs mt-1">avg.</p>
                        </div>
                      </div>

                      {/* Breakdown pills */}
                      <div className="flex flex-wrap gap-2 mb-5">
                        {selectedItems.map(({ name, qty }) => {
                          const item = pizzaMenu.find((p) => p.name === name)!;
                          const colors =
                            categoryColors[item.category] ??
                            categoryColors["Classic"];
                          return (
                            <span
                              key={name}
                              className={`flex items-center gap-1.5 text-xs px-3 py-1 rounded-full border ${colors.badge}`}
                            >
                              <span>{item.emoji}</span>
                              <span className="font-medium">{name}</span>
                              <span className="font-bold">×{qty}</span>
                            </span>
                          );
                        })}
                      </div>

                      {/* CTA */}
                      <motion.button
                        onClick={scrollToQuote}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                        className="btn-primary justify-center w-full py-4"
                      >
                        <ChefHat size={16} />
                        Request Catering Quote
                        <ArrowRight size={16} />
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
