"use client";

import { Cpu, MessageCircle, MapPin, Phone, Mail } from "lucide-react";

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const FacebookIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const YoutubeIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z" />
    <polygon points="9.7 15 9.7 9 15 12 9.7 15" fill="currentColor" />
  </svg>
);

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gradient-to-t from-soft-blue/30 via-soft-purple/10 to-transparent pt-20 pb-8 px-4 md:px-8 border-t border-slate-150 overflow-hidden">
      
      {/* Background ambient glowing blobbies */}
      <div className="absolute bottom-0 right-1/4 h-[300px] w-[300px] bg-soft-purple opacity-30 blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-7xl relative z-10 space-y-16">
        
        {/* Footer Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          
          {/* Logo & Bio Info Column */}
          <div className="lg:col-span-4 space-y-6">
            <a href="#home" className="flex items-center gap-2 group w-max">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-accent-blue to-accent-purple text-white shadow-md shadow-blue-500/20 transition-transform duration-300 group-hover:scale-110">
                <Cpu className="h-6 w-6" />
              </div>
              <span className="font-sans text-xl font-bold tracking-tight text-slate-800">
                Janvi <span className="bg-gradient-to-r from-accent-blue to-accent-purple bg-clip-text text-transparent">Computer</span>
              </span>
            </a>
            
            <p className="text-slate-600 text-sm leading-relaxed max-w-sm">
              We empower local creators, gamers, and businesses with next-generation computers, custom battlestations, genuine accessories, and master diagnostic repairs.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 w-10 rounded-full bg-white border border-slate-200/50 flex items-center justify-center text-slate-600 hover:text-pink-600 hover:border-pink-200 hover:bg-pink-50 transition-all duration-300 hover:-translate-y-1 shadow-sm cursor-pointer"
              >
                <InstagramIcon className="h-4.5 w-4.5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 w-10 rounded-full bg-white border border-slate-200/50 flex items-center justify-center text-slate-600 hover:text-blue-600 hover:border-blue-200 hover:bg-blue-50 transition-all duration-300 hover:-translate-y-1 shadow-sm cursor-pointer"
              >
                <FacebookIcon className="h-4.5 w-4.5" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 w-10 rounded-full bg-white border border-slate-200/50 flex items-center justify-center text-slate-600 hover:text-red-600 hover:border-red-200 hover:bg-red-50 transition-all duration-300 hover:-translate-y-1 shadow-sm cursor-pointer"
              >
                <YoutubeIcon className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-2 space-y-6">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800">Ecosystem</h4>
            <ul className="space-y-3 font-sans text-sm font-medium text-slate-600">
              <li><a href="#home" className="hover:text-accent-purple transition-colors">Home Base</a></li>
              <li><a href="#categories" className="hover:text-accent-purple transition-colors">Categories</a></li>
              <li><a href="#offers" className="hover:text-accent-purple transition-colors">Viral Deals</a></li>
              <li><a href="#products" className="hover:text-accent-purple transition-colors">Products Grid</a></li>
            </ul>
          </div>

          {/* Support Links Column */}
          <div className="lg:col-span-2 space-y-6">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800">Help & Support</h4>
            <ul className="space-y-3 font-sans text-sm font-medium text-slate-600">
              <li><a href="#showroom" className="hover:text-accent-purple transition-colors">Our Showroom</a></li>
              <li><a href="#services" className="hover:text-accent-purple transition-colors">Tech Services</a></li>
              <li><a href="#testimonials" className="hover:text-accent-purple transition-colors">Testimonials</a></li>
              <li><a href="https://wa.me/917897629386" className="hover:text-accent-purple transition-colors">Warranty Claim</a></li>
            </ul>
          </div>

          {/* Location & Contact Column */}
          <div className="lg:col-span-4 space-y-6">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800">Showroom Coordinates</h4>
            <div className="space-y-4 font-sans text-sm text-slate-600 font-medium">
              <div className="flex items-start gap-3">
                <MapPin className="h-4.5 w-4.5 text-accent-purple flex-shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  Janvi Computer & Accessories, Main Market, Dudahi (Near Railway Crossing), Kushinagar, Uttar Pradesh - 274302
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4.5 w-4.5 text-accent-blue flex-shrink-0" />
                <span>+91 78976 29386</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4.5 w-4.5 text-accent-purple flex-shrink-0" />
                <span>info@janvicomputer.com</span>
              </div>
            </div>

            {/* Glowing WhatsApp Action button */}
            <a
              href="https://wa.me/917897629386"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-emerald-500/10 hover:shadow-lg transition-all duration-300 w-max hover:scale-105 active:scale-95 cursor-pointer"
            >
              <MessageCircle className="h-4.5 w-4.5 fill-white" />
              <span>Connect on WhatsApp</span>
            </a>
          </div>

        </div>

        {/* Footer Bottom copyright */}
        <div className="border-t border-slate-200/50 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 font-sans text-xs font-medium text-slate-500">
          <p>© {currentYear} Janvi Computer & Accessories. All rights reserved.</p>
          <p>
            Designed with precision for a <span className="bg-gradient-to-r from-accent-blue to-accent-purple bg-clip-text text-transparent font-bold">Futuristic Light UI</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
