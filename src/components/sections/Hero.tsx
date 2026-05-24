"use client";

import { ShoppingBag, Tag, MessageCircle, Laptop, Cpu, Shield, Zap, Award, CreditCard, Package } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative w-full flex flex-col items-center justify-center pt-32 pb-16 px-4 md:px-8 overflow-hidden bg-gradient-to-b from-[#FAF5FF]/30 via-white to-white"
    >
      {/* Background Soft Blobs */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[10%] left-[5%] h-[350px] w-[350px] rounded-full bg-soft-blue opacity-40 blur-[80px]" />
        <div className="absolute top-[20%] right-[5%] h-[400px] w-[400px] rounded-full bg-soft-purple opacity-40 blur-[90px]" />
      </div>

      <div className="mx-auto max-w-7xl w-full z-10 flex flex-col">
        {/* Main Grid: Content and Laptop */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
          {/* Left Side: Content */}
          <div className="lg:col-span-6 flex flex-col items-start text-left space-y-7">
            {/* Tagline */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-accent-blue/10 to-accent-purple/10 border border-accent-blue/20 px-4 py-1.5 text-xs md:text-sm font-semibold tracking-wide text-slate-800 shadow-sm"
            >
              <span className="text-amber-500">✨</span>
              <span>Next-Gen Tech Hub</span>
            </motion.div>

            {/* Heading */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-4"
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 leading-[1.08] font-sans">
                Next-Gen Computing <br />
                <span className="gradient-text">Custom Engineered</span>
              </h1>
              <p className="max-w-xl text-sm md:text-base text-slate-600 font-sans leading-relaxed">
                Experience computing at its absolute peak. From handpicked premium laptops to custom-forged liquid rigs and expert chip-level engineering—we build tech that empowers your digital legacy.
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-wrap items-center gap-4 w-full"
            >
              {/* Shop Now (Gradient Purple) */}
              <a
                href="#products"
                className="flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#5D3FD3] to-[#8B5CF6] hover:from-[#4B2EC3] hover:to-[#7A4BE5] text-white px-7 py-3.5 text-sm font-bold shadow-md shadow-[#5D3FD3]/20 hover:shadow-lg hover:shadow-[#5D3FD3]/30 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
              >
                <ShoppingBag className="h-4.5 w-4.5" />
                <span>Shop Now</span>
              </a>

              {/* Grab Offers (Outline) */}
              <a
                href="#offers"
                className="flex items-center justify-center gap-2 rounded-full bg-white border border-[#8B5CF6]/20 text-slate-700 hover:text-[#8B5CF6] hover:bg-slate-50 px-6 py-3.5 text-sm font-bold shadow-sm transition-all duration-300 hover:scale-105 cursor-pointer"
              >
                <Tag className="h-4.5 w-4.5 text-accent-blue" />
                <span>⚡ Grab Offers</span>
              </a>

              {/* Repair Chat (WhatsApp Green Outline) */}
              <a
                href="https://wa.me/917897629386?text=Hi!%20I%20want%20to%20consult%20about%20a%20repair%20from%20Janvi%20Computer."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-full bg-white border border-emerald-500/25 text-slate-700 hover:text-emerald-600 hover:bg-emerald-50 px-6 py-3.5 text-sm font-bold shadow-sm transition-all duration-300 hover:scale-105 cursor-pointer"
              >
                <MessageCircle className="h-4.5 w-4.5 fill-emerald-500/10 text-emerald-500" />
                <span>💬 Repair Chat</span>
              </a>
            </motion.div>

            {/* Trusted Badge Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-xs font-semibold text-slate-500 flex items-center gap-1.5"
            >
              <span>⭐</span>
              <span>Trusted by 5,000+ local customers in Kushinagar district.</span>
            </motion.p>
          </div>

          {/* Right Side: Interactive Pedestal & Laptop Visual */}
          <div className="lg:col-span-6 flex justify-center items-center relative h-[380px] md:h-[450px]">
            {/* Ambient Background Glow behind Laptop */}
            <div className="absolute h-64 w-64 md:h-80 md:w-80 rounded-full bg-gradient-to-tr from-[#0EA5E9]/15 to-[#8B5CF6]/15 blur-3xl animate-pulse-slow z-0" />

            {/* Pedestal Stand (3D Ellipse Platter) */}
            <div
              className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[280px] md:w-[380px] h-[32px] md:h-[40px] rounded-full bg-white/70 border border-slate-100 shadow-[0_15px_30px_rgba(0,0,0,0.06)] backdrop-blur-sm z-0"
              style={{
                transform: "rotateX(70deg)",
                boxShadow: "0 20px 40px rgba(139, 92, 246, 0.08)",
              }}
            >
              {/* Inner pedestal ring for lighting */}
              <div className="absolute inset-[3px] rounded-full border border-white/80 bg-gradient-to-b from-white/30 to-white/10" />
              {/* Pedestal light reflection */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-t from-accent-purple/10 to-transparent opacity-50 blur-[2px]" />
            </div>

            {/* Physical ASUS ROG Laptop Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1, type: "spring", stiffness: 45 }}
              className="relative z-10 w-[300px] md:w-[400px] flex items-center justify-center bottom-6"
            >
              <img
                src="/images/products/asus_rog.png"
                alt="Premium ASUS ROG Laptop"
                className="w-full h-auto object-contain drop-shadow-[0_25px_35px_rgba(0,0,0,0.18)] animate-float"
              />
            </motion.div>

            {/* Floating Info Card 1: Intel Core i9 CPU */}
            <motion.div
              animate={{
                y: [0, -8, 0],
              }}
              transition={{
                duration: 4.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute top-10 left-0 md:-left-8 z-20 bg-white/90 backdrop-blur-md shadow-[0_8px_20px_rgba(0,0,0,0.04)] rounded-2xl p-2.5 flex items-center gap-2.5 border border-slate-100/80 hover:scale-105 transition-transform"
            >
              <div className="h-8 w-8 rounded-xl bg-purple-50 flex items-center justify-center text-accent-purple">
                <Cpu className="h-4.5 w-4.5" />
              </div>
              <div>
                <div className="text-[9px] font-extrabold uppercase tracking-wide text-indigo-600">Processor</div>
                <div className="text-[10px] font-bold text-slate-800">Intel Core i9 CPU</div>
              </div>
            </motion.div>

            {/* Floating Info Card 2: RTX 4090 GPU */}
            <motion.div
              animate={{
                y: [0, 8, 0],
              }}
              transition={{
                duration: 4.8,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.4,
              }}
              className="absolute bottom-16 left-4 md:-left-4 z-20 bg-white/90 backdrop-blur-md shadow-[0_8px_20px_rgba(0,0,0,0.04)] rounded-2xl p-2.5 flex items-center gap-2.5 border border-slate-100/80 hover:scale-105 transition-transform"
            >
              <div className="h-8 w-8 rounded-xl bg-cyan-50 flex items-center justify-center text-accent-blue">
                <Laptop className="h-4.5 w-4.5" />
              </div>
              <div>
                <div className="text-[9px] font-extrabold uppercase tracking-wide text-cyan-600">Graphics</div>
                <div className="text-[10px] font-bold text-slate-800">RTX 4090 GPU</div>
              </div>
            </motion.div>

            {/* Floating Info Card 3: 32GB DDR5 RAM */}
            <motion.div
              animate={{
                y: [0, -6, 0],
              }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.8,
              }}
              className="absolute top-1/3 right-0 md:-right-8 z-20 bg-white/90 backdrop-blur-md shadow-[0_8px_20px_rgba(0,0,0,0.04)] rounded-2xl p-2.5 flex items-center gap-2.5 border border-slate-100/80 hover:scale-105 transition-transform"
            >
              <div className="h-8 w-8 rounded-xl bg-pink-50 flex items-center justify-center text-pink-500">
                <Shield className="h-4.5 w-4.5" />
              </div>
              <div>
                <div className="text-[9px] font-extrabold uppercase tracking-wide text-pink-500">Memory</div>
                <div className="text-[10px] font-bold text-slate-800">32GB DDR5 RAM</div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom trust badges row */}
        <div className="w-full mt-20 pt-10 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Badge 1: Authorized Products */}
          <div className="flex items-center gap-4.5 p-5 rounded-2xl bg-white/50 backdrop-blur-sm border border-slate-100 hover:bg-white hover:shadow-md hover:shadow-purple-500/[0.02] transition-all duration-300 cursor-default">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
              <Award className="h-6 w-6" />
            </div>
            <div>
              <h4 className="text-sm font-extrabold text-slate-800">Authorized Products</h4>
              <p className="text-[11px] font-semibold text-slate-500 mt-0.5 leading-tight">100% Genuine & Certified Brands</p>
            </div>
          </div>

          {/* Badge 2: Expert Repairs */}
          <div className="flex items-center gap-4.5 p-5 rounded-2xl bg-white/50 backdrop-blur-sm border border-slate-100 hover:bg-white hover:shadow-md hover:shadow-blue-500/[0.02] transition-all duration-300 cursor-default">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Laptop className="h-6 w-6" />
            </div>
            <div>
              <h4 className="text-sm font-extrabold text-slate-800">Expert Repairs</h4>
              <p className="text-[11px] font-semibold text-slate-500 mt-0.5 leading-tight">Certified Technicians & Quick Service</p>
            </div>
          </div>

          {/* Badge 3: EMI Options */}
          <div className="flex items-center gap-4.5 p-5 rounded-2xl bg-white/50 backdrop-blur-sm border border-slate-100 hover:bg-white hover:shadow-md hover:shadow-pink-500/[0.02] transition-all duration-300 cursor-default">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-pink-50 text-pink-500">
              <CreditCard className="h-6 w-6" />
            </div>
            <div>
              <h4 className="text-sm font-extrabold text-slate-800">EMI Options Available</h4>
              <p className="text-[11px] font-semibold text-slate-500 mt-0.5 leading-tight">Easy Financing & Zero Down Payment</p>
            </div>
          </div>

          {/* Badge 4: Top Brands */}
          <div className="flex items-center gap-4.5 p-5 rounded-2xl bg-white/50 backdrop-blur-sm border border-slate-100 hover:bg-white hover:shadow-md hover:shadow-amber-500/[0.02] transition-all duration-300 cursor-default">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
              <Package className="h-6 w-6" />
            </div>
            <div>
              <h4 className="text-sm font-extrabold text-slate-800">Top Brands</h4>
              <p className="text-[11px] font-semibold text-slate-500 mt-0.5 leading-tight">Best Prices & Deals in Kushinagar</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
