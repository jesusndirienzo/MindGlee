"use client";

import React, { useState, useRef, useEffect } from "react";
import { NextButton } from "../NextButton";
import type { MoodSelectorProps, Position } from "./types";
import { getMood, getColor, getPosition } from "./helpers";

export default function MoodSelector({
  onColorChange,
  onNext,
}: MoodSelectorProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<Position>({ x: 50, y: 50 });
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const color = getColor(pos.x, pos.y);
    onColorChange?.({ ...pos, color, mood: getMood(pos.x, pos.y) });
  }, [pos.x, pos.y, onColorChange]);

  useEffect(() => {
    if (!dragging || !ref.current) return;

    const move = (e: MouseEvent | TouchEvent) => {
      const [x, y] =
        "touches" in e
          ? [e.touches[0].clientX, e.touches[0].clientY]
          : [e.clientX, e.clientY];
      setPos(getPosition(x, y, ref.current!.getBoundingClientRect()));
    };

    const stop = () => setDragging(false);

    window.addEventListener("mousemove", move);
    window.addEventListener("touchmove", move);
    window.addEventListener("mouseup", stop);
    window.addEventListener("touchend", stop);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("touchmove", move);
      window.removeEventListener("mouseup", stop);
      window.removeEventListener("touchend", stop);
    };
  }, [dragging]);

  const start = (e: React.MouseEvent | React.TouchEvent) => {
    if (!ref.current) return;
    setDragging(true);
    const [x, y] =
      "touches" in e
        ? [e.touches[0].clientX, e.touches[0].clientY]
        : [e.clientX, e.clientY];
    setPos(getPosition(x, y, ref.current.getBoundingClientRect()));
  };

  const bg = getColor(pos.x, pos.y);

  return (
    <div className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden">
      <div
        className="fixed -z-10 inset-0 transition-colors duration-300"
        style={{ backgroundColor: bg }}
      />

      <div className="relative z-10 flex flex-col items-center justify-start w-full h-full">
        <div className="text-center mb-8 px-4 mt-5">
          <h1 className="text-white text-2xl mb-2 font-light tracking-wide">
            how are you feeling right now?
          </h1>
          <p className="text-white/70 text-sm font-light">slide the handle</p>
        </div>

        {/* Interactive area */}
        <div
          ref={ref}
          className="relative w-full max-w-md h-120 cursor-move select-none touch-none mt-20"
          onMouseDown={start}
          onTouchStart={start}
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
            fine
          </div>
          <div className="absolute right-1 top-1/2 -translate-y-5 text-white text-xs">
            stressed
          </div>

          <div
            className={`absolute w-7 h-7 rounded-full bg-white shadow-lg transition-transform ${dragging ? "scale-110" : "scale-100"}`}
            style={{
              left: `${pos.x}%`,
              top: `${pos.y}%`,
              transform: "translate(-50%, -50%)",
            }}
          />
        </div>

        <div className="fixed bottom-8 right-8 z-20">
          <NextButton onClick={onNext} />
        </div>

        {/* Debug information (optional) */}
        {/* <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 text-xs text-center">
          <div>
            Position: ({Math.round(pos.x)}, {Math.round(pos.y)})
          </div>
          <div>Mood: {getMood(pos.x, pos.y)}</div>
          <div className="flex items-center justify-center gap-2 mt-2">
            <div
              className="w-8 h-8 rounded border-2 border-white/50"
              style={{ backgroundColor: bg }}
            />
            <span>{bg}</span>
          </div>
        </div> */}
      </div>
    </div>
  );
}
