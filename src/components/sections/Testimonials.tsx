"use client";

import { Quote, Star, ThumbsUp } from "lucide-react";
import { motion } from "framer-motion";

const reviews = [
  {
    name: "Amit Sharma",
    role: "Software Developer",
    location: "Gorakhpur",
    initial: "A",
    color: "from-[#4285F4] to-[#0EA5E9]",
    text: "Purchased my custom development workstation from Janvi Computer. The liquid cooling keeps it completely silent under heavy loads. Incredible customer support and delivery!",
    rating: 5,
    helpful: 24,
  },
  {
    name: "Priyanka Rai",
    role: "Graphic Designer",
    location: "Kushinagar",
    initial: "P",
    color: "from-[#7C3AED] to-[#EC4899]",
    text: "The MacBook Pro recommendation was spot-on! They helped me compare every spec right in the Dudahi showroom. Setup was done same day. Excellent service, 100% recommended.",
    rating: 5,
    helpful: 31,
  },
  {
    name: "Rajesh K. Gupta",
    role: "Business Owner",
    location: "Dudahi",
    initial: "R",
    color: "from-[#34A853] to-[#0EA5E9]",
    text: "Got our full CCTV setup and printing network installed by Janvi Computer. Fast, very reasonable rates, and everything works perfectly. Best tech shop in Dudahi!",
    rating: 5,
    helpful: 18,
  },
  {
    name: "Aditya Singh",
    role: "Hardcore Gamer",
    location: "Deoria",
    initial: "A",
    color: "from-[#FBBC05] to-[#F97316]",
    text: "Custom gaming rig is out of this world! They sourced the RTX 4080 at great prices, did clean cable routing and now I'm hitting 240fps. Absolute legends!",
    rating: 5,
    helpful: 47,
  },
  {
    name: "Sunita Devi",
    role: "School Teacher",
    location: "Padrauna",
    initial: "S",
    color: "from-[#EA4335] to-[#7C3AED]",
    text: "Bought an HP laptop for my online classes. They installed all the required software, gave training, and even helped after purchase. Very caring and professional team!",
    rating: 5,
    helpful: 15,
  },
  {
    name: "Vikram Pandey",
    role: "CA Professional",
    location: "Kasia",
    initial: "V",
    color: "from-[#4285F4] to-[#34A853]",
    text: "Needed a reliable office setup for my CA firm. Janvi Computer recommended the perfect Dell XPS bundle with printer. Setup in 2 hours, flawless operation since day one!",
    rating: 5,
    helpful: 22,
  },
];

function ReviewCard({ rev }: { rev: typeof reviews[0] }) {
  return (
    <div className="w-80 flex-shrink-0 rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/60 p-6 flex flex-col gap-4 transition-all duration-300 group cursor-default">
      {/* Top accent line */}
      <div className={`h-0.5 w-12 rounded-full bg-gradient-to-r ${rev.color} group-hover:w-full transition-all duration-500`} />

      {/* Quote icon + Stars */}
      <div className="flex items-center justify-between">
        <div className="h-8 w-8 rounded-lg bg-[#EAF2FF] flex items-center justify-center">
          <Quote className="h-4 w-4 text-[#4285F4]" />
        </div>
        <div className="flex items-center gap-0.5">
          {[...Array(rev.rating)].map((_, i) => (
            <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
          ))}
        </div>
      </div>

      {/* Review Text */}
      <p className="text-slate-600 text-sm leading-relaxed flex-1">
        &ldquo;{rev.text}&rdquo;
      </p>

      {/* Footer: Avatar + Name + Helpful */}
      <div className="flex items-center justify-between pt-3 border-t border-slate-100">
        <div className="flex items-center gap-3">
          <div className={`h-9 w-9 rounded-full bg-gradient-to-br ${rev.color} flex items-center justify-center text-white font-bold text-sm shadow-md flex-shrink-0`}>
            {rev.initial}
          </div>
          <div>
            <p className="text-sm font-bold text-slate-800 leading-none">{rev.name}</p>
            <p className="text-[11px] text-slate-400 font-medium mt-0.5">{rev.role} · {rev.location}</p>
          </div>
        </div>
        <div className="flex items-center gap-1 text-[11px] text-slate-400 font-medium bg-slate-50 px-2.5 py-1 rounded-full border border-slate-100">
          <ThumbsUp className="h-3 w-3" />
          <span>{rev.helpful}</span>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const doubled = [...reviews, ...reviews];

  return (
    <section id="testimonials" className="relative py-20 overflow-hidden bg-gradient-to-b from-white via-[#EAF6FF]/20 to-white">

      {/* Background blobs */}
      <div className="absolute top-0 left-1/4 h-64 w-64 rounded-full bg-[#EAF6FF] opacity-60 blur-[80px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 h-64 w-64 rounded-full bg-[#F3EEFF] opacity-50 blur-[80px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 md:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-[#EAF2FF] text-[#4285F4] text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4"
          >
            <Star className="h-3 w-3 fill-[#4285F4]" /> Customer Reviews
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight mb-3"
          >
            Trusted by{" "}
            <span className="bg-gradient-to-r from-[#4285F4] via-[#7C3AED] to-[#0EA5E9] bg-clip-text text-transparent">
              10,000+ Customers
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-500 text-sm max-w-xl mx-auto"
          >
            From students to businesses — here's what real customers across Kushinagar say about Janvi Computer & Accessories.
          </motion.p>
        </div>

        {/* Rating Summary Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-6 mb-12"
        >
          {[
            { label: "Google Rating", value: "4.9★", sub: "Based on 200+ reviews", color: "text-[#4285F4]" },
            { label: "Happy Customers", value: "10K+", sub: "Across Kushinagar", color: "text-[#34A853]" },
            { label: "Satisfaction Rate", value: "98%", sub: "Would recommend us", color: "text-[#7C3AED]" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col items-center bg-white border border-slate-100 rounded-2xl px-6 py-4 shadow-sm min-w-[140px]">
              <span className={`text-2xl font-black ${stat.color}`}>{stat.value}</span>
              <span className="text-xs font-bold text-slate-700 mt-0.5">{stat.label}</span>
              <span className="text-[11px] text-slate-400">{stat.sub}</span>
            </div>
          ))}
        </motion.div>

      </div>

      {/* Full-width infinite marquee */}
      <div className="relative w-full overflow-hidden py-3 group">
        {/* Left fade */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        {/* Right fade */}
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        <div className="flex w-max gap-6 animate-marquee group-hover:[animation-play-state:paused]">
          {doubled.map((rev, i) => (
            <ReviewCard key={`${rev.name}-${i}`} rev={rev} />
          ))}
        </div>
      </div>

      {/* Second row marquee (reverse) */}
      <div className="relative w-full overflow-hidden py-3 mt-4 group">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        <div className="flex w-max gap-6 animate-marquee-reverse group-hover:[animation-play-state:paused]">
          {[...doubled].reverse().map((rev, i) => (
            <ReviewCard key={`rev2-${rev.name}-${i}`} rev={rev} />
          ))}
        </div>
      </div>

    </section>
  );
}
