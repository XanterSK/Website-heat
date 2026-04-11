import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate, Img, AbsoluteFill, staticFile } from "remotion";

const logoIcon = staticFile("assets/logo-icon.png");
const logoText = staticFile("assets/logo-text.png");

export const LogoReveal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ── ICON ANIMATION ──
  // Spring scale: 0.85 → 1
  const iconScale = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 80, mass: 1 },
    from: 0.85,
    to: 1,
  });

  // Opacity fade: 0 → 1 over frames 0–12
  const iconOpacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateRight: "clamp",
  });

  // ── TEXT ANIMATION ──
  // Delayed by 15 frames
  const textFrame = Math.max(0, frame - 15);

  // Spring slide: -50px → 0px
  const textTranslateX = spring({
    frame: textFrame,
    fps,
    config: { damping: 16, stiffness: 100, mass: 1 },
    from: -50,
    to: 0,
  });

  // Opacity fade: 0 → 1 over frames 15–25
  const textOpacity = interpolate(frame, [15, 25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#ffffff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* C Emblem */}
        <Img
          src={logoIcon}
          alt="Heat Control Emblem"
          style={{
            height: 250,
            width: "auto",
            objectFit: "contain",
            transform: `scale(${iconScale})`,
            opacity: iconOpacity,
          }}
        />

        {/* HEAT CONTROL Text */}
        <Img
          src={logoText}
          alt="Heat Control"
          style={{
            height: 250,
            width: "auto",
            objectFit: "contain",
            marginLeft: -15,
            transform: `translateX(${textTranslateX}px)`,
            opacity: textOpacity,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
