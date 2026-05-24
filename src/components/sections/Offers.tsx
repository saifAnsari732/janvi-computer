"use client";

import { useState, useEffect, useRef } from "react";
import { 
  Heart, MessageCircle, Share2, Play, Pause, X, ChevronLeft, ChevronRight, 
  Send, Users, Sparkles, Flame, Percent, Volume2, VolumeX, PhoneCall
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Offers() {
  const offers = [
    {
      title: "Student Deals",
      subtitle: "Flat 10% Off",
      tagline: "#BackToCollege Special 🎓",
      views: "125K Views",
      bgGradient: "from-blue-500 via-sky-400 to-indigo-500",
      accentIcon: Users,
      badgeText: "STUDENTS ONLY",
      engagement: { hearts: 4800, comments: 240 },
      image: "/images/products/macbook_pro.png",
      whatsappText: "Hi! I am interested in the Student Deal (Flat 10% Off) on your website. Please let me know how to claim it!",
    },
    {
      title: "Exchange Offers",
      subtitle: "Up to ₹15,000 Val",
      tagline: "Upgrade instantly! Old for New 🔄",
      views: "189K Views",
      bgGradient: "from-purple-600 via-pink-400 to-accent-purple",
      accentIcon: Flame,
      badgeText: "LIMITED PERIOD",
      engagement: { hearts: 6200, comments: 312 },
      image: "/images/products/hp_pavilion.png",
      whatsappText: "Hi Janvi Computer! I want to upgrade my old laptop. Please tell me more about your Exchange Offer (Up to Rs 15,000 value).",
    },
    {
      title: "Festival Deals",
      subtitle: "Mega discounts active!",
      tagline: "Celebrate with premium tech ✨",
      views: "240K Views",
      bgGradient: "from-amber-500 via-orange-400 to-rose-500",
      accentIcon: Sparkles,
      badgeText: "FESTIVAL RUSH",
      engagement: { hearts: 8900, comments: 450 },
      image: "/images/products/liquid_pc.png",
      whatsappText: "Hello! I am looking to buy during your Festival Deals. Can you send me the latest price list and catalog?",
    },
    {
      title: "Combo Bundles",
      subtitle: "Save up to 25%",
      tagline: "Buy laptop, get premium accessories 🎁",
      views: "98K Views",
      bgGradient: "from-teal-500 via-emerald-400 to-blue-600",
      accentIcon: Percent,
      badgeText: "POPULAR BUNDLE",
      engagement: { hearts: 5400, comments: 198 },
      image: "/images/products/logitech_mouse.png",
      whatsappText: "Hi! I want to buy a laptop combo bundle with premium accessories. Please share the pricing details.",
    },
  ];

  const initialComments = [
    [
      { user: "rahul_singh", text: "Got 10% off on my Acer Aspire! Best student deal in Kushinagar district! 🎓🚀" },
      { user: "amit_mishra", text: "Is this valid for college students? -> Yes, just show your ID card! 🙌" },
    ],
    [
      { user: "vikas_verma", text: "Exchanged my old Core i3 laptop for a new Ryzen 5, got very good value! 🔄💯" },
      { user: "pooja_sharma", text: "Excellent exchange scheme, smooth transaction." },
    ],
    [
      { user: "neeraj_kumar", text: "Gaming rigs are super cheap during this festival deal! Ordered one. ⚡🔥" },
      { user: "sunita_rao", text: "Bought HP laptop for my son, got free keyboard and mouse comb. Highly recommended!" },
    ],
    [
      { user: "deepak_k", text: "Amazing bundle! Got Macbook Pro and Logitech mouse together for 15% discount. 😍" },
      { user: "priya_singh", text: "Can we customize the bundle items? -> Yes, WhatsApp them they will customize it for you! 👍" },
    ]
  ];

  // State Management
  const [activeReelIndex, setActiveReelIndex] = useState<number | null>(null);
  const [likedOffers, setLikedOffers] = useState<number[]>([]);
  const [showHeartPop, setShowHeartPop] = useState(false);
  const [showShareToast, setShowShareToast] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [showCommentsDrawer, setShowCommentsDrawer] = useState(false);
  const [comments, setComments] = useState(initialComments);
  const [newComment, setNewComment] = useState("");

  // Progress Bar Auto-Advance Timer
  useEffect(() => {
    if (activeReelIndex === null || isPaused) return;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          handleNextReel();
          return 0;
        }
        return prev + 1; // 1% every 50ms = 5 seconds total duration
      });
    }, 50);

    return () => clearInterval(timer);
  }, [activeReelIndex, isPaused]);

  const handleNextReel = () => {
    setProgress(0);
    setActiveReelIndex((prev) => {
      if (prev === null) return null;
      if (prev === offers.length - 1) return 0;
      return prev + 1;
    });
  };

  const handlePrevReel = () => {
    setProgress(0);
    setActiveReelIndex((prev) => {
      if (prev === null) return null;
      if (prev === 0) return offers.length - 1;
      return prev - 1;
    });
  };

  const handleDoubleTap = (index: number) => {
    setShowHeartPop(true);
    setTimeout(() => setShowHeartPop(false), 800);
    if (!likedOffers.includes(index)) {
      setLikedOffers((prev) => [...prev, index]);
    }
  };

  const toggleLike = (index: number) => {
    if (likedOffers.includes(index)) {
      setLikedOffers((prev) => prev.filter((i) => i !== index));
    } else {
      setLikedOffers((prev) => [...prev, index]);
      setShowHeartPop(true);
      setTimeout(() => setShowHeartPop(false), 800);
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setShowShareToast(true);
    setTimeout(() => setShowShareToast(false), 2000);
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || activeReelIndex === null) return;
    const updated = [...comments];
    updated[activeReelIndex] = [
      ...updated[activeReelIndex],
      { user: "visitor_kushinagar", text: newComment.trim() }
    ];
    setComments(updated);
    setNewComment("");
  };

  return (
    <section id="offers" className="relative py-24 px-4 md:px-8 overflow-hidden bg-gradient-to-b from-white to-[#EAF6FF]/30">
      
      {/* Background ambient light */}
      <div className="absolute right-0 top-1/4 h-[300px] w-[300px] rounded-full bg-soft-purple opacity-40 blur-[80px] pointer-events-none" />
      
      <div className="mx-auto max-w-7xl relative z-10 space-y-16">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <h2 className="text-xs font-bold uppercase tracking-widest bg-gradient-to-r from-accent-blue to-accent-purple bg-clip-text text-transparent">
            Today's Viral Highlights
          </h2>
          <h3 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight">
            Trending Offers Feed
          </h3>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed">
            Click any offer to open our **Interactive Stories Player**! Double-tap to drop a heart, view comments, and claim exclusive discounts instantly.
          </p>
        </div>

        {/* Video Reel Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {offers.map((offer, index) => {
            const Icon = offer.accentIcon;
            const isLiked = likedOffers.includes(index);
            
            return (
              <motion.div
                key={offer.title}
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                onClick={() => {
                  setActiveReelIndex(index);
                  setProgress(0);
                  setIsPaused(false);
                }}
                className="relative aspect-[9/16] rounded-[2.2rem] overflow-hidden shadow-md hover:shadow-2xl hover:shadow-[#8B5CF6]/15 transition-all duration-300 group cursor-pointer border-2 border-white/60"
              >
                {/* Simulated Video Reel Background (Gradient) */}
                <div className={`absolute inset-0 bg-gradient-to-tr ${offer.bgGradient} transition-transform duration-700 group-hover:scale-105`} />

                {/* Ambient floating blurred graphic */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-10 opacity-30 group-hover:opacity-40 transition-opacity">
                  <img
                    src={offer.image}
                    alt={offer.title}
                    className="w-2/3 h-auto object-contain transform rotate-12 scale-110"
                  />
                </div>

                {/* Dark shading */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/10 to-slate-900/25 z-0" />

                {/* Top Label Badge */}
                <div className="absolute top-6 left-6 right-6 flex justify-between items-center z-20">
                  <span className="glass-panel text-[9px] font-extrabold uppercase tracking-widest text-slate-800 px-3 py-1 rounded-full border border-white/50 bg-white/40">
                    {offer.badgeText}
                  </span>
                  <div className="h-8 w-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/10 group-hover:scale-110 transition-transform">
                    <Play className="h-3 w-3 fill-white ml-0.5 animate-pulse" />
                  </div>
                </div>

                {/* Bottom Caption Area */}
                <div className="absolute bottom-6 left-6 right-16 z-20 text-white flex flex-col space-y-1.5">
                  <div className="flex items-center gap-1 text-[9px] font-bold text-white/80 bg-white/15 backdrop-blur-md rounded-full px-2.5 py-0.5 w-max border border-white/10">
                    <Icon className="h-3 w-3 text-yellow-300" />
                    <span>⚡ Click to Play</span>
                  </div>

                  <h4 className="text-xl font-black tracking-tight leading-none text-white font-sans mt-1">
                    {offer.title}
                  </h4>
                  <h5 className="text-xs font-bold text-yellow-300 font-sans">
                    {offer.subtitle}
                  </h5>
                  <p className="text-[10px] text-white/80 font-medium leading-relaxed font-sans line-clamp-2">
                    {offer.tagline}
                  </p>

                  <div className="text-[9px] text-white/50 font-bold pt-1">
                    {offer.views} • {offer.engagement.hearts + (isLiked ? 1 : 0)} Likes
                  </div>
                </div>

                {/* Interactive Action Sidebar inside grid card */}
                <div className="absolute bottom-6 right-4 z-20 flex flex-col items-center gap-4 text-white">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleLike(index);
                    }}
                    className="flex flex-col items-center gap-0.5 group/btn"
                  >
                    <div className={`h-9.5 w-9.5 rounded-full backdrop-blur-md flex items-center justify-center transition-all border border-white/10 ${isLiked ? 'bg-red-500 text-white' : 'bg-white/10 hover:bg-red-500/20 text-white'}`}>
                      <Heart className={`h-4 w-4 ${isLiked ? 'fill-current' : 'fill-none'}`} />
                    </div>
                    <span className="text-[8px] font-bold text-white/80">{offer.engagement.hearts + (isLiked ? 1 : 0)}</span>
                  </button>

                  <div className="flex flex-col items-center gap-0.5">
                    <div className="h-9.5 w-9.5 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/10">
                      <MessageCircle className="h-4 w-4 fill-none" />
                    </div>
                    <span className="text-[8px] font-bold text-white/80">{offer.engagement.comments}</span>
                  </div>
                </div>

                {/* Hover Play Circle Layer */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                  <div className="h-14 w-14 rounded-full bg-white/30 backdrop-blur-md border border-white/40 flex items-center justify-center text-white scale-75 group-hover:scale-100 transition-all duration-300 shadow-md">
                    <Play className="h-6 w-6 fill-white ml-0.5" />
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>
      </div>

      {/* FULLSCREEN REEL / STORY PLAYER MODAL */}
      <AnimatePresence>
        {activeReelIndex !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-lg">
            
            {/* Ambient Modal Backdrop Close Click */}
            <div 
              className="absolute inset-0 z-0 cursor-zoom-out" 
              onClick={() => {
                setActiveReelIndex(null);
                setShowCommentsDrawer(false);
              }}
            />

            {/* Main Phone-style Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="relative z-10 aspect-[9/16] w-full max-w-[390px] h-[92vh] max-h-[760px] bg-slate-900 rounded-[2.5rem] overflow-hidden border-[6px] border-slate-800 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] flex flex-col justify-between"
            >
              {/* Auto-play Active Visual Card */}
              <div 
                className={`absolute inset-0 bg-gradient-to-tr ${offers[activeReelIndex].bgGradient} z-0`}
                onDoubleClick={() => handleDoubleTap(activeReelIndex)}
              >
                {/* Simulated Playing Video Flow (Image floating in neon gradients) */}
                <div className="absolute inset-0 flex items-center justify-center select-none z-10 py-20 pointer-events-none">
                  <motion.div
                    animate={{
                      y: [0, -12, 0],
                      rotate: [12, 8, 12]
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="w-3/4 max-w-[240px] drop-shadow-[0_20px_40px_rgba(0,0,0,0.3)]"
                  >
                    <img
                      src={offers[activeReelIndex].image}
                      alt={offers[activeReelIndex].title}
                      className="w-full h-auto object-contain"
                    />
                  </motion.div>
                </div>

                {/* Dark Vignette shading */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-slate-950/45 z-0" />
              </div>

              {/* TOP HEADER CONTROLS (Progress bars & profile metadata) */}
              <div className="relative z-20 w-full p-4 space-y-3.5 bg-gradient-to-b from-black/60 to-transparent">
                
                {/* 1. Progress Bars Indicator */}
                <div className="flex w-full gap-1.5 h-1">
                  {offers.map((_, i) => (
                    <div 
                      key={`bar-${i}`}
                      className="flex-1 h-full rounded-full bg-white/20 overflow-hidden cursor-pointer"
                      onClick={() => {
                        setProgress(0);
                        setActiveReelIndex(i);
                      }}
                    >
                      <div 
                        className="h-full bg-white transition-all duration-75"
                        style={{
                          width: 
                            i < activeReelIndex 
                              ? "100%" 
                              : i === activeReelIndex 
                                ? `${progress}%` 
                                : "0%"
                        }}
                      />
                    </div>
                  ))}
                </div>

                {/* 2. Metadata Info bar */}
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2.5">
                    {/* Circle avatar logo */}
                    <div className="h-8.5 w-8.5 rounded-full bg-gradient-to-tr from-[#0EA5E9] to-[#8B5CF6] p-0.5 border border-white/30">
                      <div className="h-full w-full rounded-full bg-slate-950 flex items-center justify-center text-[9px] font-black text-white">
                        JC
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] font-black text-white flex items-center gap-1 leading-none">
                        <span>janvicomputer01</span>
                        <span className="text-[8px] bg-sky-500 text-white rounded-full p-0.5">✓</span>
                      </div>
                      <div className="text-[9px] font-bold text-white/60 leading-none mt-1">Sponsored • Live Offer</div>
                    </div>
                  </div>

                  {/* Actions buttons */}
                  <div className="flex items-center gap-2">
                    {/* Play/Pause Button */}
                    <button 
                      onClick={() => setIsPaused(!isPaused)}
                      className="p-1.5 rounded-full bg-white/10 backdrop-blur-md text-white border border-white/5 hover:bg-white/20 transition-all cursor-pointer"
                    >
                      {isPaused ? <Play className="h-3.5 w-3.5 fill-white" /> : <Pause className="h-3.5 w-3.5 fill-white" />}
                    </button>
                    {/* Close Button */}
                    <button 
                      onClick={() => {
                        setActiveReelIndex(null);
                        setShowCommentsDrawer(false);
                      }}
                      className="p-1.5 rounded-full bg-white/15 backdrop-blur-md text-white border border-white/10 hover:bg-white/25 transition-all cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* MIDDLE TAP REGIONS FOR FORWARD/BACK (Overlay regions hidden on phone visual) */}
              <div className="absolute inset-x-0 top-16 bottom-32 z-10 flex pointer-events-auto">
                <div 
                  className="w-1/3 h-full cursor-w-resize" 
                  onClick={handlePrevReel} 
                  title="Previous Story" 
                />
                <div 
                  className="w-1/3 h-full" 
                  onClick={() => handleDoubleTap(activeReelIndex)} 
                  title="Double tap to Like" 
                />
                <div 
                  className="w-1/3 h-full cursor-e-resize" 
                  onClick={handleNextReel} 
                  title="Next Story" 
                />
              </div>

              {/* DOUBLE TAP FLOATING HEART ZOOMING OVERLAY */}
              <AnimatePresence>
                {showHeartPop && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: [0, 1.3, 1], opacity: [0, 1, 0] }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="absolute inset-0 m-auto h-24 w-24 flex items-center justify-center z-30 pointer-events-none"
                  >
                    <Heart className="h-20 w-20 text-rose-500 fill-rose-500 drop-shadow-[0_10px_20px_rgba(244,63,94,0.4)]" />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* RIGHT ACTIONS COLUMN BAR (Like, Comments, Share, WhatsApp) */}
              <div className="absolute right-3.5 bottom-32 z-20 flex flex-col items-center gap-4 text-white">
                
                {/* Like Button */}
                <button 
                  onClick={() => toggleLike(activeReelIndex)}
                  className="flex flex-col items-center gap-0.5 group cursor-pointer"
                >
                  <div className={`h-11 w-11 rounded-full backdrop-blur-md flex items-center justify-center transition-all border border-white/10 shadow-md ${likedOffers.includes(activeReelIndex) ? 'bg-red-500 text-white' : 'bg-white/10 hover:bg-red-500/25 text-white'}`}>
                    <Heart className={`h-5 w-5 ${likedOffers.includes(activeReelIndex) ? 'fill-current' : 'fill-none'}`} />
                  </div>
                  <span className="text-[9px] font-bold text-white/95">
                    {offers[activeReelIndex].engagement.hearts + (likedOffers.includes(activeReelIndex) ? 1 : 0)}
                  </span>
                </button>

                {/* Comment button */}
                <button 
                  onClick={() => {
                    setShowCommentsDrawer(true);
                    setIsPaused(true);
                  }}
                  className="flex flex-col items-center gap-0.5 group cursor-pointer"
                >
                  <div className="h-11 w-11 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center hover:bg-white/20 transition-all border border-white/10 shadow-md">
                    <MessageCircle className="h-5 w-5 fill-none" />
                  </div>
                  <span className="text-[9px] font-bold text-white/95">{comments[activeReelIndex].length}</span>
                </button>

                {/* Share Button */}
                <button 
                  onClick={handleShare}
                  className="flex flex-col items-center gap-0.5 group cursor-pointer"
                >
                  <div className="h-11 w-11 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center hover:bg-white/20 transition-all border border-white/10 shadow-md">
                    <Share2 className="h-5 w-5" />
                  </div>
                  <span className="text-[9px] font-bold text-white/95">Share</span>
                </button>

                {/* Call Support Button */}
                <a 
                  href="tel:+917897629386"
                  className="flex flex-col items-center gap-0.5 group cursor-pointer"
                >
                  <div className="h-11 w-11 rounded-full bg-gradient-to-tr from-[#0EA5E9] to-[#8B5CF6] flex items-center justify-center border border-white/15 shadow-md hover:scale-110 transition-transform">
                    <PhoneCall className="h-5 w-5 text-white" />
                  </div>
                  <span className="text-[9px] font-bold text-white/95">Call</span>
                </a>
              </div>

              {/* SLEEK SUB-DRAWER FOR COMMENTS INSIDE REEL CONTAINER */}
              <AnimatePresence>
                {showCommentsDrawer && (
                  <motion.div
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "100%" }}
                    transition={{ type: "spring", damping: 25, stiffness: 220 }}
                    className="absolute inset-x-0 bottom-0 h-[62%] bg-slate-900 rounded-t-[2.2rem] border-t border-slate-800 z-30 flex flex-col p-4.5 select-none shadow-[0_-15px_30px_rgba(0,0,0,0.5)]"
                  >
                    {/* Drawer Handle */}
                    <div className="w-12 h-1 bg-slate-700 rounded-full mx-auto mb-4.5 cursor-pointer" onClick={() => {
                      setShowCommentsDrawer(false);
                      setIsPaused(false);
                    }} />

                    {/* Drawer Title info */}
                    <div className="flex justify-between items-center border-b border-slate-800 pb-3 mb-3">
                      <span className="text-xs font-black text-white">Comments ({comments[activeReelIndex].length})</span>
                      <button 
                        onClick={() => {
                          setShowCommentsDrawer(false);
                          setIsPaused(false);
                        }}
                        className="text-[10px] font-bold text-slate-400 hover:text-white"
                      >
                        Close
                      </button>
                    </div>

                    {/* Comments scroll area */}
                    <div className="flex-1 overflow-y-auto space-y-3.5 pr-1 max-h-[220px]">
                      {comments[activeReelIndex].map((c, i) => (
                        <div key={`c-${i}`} className="text-left text-xs leading-normal">
                          <div className="font-extrabold text-indigo-400 leading-none">@{c.user}</div>
                          <div className="text-slate-200 mt-1 font-medium leading-relaxed">{c.text}</div>
                        </div>
                      ))}
                    </div>

                    {/* Submit Comment Input form */}
                    <form onSubmit={handleAddComment} className="flex gap-2 border-t border-slate-800 pt-3 mt-2">
                      <input 
                        type="text" 
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        placeholder="Write a supportive comment..." 
                        className="flex-1 bg-slate-800/80 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 font-sans focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                      />
                      <button 
                        type="submit"
                        className="p-2.5 rounded-xl bg-gradient-to-r from-accent-blue to-accent-purple text-white hover:scale-105 transition-all cursor-pointer flex items-center justify-center"
                      >
                        <Send className="h-3.5 w-3.5 fill-white" />
                      </button>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* BOTTOM METADATA CAPTION & CTAS (Title, tags, and pulsing Claim WhatsApp CTA) */}
              <div className="relative z-20 w-full p-5 space-y-4 bg-gradient-to-t from-black/90 via-black/40 to-transparent">
                
                {/* Caption labels */}
                <div className="text-left space-y-1 select-none">
                  <h4 className="text-lg font-black text-white leading-none font-sans">
                    {offers[activeReelIndex].title}
                  </h4>
                  <h5 className="text-xs font-bold text-yellow-300 font-sans leading-none mt-0.5">
                    {offers[activeReelIndex].subtitle}
                  </h5>
                  <p className="text-[11px] text-slate-300 font-semibold leading-relaxed font-sans mt-2">
                    {offers[activeReelIndex].tagline}
                  </p>
                </div>

                {/* Big WhatsApp Claim Button */}
                <a
                  href={`https://wa.me/917897629386?text=${encodeURIComponent(offers[activeReelIndex].whatsappText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2.5 w-full rounded-2xl bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 py-3.5 text-xs font-black text-white tracking-wider uppercase shadow-md shadow-emerald-600/20 active:scale-98 transition-all relative overflow-hidden animate-pulse-slow cursor-pointer"
                >
                  {/* Glowing absolute halo under claim now */}
                  <span className="absolute inset-0 bg-white/10 opacity-0 hover:opacity-100 transition-opacity" />
                  <span>Claim Offer on WhatsApp</span>
                </a>
              </div>
            </motion.div>

            {/* Desktop-only Side Arrows for Next/Prev Stories */}
            <button 
              onClick={handlePrevReel}
              className="hidden md:flex absolute left-8 lg:left-1/4 h-12 w-12 rounded-full bg-white/10 backdrop-blur-md text-white items-center justify-center hover:bg-white/20 transition-all border border-white/10 shadow-lg cursor-pointer"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button 
              onClick={handleNextReel}
              className="hidden md:flex absolute right-8 lg:right-1/4 h-12 w-12 rounded-full bg-white/10 backdrop-blur-md text-white items-center justify-center hover:bg-white/20 transition-all border border-white/10 shadow-lg cursor-pointer"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
        )}
      </AnimatePresence>

      {/* Share Toast Notification Banner */}
      <AnimatePresence>
        {showShareToast && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            className="fixed bottom-10 left-1/2 -translate-x-1/2 z-55 bg-slate-900 text-white px-5 py-3 rounded-full text-xs font-black shadow-xl flex items-center gap-2.5 border border-white/10"
          >
            <span>🚀 Copy Link Success! Share it on WhatsApp!</span>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
