"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { NextButton } from "./NextButton";

// ============= TYPES =============

export interface Position {
  x: number;
  y: number;
}

export interface ColorData {
  h: number;
  s: number;
  l: number;
  css: string;
}

export interface MoodData {
  x: number;
  y: number;
  color: string;
  mood: string;
}

export interface MoodSelectorProps {
  onColorChange?: (data: MoodData) => void;
  initialPosition?: Position;
  className?: string;
}

type MoodLabel =
  // Top line (anxious)
  | "Very Anxious"
  | "Anxious"
  | "Slightly Anxious"
  // Middle line (neutral)
  | "Stressed"
  | "Neutral"
  | "Fine"
  // Bottom line (calm)
  | "Very Stressed"
  | "Calm"
  | "Very Fine";

// ============= COMPONENT =============

const MoodSelector: React.FC<MoodSelectorProps> = ({
  onColorChange,
  initialPosition = { x: 50, y: 50 },
  className = "",
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [position, setPosition] = useState<Position>(initialPosition);
  const [backgroundColor, setBackgroundColor] = useState<string>("");

  // Calculate color based on position
  const calculateColor = useCallback((x: number, y: number): string => {
    const hue = x * 5;
    const lightness = 70 - y * 0.1;
    const saturation = 30 + Math.abs(50 - x) * 0.4;
    return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
  }, []);

  // Determine the mood label based on position
  const getMoodLabel = useCallback((x: number, y: number): MoodLabel => {
    // Divide into 3 horizontal zones (X)
    let horizontalZone: "left" | "center" | "right";
    if (x < 33)
      horizontalZone = "left"; // Stressed side
    else if (x < 66)
      horizontalZone = "center"; // Neutral
    else horizontalZone = "right"; // Fine side

    // Divide into 3 vertical zones (Y)
    let verticalZone: "top" | "middle" | "bottom";
    if (y < 33)
      verticalZone = "top"; // Anxious side
    else if (y < 66)
      verticalZone = "middle"; // Neutral
    else verticalZone = "bottom"; // Calm side

    if (verticalZone === "top") {
      if (horizontalZone === "left") return "Very Anxious";
      if (horizontalZone === "center") return "Anxious";
      return "Slightly Anxious";
    }

    if (verticalZone === "middle") {
      if (horizontalZone === "left") return "Stressed";
      if (horizontalZone === "center") return "Neutral";
      return "Fine";
    }

    if (horizontalZone === "left") return "Very Stressed";
    if (horizontalZone === "center") return "Calm";
    return "Very Fine";
  }, []);

  // Update color when position changes
  useEffect(() => {
    const color = calculateColor(position.x, position.y);
    setBackgroundColor(color);

    // Notifies the parent component about the change
    if (onColorChange) {
      onColorChange({
        x: position.x,
        y: position.y,
        color: color,
        mood: getMoodLabel(position.x, position.y),
      });
    }
  }, [position.x, position.y, onColorChange, calculateColor, getMoodLabel]);

  // Convert mouse/touch coordinates to percentage position
  const getPositionFromEvent = useCallback(
    (clientX: number, clientY: number): Position | null => {
      if (!containerRef.current) return null;

      const rect = containerRef.current.getBoundingClientRect();
      const x = ((clientX - rect.left) / rect.width) * 100;
      const y = ((clientY - rect.top) / rect.height) * 100;

      return {
        x: Math.max(0, Math.min(100, x)),
        y: Math.max(0, Math.min(100, y)),
      };
    },
    [],
  );

  // Handlers (desktop)
  const handleMouseDown = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      setIsDragging(true);
      const newPos = getPositionFromEvent(e.clientX, e.clientY);
      if (newPos) setPosition(newPos);
    },
    [getPositionFromEvent],
  );

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!isDragging) return;
      const newPos = getPositionFromEvent(e.clientX, e.clientY);
      if (newPos) setPosition(newPos);
    },
    [isDragging, getPositionFromEvent],
  );

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  // Handlers (mobile)
  const handleTouchStart = useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      setIsDragging(true);
      const touch = e.touches[0];
      const newPos = getPositionFromEvent(touch.clientX, touch.clientY);
      if (newPos) setPosition(newPos);
    },
    [getPositionFromEvent],
  );

  const handleTouchMove = useCallback(
    (e: TouchEvent) => {
      if (!isDragging) return;
      const touch = e.touches[0];
      const newPos = getPositionFromEvent(touch.clientX, touch.clientY);
      if (newPos) setPosition(newPos);
    },
    [isDragging, getPositionFromEvent],
  );

  const handleTouchEnd = useCallback(() => {
    setIsDragging(false);
  }, []);

  // Add global listeners when dragging
  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
      window.addEventListener("touchmove", handleTouchMove);
      window.addEventListener("touchend", handleTouchEnd);

      return () => {
        window.removeEventListener("mousemove", handleMouseMove);
        window.removeEventListener("mouseup", handleMouseUp);
        window.removeEventListener("touchmove", handleTouchMove);
        window.removeEventListener("touchend", handleTouchEnd);
      };
    }
  }, [
    isDragging,
    handleMouseMove,
    handleMouseUp,
    handleTouchMove,
    handleTouchEnd,
  ]);

  return (
    <div
      className={`relative w-full h-screen flex flex-col items-center justify-center overflow-hidden ${className}`}
    >
      {/* Background */}
      <div
        className="fixed -z-10 inset-0 transition-colors duration-300 ease-out"
        style={{ backgroundColor }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-start w-full h-full">
        <div className="text-center mb-8 px-4 mt-5">
          <h1 className="text-white text-2xl mb-2 font-light tracking-wide">
            how are you feeling right now?
          </h1>
          <p className="text-white/70 text-sm font-light">slide the handle</p>
        </div>

        {/* Interactive area */}
        <div
          ref={containerRef}
          className="relative w-full max-w-md h-120 cursor-move select-none touch-none mt-15"
          onMouseDown={handleMouseDown}
          onTouchStart={handleTouchStart}
          style={{ touchAction: "none" }}
        >
          {/* Guide lines */}
          <div className="absolute inset-0">
            {/* Vertical line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white" />
            {/* Horizontal line */}
            <div className="absolute top-1/2 left-0 right-0 h-px bg-white" />
          </div>

          {/* Labels */}
          <div className="absolute left-1/2 -translate-x-1/2 -translate-y-5 text-white text-xs">
            anxious
          </div>
          <div className="absolute top-122 left-1/2 -translate-x-1/2 text-white text-xs">
            calm
          </div>
          <div className="absolute top-1/2 -translate-y-5 text-white text-xs">
            stressed
          </div>
          <div className="absolute right-1 top-1/2 -translate-y-5 text-white text-xs">
            fine
          </div>

          {/* Dragable circle */}
          <div
            className={`absolute w-7 h-7 rounded-full bg-white shadow-lg transition-transform ${
              isDragging ? "scale-110" : "scale-100"
            }`}
            style={{
              left: `${position.x}%`,
              top: `${position.y}%`,
              transform: "translate(-50%, -50%)",
              cursor: isDragging ? "grabbing" : "grab",
            }}
          ></div>
        </div>

        <div className="fixed bottom-8 right-8 z-20">
          <NextButton />
        </div>

        {/* Debug information (optional) */}
        {/* <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 text-xs text-center">
          <div>
            Posição: ({Math.round(position.x)}, {Math.round(position.y)})
          </div>
          <div>Humor: {getMoodLabel(position.x, position.y)}</div>
          <div className="flex items-center justify-center gap-2 mt-2">
            <div
              className="w-8 h-8 rounded border-2 border-white/50"
              style={{ backgroundColor }}
            />
            <span>{backgroundColor}</span>
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default MoodSelector;
