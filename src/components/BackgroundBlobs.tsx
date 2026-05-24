"use client";

import { useEffect, useState } from "react";

export default function BackgroundBlobs() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Calculate normalized mouse positions (-0.5 to 0.5)
      const x = (e.clientX / window.innerWidth) - 0.5;
      const y = (e.clientY / window.innerHeight) - 0.5;
      setMousePos({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-white">
      {/* Soft Blue Blob top left */}
      <div
        className="absolute -top-[10%] -left-[10%] h-[50vw] w-[50vw] rounded-full bg-[#DFF4FF] opacity-60 blur-[120px] transition-transform duration-1000 ease-out"
        style={{
          transform: `translate(${mousePos.x * 40}px, ${mousePos.y * 40}px)`,
        }}
      />
      {/* Soft Purple Blob top right */}
      <div
        className="absolute -top-[5%] -right-[10%] h-[45vw] w-[45vw] rounded-full bg-[#F3EEFF] opacity-70 blur-[130px] transition-transform duration-1000 ease-out"
        style={{
          transform: `translate(${mousePos.x * -35}px, ${mousePos.y * -35}px)`,
        }}
      />
      {/* Center Sky Gradient Blur */}
      <div className="absolute top-[35%] left-[20%] h-[40vw] w-[60vw] rounded-full bg-gradient-to-r from-[#EAF6FF] to-[#F3EEFF] opacity-50 blur-[150px] pointer-events-none" />
      
      {/* Accent purple blob bottom left */}
      <div
        className="absolute -bottom-[10%] -left-[10%] h-[45vw] w-[45vw] rounded-full bg-[#EAF6FF] opacity-50 blur-[120px] transition-transform duration-1000 ease-out"
        style={{
          transform: `translate(${mousePos.x * 25}px, ${mousePos.y * -25}px)`,
        }}
      />
      {/* Accent blue blob bottom right */}
      <div
        className="absolute -bottom-[5%] -right-[5%] h-[50vw] w-[50vw] rounded-full bg-[#F3EEFF] opacity-60 blur-[140px] transition-transform duration-1000 ease-out"
        style={{
          transform: `translate(${mousePos.x * -45}px, ${mousePos.y * 45}px)`,
        }}
      />
    </div>
  );
}
