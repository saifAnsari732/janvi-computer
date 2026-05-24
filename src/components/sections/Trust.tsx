"use client";

import { useEffect, useRef } from "react";
import { Users, Award, Sparkles } from "lucide-react";
import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";

function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest).toLocaleString());

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, value, {
        duration: 2.5,
        ease: "easeOut",
      });
      return controls.stop;
    }
  }, [isInView, count, value]);

  return <span ref={ref}><motion.span>{rounded}</motion.span>{suffix}</span>;
}

export default function Trust() {
  const stats = [
    {
      title: "Active Customers",
      desc: "Delivering standard devices and premium hardware repairs across regions.",
      icon: Users,
      value: 10000,
      suffix: "+",
      color: "from-blue-500 to-indigo-500",
    },
    {
      title: "Social Followers",
      desc: "An active digital community sharing reviews, updates, and custom setups.",
      icon: Sparkles,
      value: 50000,
      suffix: "+",
      color: "from-pink-500 to-purple-500",
    },
    {
      title: "Years Experience",
      desc: "Over fifteen years of dedicated tech hardware repairs and support.",
      icon: Award,
      value: 15,
      suffix: "+",
      color: "from-amber-500 to-orange-500",
    },
  ];

  return (
    <section className="relative py-24 px-4 md:px-8 overflow-hidden bg-[#EAF6FF]/20">
      
      {/* Background Soft blobs */}
      <div className="absolute top-[20%] right-[-10%] h-[350px] w-[350px] rounded-full bg-soft-purple opacity-30 blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-7xl relative z-10 space-y-16">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <h2 className="text-xs font-bold uppercase tracking-widest bg-gradient-to-r from-accent-blue to-accent-purple bg-clip-text text-transparent">
            Our Legacy
          </h2>
          <h3 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight leading-none">
            Built on Trust & Integrity
          </h3>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed">
            Janvi Computer has spent over a decade establishing premium hardware setups and chip repairs. Here is our story told in metrics.
          </p>
        </div>

        {/* Counter cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="group relative rounded-3xl p-8 bg-white/70 backdrop-blur-md border border-white hover:bg-white transition-all duration-300 shadow-md hover:shadow-xl hover:soft-glow-combined cursor-default overflow-hidden"
              >
                
                {/* Radiant border effect inside card */}
                <div className={`absolute -inset-px rounded-3xl bg-gradient-to-r ${stat.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 -z-10`} />

                {/* Animated counter icon */}
                <div className="h-12 w-12 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-700 shadow-sm mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="h-6 w-6 text-accent-purple" />
                </div>

                {/* Animated value count */}
                <div className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-2">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </div>

                <h4 className="text-lg font-bold text-slate-800 tracking-tight mb-2">
                  {stat.title}
                </h4>
                <p className="text-slate-600 text-xs leading-relaxed">
                  {stat.desc}
                </p>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
