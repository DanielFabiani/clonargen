"use client";
import { useScroll, useTransform } from "framer-motion";
import React from "react";
import { GoogleGeminiEffect } from "./ui/google-gemini-effect";

export function HeroEffect() {
  const ref = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const pathLengthFirst = useTransform(scrollYProgress, [0, 0.2], [0.2, 1]);
  const pathLengthSecond = useTransform(scrollYProgress, [0, 0.2], [0.15, 1]);
  const pathLengthThird = useTransform(scrollYProgress, [0, 0.2], [0.1, 1]);
  const pathLengthFourth = useTransform(scrollYProgress, [0, 0.2], [0.05, 1]);
  const pathLengthFifth = useTransform(scrollYProgress, [0, 0.2], [0, 1]);

  return (
    <div
      className="relative h-[75vh] w-full overflow-clip bg-transparent pt-12 md:h-[105dvh] md:pt-20 lg:h-[120vh]"
      ref={ref}
    >
      <GoogleGeminiEffect
        pathLengths={[
          pathLengthFirst,
          pathLengthSecond,
          pathLengthThird,
          pathLengthFourth,
          pathLengthFifth,
        ]}
      />
    </div>
  );
}
