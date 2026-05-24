"use client";

import { Play, Heart, MessageCircle, Share2, Award, Sparkles } from "lucide-react";

const InstagramIcon = () => (
  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const FacebookIcon = () => (
  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

export default function Reels() {
  // ⚠️ ACTION REQUIRED: Replace these dummy values with your ACTUAL Instagram Reel shortcodes.
  // Example: If your reel URL is https://www.instagram.com/reel/C8qL_x2P5jX/
  // The shortcode is: C8qL_x2P5jX
  const reelShortcodes = [
    "DU5aokaEhmS",
    "DYlerGMsAMf",
    "DVieCqbkZKr",
    "DYR36haSK3V",
  ];

  // ⚠️ ACTION REQUIRED: Replace these dummy values with your ACTUAL Facebook Reel IDs.
  // Example: If your fb reel URL is https://www.facebook.com/reel/1234567890/
  // The ID is: 1234567890
  const fbReelIds = [
    "1419344809770902",
    "1419155716343054",
    "1430375931887716",
    "904897568838449",
  ];

  return (
    <section className="relative py-24 px-4 md:px-8 overflow-hidden bg-white">
      
      {/* Dynamic Background Mesh */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#EAF6FF]/30 to-[#F3EEFF]/30 pointer-events-none" />

      <div className="mx-auto max-w-7xl relative z-10 space-y-16">
        
        {/* Title Block with Instagram Badge */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-4 max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-pink-50 border border-pink-200 px-4 py-1.5 text-xs font-semibold tracking-wide text-pink-600">
              <InstagramIcon />
              <span>@JanviComputerDudahi</span>
            </div>
            <h3 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight leading-none">
              Instagram Reels Space
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Dive into our short-form content. Learn custom computer builds, see chip repairs, watch premium tech unboxings, and see why 50,000+ tech lovers follow us!
            </p>
          </div>

          {/* Followers count badge */}
          <div className="glass-panel-accent rounded-3xl p-6 border border-[#7C3AED]/20 shadow-md flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-gradient-to-tr from-pink-500 via-purple-500 to-yellow-500 flex items-center justify-center text-white">
              <Award className="h-6 w-6" />
            </div>
            <div>
              <div className="text-[10px] font-black uppercase tracking-wider text-slate-400">Social Trust</div>
              <div className="text-xl font-black text-slate-800">50K+ Followers</div>
            </div>
          </div>
        </div>

        {/* Horizontal scrollable reels container */}
        <div className="relative w-full py-4">
          <div className="flex overflow-x-auto gap-8 pb-8 snap-x snap-mandatory hide-scrollbar">
            {reelShortcodes.map((shortcode, index) => (
              <div
                key={index}
                className="w-[320px] sm:w-[350px] h-[580px] sm:h-[620px] flex-shrink-0 snap-center rounded-[2rem] overflow-hidden relative shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-slate-200 bg-slate-50 flex flex-col items-center justify-center text-center p-6"
              >
                {shortcode.includes("YOUR_SHORTCODE") ? (
                  <div className="flex flex-col items-center justify-center space-y-4 opacity-60">
                    <InstagramIcon />
                    <h4 className="font-bold text-slate-700">Add Your Reel Here</h4>
                    <p className="text-xs text-slate-500">
                      Open <code>src/components/sections/Reels.tsx</code> and replace{" "}
                      <span className="font-mono text-pink-500 bg-pink-50 px-1 py-0.5 rounded">
                        {shortcode}
                      </span>{" "}
                      with your actual Instagram Reel shortcode to display it.
                    </p>
                  </div>
                ) : (
                  <iframe
                    src={`https://www.instagram.com/reel/${shortcode}/embed`}
                    className="w-full h-full border-none"
                    allow="encrypted-media"
                    scrolling="no"
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* --- FACEBOOK REELS SECTION --- */}
        <div className="pt-16 border-t border-slate-100 mt-16">
          {/* Title Block with Facebook Badge */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
            <div className="space-y-4 max-w-xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200 px-4 py-1.5 text-xs font-semibold tracking-wide text-blue-600">
                <FacebookIcon />
                <span>@JanviComputerDudahi</span>
              </div>
              <h3 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight leading-none">
                Facebook Reels
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Connect with our Facebook community. Watch our latest updates, customer reviews, and local tech deals straight from our page!
              </p>
            </div>
          </div>

          {/* Horizontal scrollable fb reels container */}
          <div className="relative w-full py-4">
            <div className="flex overflow-x-auto gap-8 pb-8 snap-x snap-mandatory hide-scrollbar">
              {fbReelIds.map((id, index) => (
                <div
                  key={`fb-${index}`}
                  className="w-[320px] sm:w-[350px] h-[580px] sm:h-[620px] flex-shrink-0 snap-center rounded-[2rem] overflow-hidden relative shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-slate-200 bg-slate-50 flex flex-col items-center justify-center text-center p-6"
                >
                  {id.includes("YOUR_FB_REEL_ID") ? (
                    <div className="flex flex-col items-center justify-center space-y-4 opacity-60">
                      <FacebookIcon />
                      <h4 className="font-bold text-slate-700">Add Your FB Reel Here</h4>
                      <p className="text-xs text-slate-500">
                        Open <code>src/components/sections/Reels.tsx</code> and replace{" "}
                        <span className="font-mono text-blue-500 bg-blue-50 px-1 py-0.5 rounded">
                          {id}
                        </span>{" "}
                        with your actual Facebook Reel ID.
                      </p>
                    </div>
                  ) : (
                    <iframe
                      src={`https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Freel%2F${id}&show_text=false&width=320`}
                      className="w-full h-full border-none"
                      style={{ border: "none", overflow: "hidden" }}
                      allowFullScreen
                      allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
