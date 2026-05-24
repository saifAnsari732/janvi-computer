"use client";

import { useState, useEffect } from "react";
import { Menu, X, Search, ShoppingCart, Phone, Laptop } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Categories", href: "#categories" },
    { label: "Offers", href: "#offers" },
    { label: "Products", href: "#products" },
    { label: "Services", href: "#services" },
    { label: "Reels", href: "#reels" },
    { label: "Showroom", href: "#showroom" },
  ];

  return (
    <>
      <header
        className={`fixed left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled ? "top-0 px-0 md:px-0" : "top-11 px-4 md:px-8"
        }`}
      >
        <div
          className={`mx-auto transition-all duration-300 ${
            isScrolled
              ? "max-w-full rounded-none glass-panel-accent py-3.5 px-8 shadow-md border-b border-[#0EA5E9]/10"
              : "max-w-7xl rounded-full bg-white/30 backdrop-blur-3xl py-4 px-6 border border-white/20"
          }`}
        >
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#home" className="flex items-center gap-2.5 group">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#0EA5E9] to-[#8B5CF6] text-white shadow-md shadow-blue-500/10 transition-transform duration-300 group-hover:scale-110">
                <Laptop className="h-5.5 w-5.5" />
              </div>
              <div className="flex flex-col">
                <span className="font-sans text-base font-extrabold tracking-tight text-slate-900 leading-none">
                  Janvi Computer
                </span>
                <span className="font-sans text-[10px] font-semibold text-slate-500 tracking-wide mt-0.5">
                  Dudahi, Kushinagar
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="font-sans text-sm font-medium text-slate-600 transition-colors hover:text-accent-purple relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-gradient-to-r from-accent-blue to-accent-purple transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </nav>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-4">
              {/* Search button */}
              <button className="p-2 rounded-full text-slate-600 hover:text-[#8B5CF6] hover:bg-slate-50 transition-colors cursor-pointer">
                <Search className="h-5 w-5" />
              </button>

              {/* Cart button */}
              <button className="p-2 rounded-full text-slate-600 hover:text-[#8B5CF6] hover:bg-slate-50 transition-colors relative cursor-pointer">
                <ShoppingCart className="h-5 w-5" />
                <span className="absolute -top-0.5 -right-0.5 h-4.5 w-4.5 bg-[#8B5CF6] text-white text-[9px] font-black rounded-full flex items-center justify-center border border-white">
                  0
                </span>
              </button>

              {/* Call Now button */}
              <a
                href="tel:+917897629386"
                className="flex items-center gap-2 rounded-full border border-[#0EA5E9]/20 bg-slate-50 hover:bg-slate-100/80 px-4.5 py-2 text-sm font-bold text-slate-800 shadow-sm transition-all duration-300 hover:scale-105 cursor-pointer"
              >
                <Phone className="h-4 w-4 text-[#8B5CF6] fill-[#8B5CF6]/10" />
                <span>+91 7897629386</span>
              </a>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex md:hidden h-9 w-9 items-center justify-center rounded-full hover:bg-slate-100/50 transition-colors text-slate-800 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className={`fixed inset-x-4 z-40 md:hidden rounded-2xl glass-panel-accent p-6 shadow-xl shadow-purple-500/5 border border-white/50 transition-all duration-300 ${
              isScrolled ? "top-20" : "top-28"
            }`}
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-sans text-base font-semibold text-slate-700 py-2 border-b border-slate-100/50 hover:text-accent-purple transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="tel:+917897629386"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0EA5E9] to-[#8B5CF6] py-3 text-base font-bold text-white shadow-md transition-all active:scale-95 cursor-pointer"
              >
                <Phone className="h-5 w-5 fill-white" />
                <span>Call Us: +91 7897629386</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
