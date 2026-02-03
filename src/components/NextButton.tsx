"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface NextButtonProps {
  fallbackRoute?: string;
  onClick?: () => void;
}

export function NextButton({ fallbackRoute, onClick }: NextButtonProps) {
  const router = useRouter();

  const handleClick = () => {
    if (onClick) {
      onClick();
      return;
    }
    if (fallbackRoute) {
      router.push(fallbackRoute);
    } else {
      router.back();
    }
  };

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={handleClick}
      className="rounded-full h-9 w-9 border-white hover:bg-gray-100 transition-colors"
    >
      <ArrowRight className="h-6 w-6 text-white" />
    </Button>
  );
}
