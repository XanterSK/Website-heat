"use client";

import React, { useEffect, useRef, useCallback, useState } from "react";
import { gsap } from "gsap";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import { LampContainer } from "./lamp";
import { useLanguage } from "@/lib/i18n";
import { useLenis } from 'lenis/react';

// ── Main Component ────────────────────────────────────────────────────
export interface AnimatedIntroHeroProps extends React.HTMLAttributes<HTMLDivElement> {
  heroHeading?: string;
  heroDescription?: string;
}

export function AnimatedIntroHero({
  heroHeading,
  heroDescription,
  className,
  ...props
}: AnimatedIntroHeroProps) {
  const { t, language } = useLanguage();
  const lenis = useLenis();

  const containerRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  
  const hasTransitioned = useRef(false); // legacy var, still useful to track if video ended
  const scrollPhase = useRef<0 | 1 | 2>(0);
  const isAnimating = useRef(false);

  // Transition from Intro Video to Shrunk Lamp Background
  const transitionToLamp = useCallback(() => {
    if (scrollPhase.current !== 0 || isAnimating.current) return;
    isAnimating.current = true;
    scrollPhase.current = 1;
    window.dispatchEvent(new CustomEvent("heroPhaseChange", { detail: 1 }));
    hasTransitioned.current = true;

    if (videoRef.current) {
      videoRef.current.pause();
    }

    gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          // Breather prevents high-momentum trackpad swipes from jumping straight to phase 2
          setTimeout(() => { isAnimating.current = false; }, 800);
        },
      });

      tl.to(introRef.current, {
        autoAlpha: 0,
        scale: 1.02,
        duration: 0.6,
        ease: "power2.inOut",
      })
      .to(heroRef.current, {
        autoAlpha: 1,
        pointerEvents: "auto",
        y: 0,
        scale: 1,
        duration: 0.8,
        ease: "expo.out",
      }, "-=0.3");
    }, containerRef);
  }, []);

  // Transition from Shrunk Lamp to Stretched Lamp (with text), unlocks scroll
  const stretchLamp = useCallback(() => {
    if (scrollPhase.current !== 1 || isAnimating.current) return;
    isAnimating.current = true;
    scrollPhase.current = 2;
    window.dispatchEvent(new CustomEvent("heroPhaseChange", { detail: 2 }));

    // Trigger the Framer Motion stretch
    setIsStretched(true);

    // Wait for the lamp to stretch, then unlock the page so they can scroll down
    setTimeout(() => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      if (lenis) lenis.start(); // Unlock Lenis!
      
      // Extended momentum guard: ignore phase reversal inputs for a brief period instantly following unlock
      setTimeout(() => { isAnimating.current = false; }, 600);
    }, 900);
  }, [lenis]);

  // Reverse: Stretched Lamp -> Shrunk Lamp
  const shrinkLamp = useCallback(() => {
    if (scrollPhase.current !== 2 || isAnimating.current) return;
    
    // Safety buffer (25px) prevents strict 0px checks failing during Safari rubber-band overscroll
    if (window.scrollY > 25) return; 

    isAnimating.current = true;
    scrollPhase.current = 1;
    window.dispatchEvent(new CustomEvent("heroPhaseChange", { detail: 1 }));

    // Force zero-pixel snap locally
    window.scrollTo({ top: 0, behavior: 'instant' });

    // Relock page
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    if (lenis) lenis.stop(); // Lock Lenis!

    setIsStretched(false);

    setTimeout(() => {
      isAnimating.current = false;
    }, 900);
  }, [lenis]);

  const [isStretched, setIsStretched] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    if (lenis) lenis.stop(); // Lock lenis strictly on load

    const ctx = gsap.context(() => {
      gsap.set(heroRef.current, { autoAlpha: 0, y: 40, scale: 0.98 });
      gsap.set(".scroll-hint", { autoAlpha: 0 });

      gsap.to(".scroll-hint", {
        autoAlpha: 1,
        duration: 1,
        delay: 2,
        ease: "power2.out",
      });
    }, containerRef);

    if (videoRef.current) {
      videoRef.current.muted = true; // React bug: muted prop doesn't always set the HTML attribute; Safari needs this
      videoRef.current.playbackRate = 0.6;
      videoRef.current.play().catch(() => {});
    }

    const handleWheel = (e: WheelEvent) => {
      if (e.deltaY > 0) { // Scrolling DOWN
        if (scrollPhase.current === 0) {
          e.preventDefault();
          transitionToLamp();
        } else if (scrollPhase.current === 1) {
          e.preventDefault();
          stretchLamp();
        }
      } else if (e.deltaY < 0) { // Scrolling UP
        if (scrollPhase.current === 2 && window.scrollY <= 25) {
          e.preventDefault();
          shrinkLamp();
        }
      }
    };

    let touchStartY = 0;
    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };
    const handleTouchMove = (e: TouchEvent) => {
      const deltaY = touchStartY - e.touches[0].clientY;
      if (deltaY > 30) { // Swipe UP (scroll down)
        if (scrollPhase.current === 0) {
          e.preventDefault();
          transitionToLamp();
        } else if (scrollPhase.current === 1) {
          e.preventDefault();
          stretchLamp();
        }
      } else if (deltaY < -30) { // Swipe DOWN (scroll up)
        if (scrollPhase.current === 2 && window.scrollY <= 25) {
          e.preventDefault();
          shrinkLamp();
        }
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: false });

    return () => {
      ctx.revert();
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
    };
  }, [transitionToLamp, stretchLamp, shrinkLamp, lenis]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative w-full h-[100svh] overflow-hidden bg-white text-zinc-900 font-sans antialiased",
        className
      )}
      {...props}
    >
      {/* ━━ LAYER 1: Logo Video Intro ━━ */}
      <div
        ref={introRef}
        className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-white"
      >
        <video
          ref={videoRef}
          src="/better-video.mp4"
          autoPlay
          muted
          loop={false}
          playsInline
          preload="auto"
          className="w-full h-full object-contain"
          onLoadedData={() => {
            if (videoRef.current) {
              videoRef.current.playbackRate = 2.0;
              videoRef.current.play().catch(() => {}); // Safari: play after data loaded
            }
          }}
          onEnded={() => {
            if (videoRef.current) {
              videoRef.current.pause();
            }
          }}
          style={{
            display: "block", // Removes inline gap/line artifacts in Safari
            willChange: "transform",
            transform: "translateZ(0)",
            backfaceVisibility: "hidden", // Perf: GPU rendering hint
            imageRendering: "auto",
          }}
        />

        <div className="scroll-hint absolute bottom-12 animate-bounce text-sm tracking-widest uppercase text-zinc-500 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full">
          {language === 'sk' ? 'Potiahnutím preskúmate' : 'Scroll to explore'}
        </div>
      </div>

      {/* ━━ LAYER 2: Lamp UI Hero ━━ */}
      <div
        ref={heroRef}
        className="absolute inset-0 z-10 w-full h-full bg-slate-950 opacity-0 pointer-events-none"
        style={{ opacity: 0 }} // Starts hidden, GSAP will autoAlpha to 1, then we enable pointer events.
      >
        <LampContainer isStretched={isStretched}>
          {/* Simple, clean heading */}
          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6 max-w-4xl text-white drop-shadow-lg text-center"
          >
            {heroHeading || (
              <>
                {t('hero.title.1')}
                <br className="hidden md:block"/>
                {t('hero.title.2')}
              </>
            )}
          </h1>

          {/* Description */}
          <p
            className="text-base md:text-lg text-zinc-300 mb-10 leading-relaxed max-w-xl drop-shadow-md text-center"
          >
            {heroDescription || t('hero.subtitle')}
          </p>

          {/* CTA — Single button, no duplicates */}
          <div>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-2.5 rounded-full text-white text-sm font-semibold px-8 py-4 transition-all duration-300 hover:scale-[1.04] hover:shadow-xl active:scale-[0.98] shadow-lg"
              style={{
                background: "linear-gradient(135deg, #F06C27 0%, #E05A15 100%)",
                boxShadow: "0 8px 30px rgba(240,108,39,0.3), inset -4px -6px 25px 0px rgba(201,201,201,0.08), inset 4px 4px 10px 0px rgba(29,29,29,0.24)",
              }}
            >
              {t('hero.cta')}
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </LampContainer>
      </div>
    </div>
  );
}


