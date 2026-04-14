"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Star, Flame, ChevronRight, ShoppingCart, X, Check } from "lucide-react";

/* ─── REAL ICCO MENU DATA (from icco.co.uk/menu/) ── */
const categories = [
  "All", "Classic", "Meat", "Vegetarian", "Halal & Special",
] as const;
type Category = (typeof categories)[number];

interface PizzaItem {
  name: string;
  category: Exclude<Category, "All">;
  price: number;
  desc: string;
  icon: string;
  tags: string[];
  popular?: boolean;
  vegan?: boolean;
  spicy?: boolean;
}

const pizzaMenu: PizzaItem[] = [
  // ── Classic ──────────────────────────────────────
  {
    name: "Marinara",
    category: "Classic",
    price: 3.95,
    desc: "Oregano, garlic oil, tomato sauce",
    icon: "🌿",
    tags: ["Vegan"],
  },
  {
    name: "Margherita",
    category: "Classic",
    price: 6.50,
    desc: "Classic mozzarella, tomato sauce",
    icon: "🍕",
    tags: ["Vegetarian"],
    popular: true,
  },
  {
    name: "Funghi",
    category: "Classic",
    price: 7.00,
    desc: "Mushrooms, mozzarella, tomato sauce",
    icon: "🍄",
    tags: ["Vegetarian"],
  },
  {
    name: "Four Cheeses",
    category: "Classic",
    price: 8.25,
    desc: "Emmental, cheddar, gorgonzola, mozzarella",
    icon: "🧀",
    tags: ["Vegetarian"],
    popular: true,
  },
  {
    name: "Fiorentina",
    category: "Classic",
    price: 8.25,
    desc: "Spinach, black olives, egg, mozzarella",
    icon: "🌱",
    tags: ["Vegetarian"],
  },
  {
    name: "Neptune",
    category: "Classic",
    price: 8.25,
    desc: "Anchovies, black olives, mozzarella",
    icon: "🐟",
    tags: [],
  },
  // ── Meat ─────────────────────────────────────────
  {
    name: "Pepperoni",
    category: "Meat",
    price: 7.50,
    desc: "Double pepperoni, mozzarella, tomato sauce",
    icon: "🔥",
    tags: ["Best Seller"],
    popular: true,
    spicy: true,
  },
  {
    name: "Hawaiian",
    category: "Meat",
    price: 8.25,
    desc: "Ham, pineapple, mozzarella",
    icon: "🍍",
    tags: [],
  },
  {
    name: "Capriciosa",
    category: "Meat",
    price: 8.95,
    desc: "Ham, mushrooms, black olives, mozzarella",
    icon: "🥩",
    tags: ["Popular"],
  },
  {
    name: "Torcia",
    category: "Meat",
    price: 8.95,
    desc: "Pepperoni, black olives, red chillies",
    icon: "🌶️",
    tags: ["Spicy"],
    spicy: true,
    popular: true,
  },
  {
    name: "Festa Carne",
    category: "Meat",
    price: 9.50,
    desc: "Pepperoni, ham, chicken, mozzarella",
    icon: "🍖",
    tags: ["Best Seller"],
  },
  // ── Vegetarian ───────────────────────────────────
  {
    name: "Vegetarian",
    category: "Vegetarian",
    price: 8.25,
    desc: "Onions, sweetcorn, mixed peppers, mozzarella",
    icon: "🥗",
    tags: ["Vegetarian"],
    popular: true,
  },
  {
    name: "Vegan Veggie",
    category: "Vegetarian",
    price: 9.50,
    desc: "Caramelised onions, aubergines, courgettes, roasted peppers, vegan cheese",
    icon: "🌱",
    tags: ["Vegan"],
  },
  // ── Chicken / Special / Halal ─────────────────────
  {
    name: "Barbecue",
    category: "Halal & Special",
    price: 8.95,
    desc: "Chicken, sweetcorn, mixed peppers, BBQ sauce",
    icon: "🍗",
    tags: ["Popular"],
    popular: true,
  },
  {
    name: "Diavola",
    category: "Halal & Special",
    price: 8.95,
    desc: "Chicken, jalapeño, mushrooms, mozzarella",
    icon: "🌶️",
    tags: ["Spicy"],
    spicy: true,
  },
  {
    name: "Brunch",
    category: "Halal & Special",
    price: 8.95,
    desc: "Beef sausage, mushrooms, egg, mozzarella",
    icon: "🍳",
    tags: ["Halal"],
  },
];

