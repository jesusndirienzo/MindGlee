"use client";

import React from "react";
import { useMood } from "@/contexts/MoodContext";
import { useRouter } from "next/navigation";

interface MoodTriggerProps {
  size?: number;
  showPulse?: boolean;
  className?: string;
}

export const MoodTrigger: React.FC<MoodTriggerProps> = ({
  size = 36,
  showPulse = true,
  className = "",
}) => {
  const { currentMood } = useMood();
  const router = useRouter();

  const triggerColor = currentMood?.color || "#9CA3AF";
  const hasMood = !!currentMood;

  return (
    <button
      onClick={() => router.push("/anxiety-level")}
      className={`rounded-full transition-all duration-300 shadow-xl hover:scale-110 ${
        !hasMood && showPulse ? "animate-pulse" : ""
      } ${className}`}
      style={{
        width: size,
        height: size,
        backgroundColor: triggerColor,
        boxShadow: `0 4px 12px ${triggerColor}40`,
      }}
      aria-label="Update your mood"
      title={hasMood ? `Current mood: ${currentMood.mood}` : "Set your mood"}
    />
  );
};
