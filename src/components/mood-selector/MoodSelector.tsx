"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { NextButton } from "../NextButton";
import type { MoodSelectorProps, Position } from "./types";
import { getMood, getColor, getPosition } from "./helpers";

export default function MoodSelector({
  onColorChange,
  onNext,
  initialPosition,
}: MoodSelectorProps) {
  const areaRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const [pos, setPos] = useState<Position>(initialPosition || { x: 50, y: 50 });
  const [isDragging, setIsDragging] = useState(false);

  const bg = useMemo(() => getColor(pos.x, pos.y), [pos.x, pos.y]);

  useEffect(() => {
    onColorChange?.({ ...pos, color: bg, mood: getMood(pos.x, pos.y) });
  }, [pos, bg, onColorChange]);

  const updateFromPointer = (clientX: number, clientY: number) => {
    const el = areaRef.current;
    if (!el) return;
    setPos(getPosition(clientX, clientY, el.getBoundingClientRect()));
  };

  const onPointerDown = (e: React.PointerEvent) => {
    draggingRef.current = true;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromPointer(e.clientX, e.clientY);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!draggingRef.current) return;
    updateFromPointer(e.clientX, e.clientY);
  };

  const onPointerUp = () => {
    draggingRef.current = false;
    setIsDragging(false);
  };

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

        <div
          ref={areaRef}
          className="relative w-full max-w-md h-120 cursor-move select-none mt-20"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          style={{ touchAction: "none" }}
        >
          {/* Guide lines */}
          <div className="absolute inset-0">
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white" />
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
            className={`absolute w-7 h-7 rounded-full bg-white shadow-lg transition-transform ${
              isDragging ? "scale-110" : "scale-100"
            }`}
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
