"use client";

import { MapPin, ShieldCheck, Heart, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Showroom() {
  return (
    <section id="showroom" className="relative py-24 px-4 md:px-8 overflow-hidden bg-slate-50">
      
      {/* Light background glowing mesh */}
      <div className="absolute inset-0 bg-gradient-to-r from-soft-blue/20 to-soft-purple/20 pointer-events-none" />

      <div className="mx-auto max-w-7xl relative z-10 space-y-16">
        
        {/* Title Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-widest bg-gradient-to-r from-accent-blue to-accent-purple bg-clip-text text-transparent">
              Visit Us Locally
            </h2>
            <h3 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight leading-none">
              Trusted Computer Shop in Dudahi
            </h3>
            <p className="max-w-2xl text-slate-600 text-sm md:text-base leading-relaxed">
              Step into our physical showroom in Dudahi. Experience our premium laptop line, test custom gaming rigs, explore genuine accessories, and meet our certified hardware repair specialists in person.
            </p>
          </div>
          
          <div className="lg:col-span-4 flex lg:justify-end">
            <div className="flex items-center gap-2 rounded-full bg-white px-5 py-2.5 shadow-md border border-slate-100">
              <MapPin className="h-4.5 w-4.5 text-accent-purple animate-bounce" />
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">Dudahi, Uttar Pradesh</span>
            </div>
          </div>
        </div>

        {/* Cinematic Image / Parallax Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Panel: Showroom Image with Parallax & Hover Glow */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-8 relative aspect-[16/9] rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/60 group"
          >
            {/* The generated showroom asset image */}
            <Image
              src="/showroom.png"
              alt="Janvi Computer Premium Showroom in Dudahi"
              fill
              className="object-cover transition-transform duration-1000 group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 66vw"
              priority
            />

            {/* Premium glass panel float overlay */}
            <div className="absolute bottom-6 left-6 right-6 z-20 glass-panel rounded-2xl p-5 md:p-6 border border-white/80 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-lg">
              <div className="space-y-1">
                <span className="text-[10px] font-black uppercase tracking-wider text-accent-purple flex items-center gap-1">
                  <Sparkles className="h-3 w-3 animate-pulse" />
                  Premium Experience Center
                </span>
                <h4 className="text-lg font-bold text-slate-800">
                  Janvi Computer & Accessories HQ
                </h4>
                <p className="text-slate-600 text-xs font-medium">
                  Main Market, Dudahi (Adjacent to Railway Crossing)
                </p>
              </div>
              <a
                href="https://wa.me/917897629386?text=Hi!%20I%20want%20to%20visit%20your%20Dudahi%20showroom."
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-slate-900 text-white font-sans text-xs font-bold uppercase tracking-wider px-5 py-3 hover:bg-slate-800 transition-all duration-300 hover:scale-105 active:scale-95 whitespace-nowrap cursor-pointer"
              >
                Get Directions
              </a>
            </div>
          </motion.div>

          {/* Right Panel: Trust Badges */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            
            {/* Trust Badge 1 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="glass-panel rounded-3xl p-6 border border-white/85 shadow-md flex items-start gap-4 hover:bg-white transition-colors duration-300"
            >
              <div className="h-12 w-12 rounded-2xl bg-[#EAF6FF] flex items-center justify-center text-accent-blue shadow-sm">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div className="space-y-1">
                <h4 className="text-base font-bold text-slate-800">100% Genuine Certified</h4>
                <p className="text-slate-600 text-xs leading-relaxed">
                  We supply only standard boxed products with official manufacturer warranties.
                </p>
              </div>
            </motion.div>

            {/* Trust Badge 2 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="glass-panel rounded-3xl p-6 border border-white/85 shadow-md flex items-start gap-4 hover:bg-white transition-colors duration-300"
            >
              <div className="h-12 w-12 rounded-2xl bg-[#F3EEFF] flex items-center justify-center text-accent-purple shadow-sm">
                <Heart className="h-6 w-6" />
              </div>
              <div className="space-y-1">
                <h4 className="text-base font-bold text-slate-800">Community Choice</h4>
                <p className="text-slate-600 text-xs leading-relaxed">
                  Serving over 10,000+ satisfied clients across Dudahi and surrounding regions.
                </p>
              </div>
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
}
