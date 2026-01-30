"use client"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface NavButtonProps {
  children: React.ReactNode
  onClick?: () => void
  disabled?: boolean
  className?: string
}

export function NavButton({ children, onClick, disabled, className }: NavButtonProps) {
  return (
    <Button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        " rounded-full py-7 text-xl font-bold bg-black text-white hover:bg-gray-800 disabled:bg-gray-200 disabled:text-gray-500 transition-all hover:scale-105",
        className
      )}
    >
      {children}
    </Button>
  )
}