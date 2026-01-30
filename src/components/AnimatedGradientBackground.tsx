"use client";

import React from "react";
import { MeshGradient } from "@paper-design/shaders-react";

interface AnimatedGradientBackgroundProps {
  children: React.ReactNode;
  className?: string;
}

export default function AnimatedGradientBackground({
  children,
  className = "",
}: AnimatedGradientBackgroundProps) {
  return (
    <div className={className}>
      <div className="absolute inset-0 -z-10 flex items-center justify-center">
        <MeshGradient
          speed={0.3}
          distortion={0.5}
          swirl={0.5}
          frame={138935.33600007065}
          colors={[
            "#F2A7B5",
            "#D99CD5",
            "#A496D9",
            "#82A8D9",
            "#BDDEF2",
            "#F9D0B7",
          ]}
          style={{
            borderRadius: "0px",
            height: "1000px",
            rotate: "0deg",
            width: "2000px",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
