"use client"

import { Card } from "@/components/ui/card"
import { LucideIcon, Check } from "lucide-react"
import { cn } from "@/lib/utils"

interface DimensionCardProps {
  name: string
  description: string
  icon: LucideIcon
  color: string
  isSelected: boolean
  onSelect: () => void
}

export function DimensionCard({
  name,
  description,
  icon: Icon,
  color,
  isSelected,
  onSelect,
}: DimensionCardProps) {
  return (
    <Card
      onClick={onSelect}
      className={cn(
        "relative cursor-pointer transition-all duration-200 p-4 flex items-center gap-4 border-2 rounded-[28px] hover:scale-105",
        color,
        isSelected ? "border-black" : "border-transparent"
      )}
    >
      <div className="p-3 bg-white rounded-2xl shadow-sm">
        <Icon className="h-6 w-6 text-gray-800" />
      </div>
      
      <div className="flex flex-col flex-1">
        <span className="text-lg font-bold text-black">{name}</span>
        <span className="text-sm text-gray-500">{description}</span>
      </div>

      {isSelected && (
        <div className="bg-black rounded-full p-1">
          <Check className="h-4 w-4 text-white" />
        </div>
      )}
    </Card>
  )
}