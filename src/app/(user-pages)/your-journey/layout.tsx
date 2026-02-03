"use client";

import { BackButton } from "@/components/back-button/back-button";
import { MoodTrigger } from "@/components/MoodTrigger";
import { ReactNode } from "react";

export default function YourJourneyLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="relative min-h-screen">
      <header className="flex flex-row justify-between items-center">
        <BackButton />
        <MoodTrigger />
      </header>

      {children}
    </div>
  );
}