const tagColors: Record<string, string> = {
  Vegetarian: "bg-emerald-50 border-emerald-200 text-emerald-700",
  Vegan:      "bg-lime-50 border-lime-200 text-lime-700",
  Spicy:      "bg-orange-50 border-orange-200 text-orange-700",
  "Best Seller": "bg-yellow-50 border-yellow-200 text-yellow-700",
  Popular:    "bg-red-50 border-red-200 text-red-600",
  New:        "bg-violet-50 border-violet-200 text-violet-700",
  Halal:      "bg-teal-50 border-teal-200 text-teal-700",
};

/* ─── ORDER MODAL ────────────────────────────────── */
interface OrderItem { name: string; qty: number; price: number }

function OrderModal({
  pizza,
  onClose,
  onAdd,
}: {
  pizza: PizzaItem;
  onClose: () => void;
  onAdd: (item: OrderItem) => void;
}) {
  const [qty, setQty] = useState(30); // minimum catering quantity

  return (
    <motion.div
      className="fixed inset-0 z-[10000] flex items-end sm:items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <motion.div
        className="relative bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden"
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 80, opacity: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        {/* Red top bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-[#EA1D25] via-[#e8192e] to-[#F5C518]" />

        <div className="p-6">
          {/* Header */}
          <div className="flex items-start justify-between mb-5">
            <div className="flex items-center gap-3">
              <span className="text-3xl">{pizza.icon}</span>
              <div>
                <h3 className="font-display text-xl text-[#1A1A1A]">{pizza.name}</h3>
                <p className="text-[#9A9A9A] text-xs mt-0.5">{pizza.desc}</p>
              </div>
            </div>
            <button onClick={onClose} className="text-[#9A9A9A] hover:text-[#EA1D25] transition-colors ml-2">
              <X size={20} />
            </button>
          </div>

          {/* Price per unit */}
          <div className="bg-[#F8F5F2] rounded-xl p-4 mb-5 flex items-center justify-between">
            <div>
              <p className="text-xs text-[#9A9A9A] uppercase tracking-widest mb-1">Price per pizza</p>
              <p className="font-accent text-2xl text-[#EA1D25]">£{pizza.price.toFixed(2)}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-[#9A9A9A] uppercase tracking-widest mb-1">Total</p>
              <p className="font-semibold text-[#1A1A1A] text-lg">£{(pizza.price * qty).toFixed(2)}</p>
            </div>
          </div>

          {/* Quantity */}
          <div className="mb-6">
            <p className="text-sm font-semibold text-[#1A1A1A] mb-3">
              Quantity <span className="text-[#9A9A9A] font-normal text-xs">(min. 30 for catering)</span>
            </p>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setQty(q => Math.max(30, q - 5))}
                className="w-10 h-10 rounded-lg border border-black/12 flex items-center justify-center text-[#1A1A1A] hover:bg-[#EA1D25]/8 hover:border-[#EA1D25]/30 transition-all"
              >−</button>
              <div className="flex-1 text-center">
                <span className="font-accent text-4xl text-[#1A1A1A]">{qty}</span>
                <span className="text-[#9A9A9A] text-xs block -mt-1">pizzas</span>
              </div>
              <button
                onClick={() => setQty(q => Math.min(500, q + 5))}
                className="w-10 h-10 rounded-lg border border-black/12 flex items-center justify-center text-[#1A1A1A] hover:bg-[#EA1D25]/8 hover:border-[#EA1D25]/30 transition-all"
              >+</button>
            </div>
            <input
              type="range" min={30} max={300} step={5} value={qty}
              onChange={e => setQty(Number(e.target.value))}
              className="w-full h-2 mt-4 appearance-none rounded-full cursor-pointer"
              style={{ background: `linear-gradient(to right, #EA1D25 ${((qty - 30) / 270) * 100}%, rgba(0,0,0,0.1) ${((qty - 30) / 270) * 100}%)` }}
            />
            <div className="flex justify-between text-[0.65rem] text-[#9A9A9A] mt-1">
              <span>30</span><span>300</span>
            </div>
          </div>

          {/* CTA */}
          <motion.button
            onClick={() => { onAdd({ name: pizza.name, qty, price: pizza.price }); onClose(); }}
            whileTap={{ scale: 0.97 }}
            whileHover={{ scale: 1.02 }}
            className="btn-primary w-full justify-center py-4"
          >
            <ShoppingCart size={16} />
            Add to Enquiry — £{(pizza.price * qty).toFixed(2)}
          </motion.button>
          <p className="text-center text-[#9A9A9A] text-xs mt-3">
            This will be included in your catering quote request
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ─── PIZZA CARD ─────────────────────────────────── */
function PizzaCard({
  pizza,
  index,
  onOrder,
}: {
  pizza: PizzaItem;
  index: number;
  onOrder: (p: PizzaItem) => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: (index % 6) * 0.07 }}
      className="relative group flex flex-col"
    >
      <div className="bg-white rounded-2xl overflow-hidden border border-black/6 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col h-full">
        {/* Gradient top bar on hover */}
        <div className="h-1 w-full bg-gradient-to-r from-[#EA1D25] via-[#F5C518] to-[#EA1D25] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        <div className="p-5 flex flex-col flex-1">
          {/* Top row: emoji + price */}
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="text-3xl leading-none">{pizza.icon}</span>
              {pizza.popular && (
                <Star size={12} className="text-[#F5C518] fill-[#F5C518] flex-shrink-0 mt-1" />
              )}
            </div>
            <div className="text-right">
              <p className="text-[0.65rem] text-[#9A9A9A] uppercase tracking-widest">From</p>
              <p className="font-accent text-2xl text-[#EA1D25] leading-none">£{pizza.price.toFixed(2)}</p>
            </div>
          </div>

          {/* Name */}
          <h3 className="font-display text-lg text-[#1A1A1A] group-hover:text-[#EA1D25] transition-colors duration-300 mb-1.5">
            {pizza.name}
          </h3>

          {/* Desc */}
          <p className="text-[#6B6B6B] text-sm leading-relaxed mb-3 flex-1 line-clamp-2">
            {pizza.desc}
          </p>

          {/* Tags */}
          {pizza.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-4">
              {pizza.tags.map((tag) => (
                <span
                  key={tag}
                  className={`text-[0.62rem] px-2 py-0.5 rounded-full border font-medium ${tagColors[tag] || "bg-gray-50 border-gray-200 text-gray-600"}`}
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Order button */}
          <motion.button
            onClick={() => onOrder(pizza)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="mt-auto w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-[#EA1D25]/25 text-[#EA1D25] text-sm font-semibold
              hover:bg-[#EA1D25] hover:text-white hover:border-[#EA1D25] hover:shadow-[0_4px_16px_rgba(200,16,46,0.3)]
              transition-all duration-250"
          >
            <ShoppingCart size={14} />
            Order This Pizza
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── CATERING MENU ─────────────────────────────── */
export default function CateringMenu() {
  const [activeCategory, setCategory] = useState<Category>("All");
  const [orderPizza, setOrderPizza] = useState<PizzaItem | null>(null);
  const [enquiry, setEnquiry] = useState<OrderItem[]>([]);
  const [showEnquiry, setShowEnquiry] = useState(false);
  const [toastPizza, setToastPizza] = useState<string | null>(null);

  const filtered =
    activeCategory === "All"
      ? pizzaMenu
      : pizzaMenu.filter((p) => p.category === activeCategory);

  const addToEnquiry = (item: OrderItem) => {
    setEnquiry(prev => {
      const existing = prev.find(i => i.name === item.name);
      if (existing) return prev.map(i => i.name === item.name ? { ...i, qty: i.qty + item.qty } : i);
      return [...prev, item];
    });
    setToastPizza(item.name);
    setTimeout(() => setToastPizza(null), 2500);
  };

  const totalPizzas = enquiry.reduce((s, i) => s + i.qty, 0);
  const totalCost   = enquiry.reduce((s, i) => s + i.qty * i.price, 0);

  const scrollToQuote = () =>
    document.querySelector("#quote")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="menu" className="relative py-16 md:py-24 overflow-hidden" style={{ background: '#FFFFFF' }}>
      {/* Subtle decorative gradient */}
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full blur-3xl pointer-events-none" style={{ background: 'rgba(234,29,37,0.04)' }} />

      <div className="section-container relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-10 md:mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="badge mb-4 mx-auto">
            <Flame size={12} />
            Our Menu
          </span>
          <h2 className="font-display text-3xl md:text-5xl text-[#1A1A1A] mb-4">
            Real{" "}
            <span className="text-gradient-red italic">ICCO Pizzas</span>
          </h2>
          <p className="text-[#6B6B6B] text-base md:text-lg max-w-xl mx-auto px-4">
            All pizzas are 12&quot;, made fresh to order. Prices direct from{" "}
            <a href="https://icco.co.uk/menu/" target="_blank" rel="noreferrer" className="text-[#EA1D25] hover:underline">icco.co.uk/menu</a>.
            Minimum catering order: 30 pizzas.
          </p>
          <div className="divider mx-auto mt-6" />
        </motion.div>

        {/* Category tabs — wraps on mobile */}
        <motion.div
          className="flex flex-wrap gap-2 mb-8 md:mb-12 justify-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`relative px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 whitespace-nowrap flex-shrink-0
                ${activeCategory === cat ? "text-white" : "text-[#6B6B6B] hover:text-[#1A1A1A]"}`}
            >
              {activeCategory === cat && (
                <motion.span
                  layoutId="activeCat"
                  className="absolute inset-0 bg-gradient-to-r from-[#EA1D25] to-[#B01219] rounded-full shadow-[0_4px_20px_rgba(200,16,46,0.35)]"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <span className="relative z-10">{cat}</span>
            </button>
          ))}
        </motion.div>

        {/* Pizza Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className="grid gap-4 md:gap-6"
            style={{ gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 280px), 1fr))" }}
          >
            {filtered.map((pizza, i) => (
              <PizzaCard
                key={pizza.name}
                pizza={pizza}
                index={i}
                onOrder={(p) => setOrderPizza(p)}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Price note */}
        <motion.div
          className="mt-8 bg-[#F8F5F2] rounded-xl p-4 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="text-[#6B6B6B] text-sm">
            💡 <strong>Catering pricing may differ</strong> — these are in-store menu prices from icco.co.uk.
            Contact us for bulk catering rates.
          </p>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="mt-10 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <button
            onClick={() => document.querySelector("#quote")?.scrollIntoView({ behavior: "smooth" })}
            className="btn-primary"
          >
            Discuss Custom Menu
            <ChevronRight size={16} />
          </button>
        </motion.div>
      </div>

      {/* ── Floating Enquiry Basket ── */}
      <AnimatePresence>
        {totalPizzas > 0 && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 sm:w-72 z-[9990]"
          >
            <div className="bg-white rounded-2xl shadow-2xl border border-[#C8102E]/20 overflow-hidden">
              <div className="h-1 bg-gradient-to-r from-[#C8102E] to-[#F5C518]" />
              <div className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <ShoppingCart size={16} className="text-[#C8102E]" />
                    <span className="font-semibold text-[#1A1A1A] text-sm">
                      Your Enquiry
                    </span>
                    <span className="bg-[#C8102E] text-white text-xs font-bold px-1.5 py-0.5 rounded-full">
                      {enquiry.length}
                    </span>
                  </div>
                  <button onClick={() => setShowEnquiry(!showEnquiry)} className="text-xs text-[#C8102E] font-medium">
                    {showEnquiry ? "Hide" : "View"}
                  </button>
                </div>

                <AnimatePresence>
                  {showEnquiry && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden mb-3"
                    >
                      <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                        {enquiry.map(item => (
                          <div key={item.name} className="flex justify-between text-xs">
                            <span className="text-[#4A4A4A]">{item.name} × {item.qty}</span>
                            <span className="text-[#C8102E] font-medium">£{(item.qty * item.price).toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs text-[#9A9A9A]">{totalPizzas} pizzas total</span>
                  <span className="font-semibold text-[#1A1A1A] text-sm">£{totalCost.toFixed(2)}</span>
                </div>

                <button
                  onClick={scrollToQuote}
                  className="btn-primary w-full justify-center py-3 text-xs"
                >
                  Request Quote
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Toast notification ── */}
      <AnimatePresence>
        {toastPizza && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-[10001] bg-[#1A1A1A] text-white text-sm font-medium px-4 py-2.5 rounded-full shadow-lg flex items-center gap-2"
          >
            <Check size={14} className="text-emerald-400" />
            {toastPizza} added to enquiry
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Order Modal ── */}
      <AnimatePresence>
        {orderPizza && (
          <OrderModal
            pizza={orderPizza}
            onClose={() => setOrderPizza(null)}
            onAdd={addToEnquiry}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
