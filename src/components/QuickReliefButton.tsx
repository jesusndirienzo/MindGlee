"use client";

import Link from "next/link";

export default function QuickRelief() {
  return (
    <footer className="fixed bottom-0 left-0 w-full">
      <div className="relative  pt-14 pb-10 flex flex-col items-center">
        <div className="absolute top-0 -translate-y-1/2">
          <Link
            href="/quick-relief"
            className="h-20 w-20 rounded-full border border-gray-400 bg-white shadow-sm hover:bg-gray-50 transition-all active:scale-95 flex items-center justify-center"
          ></Link>
        </div>
        <p className="text-gray-500 font-medium text-sm tracking-widest ">
          quick relief
        </p>
      </div>
    </footer>
  );
}
