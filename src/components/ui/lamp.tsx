"use client";
import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export const LampContainer = ({
  children,
  className,
  isStretched = false,
}: {
  children: React.ReactNode;
  className?: string;
  isStretched?: boolean;
}) => {
  return (
    <div
      className={cn(
        "relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-slate-950 w-full rounded-md z-0",
        className
      )}
    >
      <div className="relative flex w-full flex-1 scale-y-125 items-center justify-center isolate z-0 ">
        {/* Right Beam */}
        <motion.div
          initial={{ opacity: 0.3, width: "15rem" }}
          animate={{
            opacity: isStretched ? 1 : 0.3,
            width: isStretched ? "45rem" : "15rem",
          }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }} // smooth, luxurious spring-like curve
          style={{
            backgroundImage: `conic-gradient(var(--conic-position), var(--tw-gradient-stops))`,
            willChange: "width, opacity",
          }}
          className="absolute inset-auto right-1/2 h-56 overflow-visible max-w-[100vw] bg-gradient-conic from-orange-500 via-transparent to-transparent text-white [--conic-position:from_70deg_at_center_top]"
        >
          <div className="absolute w-[100%] left-0 bg-slate-950 h-40 bottom-0 z-20 [mask-image:linear-gradient(to_top,white,transparent)]" />
          <div className="absolute w-40 h-[100%] left-0 bg-slate-950 bottom-0 z-20 [mask-image:linear-gradient(to_right,white,transparent)]" />
        </motion.div>
        
        {/* Left Beam */}
        <motion.div
          initial={{ opacity: 0.3, width: "15rem" }}
          animate={{
            opacity: isStretched ? 1 : 0.3,
            width: isStretched ? "45rem" : "15rem",
          }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          style={{
            backgroundImage: `conic-gradient(var(--conic-position), var(--tw-gradient-stops))`,
            willChange: "width, opacity",
          }}
          className="absolute inset-auto left-1/2 h-56 max-w-[100vw] bg-gradient-conic from-transparent via-transparent to-orange-500 text-white [--conic-position:from_290deg_at_center_top]"
        >
          <div className="absolute w-40 h-[100%] right-0 bg-slate-950 bottom-0 z-20 [mask-image:linear-gradient(to_left,white,transparent)]" />
          <div className="absolute w-[100%] right-0 bg-slate-950 h-40 bottom-0 z-20 [mask-image:linear-gradient(to_top,white,transparent)]" />
        </motion.div>

        <div className="absolute top-1/2 h-48 w-full translate-y-12 scale-x-150 bg-slate-950 blur-2xl transform-gpu"></div>
        <div className="absolute top-1/2 z-50 h-48 w-full bg-transparent opacity-10 backdrop-blur-md transform-gpu"></div>
        <div className="absolute inset-auto z-50 h-36 w-[28rem] -translate-y-1/2 rounded-full bg-orange-500 opacity-50 blur-3xl transform-gpu"></div>
        
        {/* Inner core glow 1 */}
        <motion.div
          initial={{ width: "8rem" }}
          animate={{ width: isStretched ? "30rem" : "8rem" }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          style={{ willChange: "width" }}
          className="absolute inset-auto z-30 h-36 -translate-y-[6rem] rounded-full bg-orange-400 blur-2xl transform-gpu"
        ></motion.div>
        
        {/* Inner core glow trace 2 */}
        <motion.div
          initial={{ width: "15rem" }}
          animate={{ width: isStretched ? "45rem" : "15rem" }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          style={{ willChange: "width" }}
          className="absolute inset-auto z-50 h-0.5 max-w-[100vw] -translate-y-[7rem] bg-orange-400 transform-gpu"
        ></motion.div>

        <div className="absolute inset-auto z-40 h-44 w-full -translate-y-[12.5rem] bg-slate-950 "></div>
      </div>

      {/* Wrapping the children (text, button) so they fade in slightly after the stretch starts */}
      <div className="relative z-50 flex -translate-y-52 flex-col items-center px-5">
        <motion.div 
          className="flex flex-col items-center"
          initial={{ opacity: 0, y: 40 }}
          animate={{ 
            opacity: isStretched ? 1 : 0, 
            y: isStretched ? 0 : 40 
          }}
          transition={{ duration: 1.4, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          style={{ willChange: "transform, opacity" }}
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
};
