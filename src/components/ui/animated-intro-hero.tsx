"use client";

import { useEffect, useRef, useCallback } from "react";
import { gsap } from "gsap";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/lib/i18n";
import { useLenis } from "lenis/react";
import { BackgroundPaths } from "./BackgroundPaths";

export interface AnimatedIntroHeroProps extends React.HTMLAttributes<HTMLDivElement> {}

export function AnimatedIntroHero({ className, ...props }: AnimatedIntroHeroProps) {
  const { language } = useLanguage();
  const lenis = useLenis();

  const containerRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const scrollPhase = useRef<0 | 1>(0);
  const isAnimating = useRef(false);

  const transitionToHero = useCallback(() => {
    if (scrollPhase.current !== 0 || isAnimating.current) return;
    isAnimating.current = true;
    scrollPhase.current = 1;
    window.dispatchEvent(new CustomEvent("heroPhaseChange", { detail: 1 }));

    if (videoRef.current) videoRef.current.pause();

    gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = "";
          document.documentElement.style.overflow = "";
          if (lenis) lenis.start();
          setTimeout(() => {
            isAnimating.current = false;
          }, 400);
        },
      });

      tl.to(introRef.current, {
        autoAlpha: 0,
        scale: 1.05,
        duration: 0.8,
        ease: "power2.inOut",
      }).to(
        heroRef.current,
        {
          autoAlpha: 1,
          pointerEvents: "auto",
          y: 0,
          scale: 1,
          duration: 0.8,
          ease: "expo.out",
        },
        "-=0.4"
      );
    }, containerRef);
  }, [lenis]);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    if (lenis) lenis.stop();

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
      videoRef.current.muted = true;
      videoRef.current.playbackRate = 0.6;
      videoRef.current.play().catch(() => {});
    }

    const handleWheel = (e: WheelEvent) => {
      if (e.deltaY > 0 && scrollPhase.current === 0) {
        e.preventDefault();
        transitionToHero();
      }
    };
    let touchStartY = 0;
    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };
    const handleTouchMove = (e: TouchEvent) => {
      if (touchStartY - e.touches[0].clientY > 30 && scrollPhase.current === 0) {
        e.preventDefault();
        transitionToHero();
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
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      if (lenis) lenis.start();
    };
  }, [transitionToHero, lenis]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative w-full h-[100svh] overflow-hidden bg-background font-sans antialiased",
        className
      )}
      {...props}
    >
      {/* ━━ LAYER 1: Logo Video Intro — DO NOT TOUCH ━━ */}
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
              videoRef.current.play().catch(() => {});
            }
          }}
          onEnded={() => {
            if (videoRef.current) videoRef.current.pause();
          }}
          style={{
            display: "block",
            willChange: "transform",
            transform: "translateZ(0)",
            backfaceVisibility: "hidden",
          }}
        />
        <div className="scroll-hint absolute bottom-12 animate-bounce text-sm tracking-widest uppercase text-slate-500 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full">
          {language === "sk" ? "Potiahnite nadol" : "Scroll to explore"}
        </div>
      </div>

      {/* ━━ LAYER 2: BackgroundPaths Hero ━━ */}
      <div
        ref={heroRef}
        className="absolute inset-0 z-10 w-full h-full bg-background opacity-0 pointer-events-none overflow-hidden"
      >
        <BackgroundPaths />
      </div>
    </div>
  );
}
