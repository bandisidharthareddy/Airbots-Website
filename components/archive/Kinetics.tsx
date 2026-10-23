"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Kinetics() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const imageScale = useTransform(scrollYProgress, [0.15, 0.85], [0.8, 1.12]);
  const overlayOpacity = useTransform(scrollYProgress, [0.65, 0.95], [1, 0.1]);
  const overlayY = useTransform(scrollYProgress, [0.25, 0.85], [0, -40]);

  return (
    <section 
      ref={containerRef} 
      className="relative w-full min-h-[140vh] bg-void flex items-center justify-center overflow-hidden py-[15vh] z-20"
    >
      {/* Background Chakra Embers Glint */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,rgba(255,30,39,0.08)_0%,transparent_70%)] pointer-events-none" />
      
      {/* Central Hardware Singularity - Feathered Mask & Anti-Gravity Drift */}
      <motion.div 
        style={{ scale: imageScale }}
        animate={{ y: [0, -8, 0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
        className="relative z-10 w-[88vw] md:w-[48vw] max-w-[620px] aspect-[9/16] overflow-hidden mask-feather-radial border border-chakra-orange/20 [box-shadow:0_0_50px_rgba(255,30,39,0.25)]"
      >
        <div 
          className="w-full h-full bg-cover bg-center filter contrast-115 brightness-95 hover:brightness-105 transition-all duration-700 scale-105" 
          style={{ backgroundImage: 'url("/assets/combat_robot.jpg")' }}
        />
        {/* Akatsuki Tactical Insignia Overlay in Corner */}
        <div className="absolute bottom-6 left-6 z-20 flex items-center gap-3 bg-shinobi-card/90 border border-sharingan-red/40 px-3.5 py-1.5 backdrop-blur-md">
          <img src="/assets/naruto_svgs/Akatsuki_nuage.svg" alt="Akatsuki Tactical" className="w-6 h-6" />
          <span className="font-mono text-[10px] tracking-widest text-editorial/90 uppercase">AKATSUKI CLASS // ARMORED HULL</span>
        </div>
      </motion.div>

      {/* Asymmetric Typography & Telemetry Overlay */}
      <motion.div 
        style={{ opacity: overlayOpacity, y: overlayY }}
        className="absolute inset-0 z-20 pointer-events-none flex flex-col justify-between pt-28 md:pt-36 px-8 md:px-20 pb-16"
      >
        {/* Top-Left: Neo-Classical Giant Serif Callout */}
        <div className="max-w-md">
          <span className="font-mono text-[10px] tracking-[0.3em] text-sharingan-red uppercase block mb-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-sharingan-red animate-ping" />
            01 // HARDWARE KINETICS & CHAKRA IMPACT
          </span>
          <h3 className="font-serif italic text-4xl sm:text-6xl md:text-7xl text-editorial tracking-tight leading-tight drop-shadow-[0_4px_24px_rgba(255,30,39,0.3)]">
            “Hardox 500 Strike Unit.”
          </h3>
          <p className="font-mono text-xs text-editorial/80 mt-4 leading-relaxed">
            Monocoque armored chassis laser-cut from 4.0mm Hardox AR500, reinforced with Akatsuki strike geometry for kinetic impact dissipation and 15kg combat supremacy.
          </p>
        </div>

        {/* Bottom-Right: Heavyweight Combat Specs in Strict Monospace */}
        <div className="self-end text-right max-w-sm">
          <div className="flex items-center justify-end gap-2 mb-2">
            <span className="w-2.5 h-2.5 bg-chakra-orange [clip-path:polygon(0_0,100%_0,50%_100%)]" />
            <span className="font-mono text-xs tracking-[0.25em] text-chakra-orange uppercase">
              HARDOX 500 ARMORED HULL
            </span>
          </div>
          <p className="font-mono text-xs sm:text-sm tracking-widest text-editorial/90 leading-relaxed">
            6500 RPM TUNGSTEN WEAPON DRUM // HIGH-ENERGY KINETIC IMPACT PROVING MATRIX
          </p>
          <p className="font-mono text-[10px] tracking-[0.2em] text-editorial/50 uppercase mt-2">
            VNRVJIET HEAVYWEIGHT CADRE // FOUNDRY B-321
          </p>
        </div>
      </motion.div>

    </section>
  );
}
