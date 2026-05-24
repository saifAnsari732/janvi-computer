"use client";

import { Laptop, Cpu, Headphones, Wrench, Printer } from "lucide-react";

export default function Categories() {
  const categories = [
    {
      title: "Laptops",
      subtitle: "Best Performance",
      icon: Laptop,
      bgColor: "bg-blue-50",
      iconColor: "text-blue-600",
      borderColor: "border-blue-100",
      hoverBg: "hover:bg-blue-100/60",
    },
    {
      title: "Gaming PCs",
      subtitle: "Built for Gamers",
      icon: Cpu,
      bgColor: "bg-purple-50",
      iconColor: "text-purple-600",
      borderColor: "border-purple-100",
      hoverBg: "hover:bg-purple-100/60",
    },
    {
      title: "Accessories",
      subtitle: "Essential Add-ons",
      icon: Headphones,
      bgColor: "bg-cyan-50",
      iconColor: "text-cyan-600",
      borderColor: "border-cyan-100",
      hoverBg: "hover:bg-cyan-100/60",
    },
    {
      title: "Repair Services",
      subtitle: "Expert Solutions",
      icon: Wrench,
      bgColor: "bg-amber-50",
      iconColor: "text-amber-600",
      borderColor: "border-amber-100",
      hoverBg: "hover:bg-amber-100/60",
    },
    {
      title: "Printers",
      subtitle: "Print with Quality",
      icon: Printer,
      bgColor: "bg-emerald-50",
      iconColor: "text-emerald-600",
      borderColor: "border-emerald-100",
      hoverBg: "hover:bg-emerald-100/60",
    },
  ];

  return (
    <section id="categories" className="relative py-14 px-4 md:px-8 bg-white border-t border-slate-100">
      <div className="mx-auto max-w-7xl relative z-10 space-y-8">
        
        {/* Section Header */}
        <div className="text-center space-y-2">
          <h2 className="text-xs font-bold uppercase tracking-widest bg-gradient-to-r from-accent-blue to-accent-purple bg-clip-text text-transparent">
            ✦ Explore ✦
          </h2>
          <h3 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
            Shop By Category
          </h3>
          <p className="text-slate-500 text-sm leading-relaxed max-w-lg mx-auto">
            Find the perfect tech for your needs from our wide range of premium products.
          </p>
        </div>

        {/* Categories Row — compact circular icons */}
        <div className="flex flex-wrap justify-center gap-6 md:gap-10">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <a
                key={cat.title}
                href="#products"
                className="group flex flex-col items-center gap-3 cursor-pointer"
              >
                {/* Icon Circle */}
                <div
                  className={`h-20 w-20 md:h-24 md:w-24 rounded-full ${cat.bgColor} ${cat.borderColor} border-2 flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg ${cat.hoverBg}`}
                >
                  <Icon className={`h-8 w-8 md:h-10 md:w-10 ${cat.iconColor} transition-transform duration-300 group-hover:scale-110`} />
                </div>

                {/* Label */}
                <div className="text-center">
                  <h4 className="text-sm font-bold text-slate-800 group-hover:text-slate-900 transition-colors">
                    {cat.title}
                  </h4>
                  <p className="text-[11px] text-slate-400 font-medium">
                    {cat.subtitle}
                  </p>
                </div>
              </a>
            );
          })}
        </div>

      </div>
    </section>
  );
}
