import React from "react";
import { cn } from "@/lib/utils";

interface ShimmerButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string;
  shimmerColor?: string;
  background?: string;
  children: React.ReactNode;
}

export const ShimmerButton = React.forwardRef<HTMLButtonElement, ShimmerButtonProps>(
  (
    {
      className,
      shimmerColor = "#ffffff",
      background = "radial-gradient(ellipse 80% 50% at 50% 120%,rgba(234, 88, 12, 0.3),rgba(234, 88, 12, 0))",
      children,
      ...props
    },
    ref,
  ) => {
    return (
      <button
        ref={ref}
        className={cn(
          "group relative flex items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-lg border border-primary/20 bg-primary px-8 py-3 text-white shadow-[0_0_40px_-10px_rgba(234,88,12,0.3)] transition-all hover:bg-primary-dark hover:shadow-[0_0_40px_-10px_rgba(234,88,12,0.6)] focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-white",
          className
        )}
        {...props}
      >
        <div
          className="absolute inset-0 -z-10 h-full w-full opacity-70 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background }}
        />
        <div className="absolute -inset-1 -z-10 rounded-lg opacity-20 blur-xl transition-all duration-300 group-hover:opacity-40" style={{ backgroundColor: shimmerColor }} />
        {/* Shimmer animation overlay */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
           <div className="animate-shimmer absolute inset-0 bg-[linear-gradient(110deg,transparent,25%,rgba(255,255,255,0.1),50%,transparent,75%,rgba(255,255,255,0.1),100%)] bg-[length:200%_100%]" />
        </div>
        <span className="relative z-10 flex items-center gap-2 font-medium tracking-wide">
          {children}
        </span>
      </button>
    );
  },
);

ShimmerButton.displayName = "ShimmerButton";
