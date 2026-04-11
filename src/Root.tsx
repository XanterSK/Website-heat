import React from "react";
import { Composition } from "remotion";
import { LogoReveal } from "./LogoReveal";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="HeatControlHero"
      component={LogoReveal}
      durationInFrames={120}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
