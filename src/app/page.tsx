"use client";

import SmoothScroll from "@/components/SmoothScroll";
import BackgroundBlobs from "@/components/BackgroundBlobs";
import AnnouncementBar from "@/components/sections/AnnouncementBar";
import Header from "@/components/sections/Header";
import Hero from "@/components/sections/Hero";
import Categories from "@/components/sections/Categories";
import Offers from "@/components/sections/Offers";
import Products from "@/components/sections/Products";
import Showroom from "@/components/sections/Showroom";
import Reels from "@/components/sections/Reels";
import Trust from "@/components/sections/Trust";
import Testimonials from "@/components/sections/Testimonials";
import Services from "@/components/sections/Services";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <SmoothScroll>
      <div className="relative min-h-screen flex flex-col selection:bg-accent-purple/20 selection:text-slate-800">
        
        {/* Animated background blobs with mouse-tracking parallax */}
        <BackgroundBlobs />

        {/* Global Announcement bar ticker */}
        <AnnouncementBar />

        {/* Floating Header */}
        <Header />

        {/* Main Content Assembly */}
        <main className="flex-1 w-full flex flex-col relative z-10">
          <Hero />
          <Categories />
          <Offers />
          <Products />
          <Showroom />
          <Reels />
          <Trust />
          <Testimonials />
          <Services />
        </main>

        {/* Premium footer */}
        <Footer />
        
      </div>
    </SmoothScroll>
  );
}
