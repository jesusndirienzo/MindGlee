"use client"

import { useState } from "react"
import { BackButton } from "@/components/back-button/back-button"
import { DimensionCard } from "@/components/dimension-card/dimension-card"
import { Button } from "@/components/ui/button"
import { dimensions } from "@/utils/mock-dimensions"

export default function DimensionSelectPage() {
  const [selectedIds, setSelectedIds] = useState<string[]>([])

  const toggleDimension = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((d) => d !== id) : [...prev, id]
    )
  }

  const handleContinue = () => {
    if (selectedIds.length === 0) return
    console.log("Selected dimensions:", selectedIds)
  }

  return (
    <div className="min-h-screen bg-white p-6 flex flex-col items-center">
      <header className="w-full max-w-md mb-8 flex justify-start">
        <BackButton />
      </header>

      <main className="w-full max-w-md flex-1 flex flex-col">
        <h1 className="text-3xl font-bold mb-4 text-center">Personalize your journey</h1>
        <p className="text-gray-500 mb-10 text-center text-base">
          Choose what feels most helpful for you right now <br />
          You can always change them later
        </p>

        <div className="w-full space-y-4">
          {dimensions.map((dim) => (
            <DimensionCard
              key={dim.id}
              name={dim.name}
              description={dim.description}
              icon={dim.icon}
              color={dim.color}
              isSelected={selectedIds.includes(dim.id)}
              onSelect={() => toggleDimension(dim.id)}
            />
          ))}
        </div>
      </main>

      <footer className=" max-w-md mt-10 pb-10">
        <Button
          onClick={handleContinue}
          disabled={selectedIds.length === 0}
          className="w-full rounded-full py-7 text-xl font-bold bg-black text-white hover:bg-gray-800 disabled:bg-gray-200 disabled:text-gray-500 hover:scale-105 transition-all"
        >
          Begin your journey
        </Button>
      </footer>
    </div>
  )
}