"use client";
import { useState } from "react";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { BackButton } from "@/components/back-button/back-button";

export default function QuickRelief() {
  const [minutes, setMinutes] = useState<number[]>([5]);

  return (
    <div className="flex flex-col min-h-screen w-full max-w-md mx-auto px-6 py-12">
      <header className="w-full mb-8 flex justify-start">
        <BackButton fallbackRoute="/your-journey" />
      </header>

      <div className="flex-1 flex flex-col justify-center space-y-16 pb-40">
        <div className="w-full space-y-10">
          <h2 className="text-[28px] leading-tight font-normal text-center text-slate-800">
            what is making you feel anxious?
          </h2>

          <div className="px-2">
            <Input
              placeholder="e.g. feeling anxious about work"
              className="h-14 rounded-3xl border-slate-200 bg-white px-6 text-slate-600 placeholder:text-slate-300 focus-visible:ring-slate-200"
            />
          </div>
        </div>

        <div className="w-full space-y-6">
          <p className="text-center text-slate-500 text-sm font-light">
            how long do you want to spend?
          </p>
          <div className="relative pt-2 px-2">
            <Slider
              value={minutes}
              min={1}
              max={10}
              step={1}
              onValueChange={(val: number[]) => setMinutes(val)}
              className="w-full cursor-pointer"
            />
            <div className="flex justify-center mt-4">
              <span className="text-sm text-slate-400 font-light">
                {minutes[0]} min
              </span>
            </div>
          </div>
        </div>

        <div className="w-full">
          <Button
            variant="outline"
            className="w-full h-14 rounded-full border-black text-slate-800 text-lg font-normal hover:bg-slate-50 transition-all active:scale-[0.98]"
          >
            start
          </Button>
        </div>
      </div>
    </div>
  );
}
