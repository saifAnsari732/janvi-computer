"use client";

import { Wrench, Monitor, HardDrive, Eye, Headphones } from "lucide-react";
import { motion } from "framer-motion";

export default function Services() {
  const services = [
    {
      title: "Laptop & MacBook Repair",
      desc: "Precision motherboard diagnostics, keyboard replacements, and certified chip-level work.",
      icon: Wrench,
      accent: "text-accent-blue bg-blue-50 border-blue-100",
    },
    {
      title: "Windows & OS Setup",
      desc: "Licensed OS installations, virus removals, driver optimisations, and full data backup/recovery.",
      icon: Monitor,
      accent: "text-accent-purple bg-purple-50 border-purple-100",
    },
    {
      title: "Gaming & Desktop Builds",
      desc: "High-spec components matching, liquid loops bending, neat cabling, and rigorous stress testing.",
      icon: HardDrive,
      accent: "text-emerald-500 bg-emerald-50 border-emerald-100",
    },
    {
      title: "CCTV surveillance Setup",
      desc: "High-definition IP cameras layout mapping, remote client configurations, and secure DVR wiring.",
      icon: Eye,
      accent: "text-rose-500 bg-rose-50 border-rose-100",
    },
    {
      title: "Accessories Pairing",
      desc: "Ergonomic configurations, device matching, wireless networks setups, and software alignments.",
      icon: Headphones,
      accent: "text-cyan-500 bg-cyan-50 border-cyan-100",
    },
  ];

  return (
    <section id="services" className="relative py-24 px-4 md:px-8 bg-gradient-to-b from-[#EAF6FF]/30 to-[#F3EEFF]/20 overflow-hidden">
      
      {/* Background Soft Blobs */}
      <div className="absolute bottom-[10%] left-[-10%] h-[350px] w-[350px] rounded-full bg-soft-blue opacity-40 blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-7xl relative z-10 space-y-16">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <h2 className="text-xs font-bold uppercase tracking-widest bg-gradient-to-r from-accent-blue to-accent-purple bg-clip-text text-transparent">
            Technical Support
          </h2>
          <h3 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight leading-none">
            Expert Hardware Services
          </h3>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed">
            Our certified computer engineers are equipped to solve standard software tasks and standard chip-level hardware repair diagnostics.
          </p>
        </div>

        {/* Services List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((serv, index) => {
            const Icon = serv.icon;
            return (
              <motion.div
                key={serv.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative glass-panel rounded-3xl p-8 hover:bg-white transition-all duration-300 shadow-md hover:shadow-xl hover:soft-glow-combined cursor-pointer border border-white/50"
              >
                {/* Service Icon Badge */}
                <div className={`h-14 w-14 rounded-2xl flex items-center justify-center border shadow-sm mb-6 ${serv.accent} group-hover:rotate-6 transition-transform duration-300`}>
                  <Icon className="h-7 w-7" />
                </div>

                {/* Service Info */}
                <h4 className="text-xl font-bold tracking-tight text-slate-800 mb-3 group-hover:text-accent-purple transition-colors duration-300">
                  {serv.title}
                </h4>
                
                <p className="text-slate-600 text-xs md:text-sm font-sans leading-relaxed">
                  {serv.desc}
                </p>

                {/* Floating glow bubble inside card */}
                <div className="absolute -bottom-2 -right-2 h-16 w-16 bg-gradient-to-br from-accent-blue/5 to-accent-purple/5 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
