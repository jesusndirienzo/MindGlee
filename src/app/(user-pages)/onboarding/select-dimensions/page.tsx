"use client"

import { useState } from "react"
import { BackButton } from "@/components/back-button/back-button"
import { DimensionCard } from "@/components/dimension-card/dimension-card"
import { Button } from "@/components/ui/button"
import { dimensions } from "@/utils/mock-dimensions"
import Link from "next/link"

export default function DimensionSelectPage() {
  const [selectedIds, setSelectedIds] = useState<string[]>([])

  const toggleDimension = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((d) => d !== id) : [...prev, id]
    )
  }

  const handleContinue = () => {
    if (selectedIds.length === 0) return
    // Store selected dimensions in localStorage
    localStorage.setItem("selectedDimensions", JSON.stringify(selectedIds))
    console.log("Selected dimensions:", selectedIds)
  }

  return (
    <div className="min-h-screen bg-white p-6 flex flex-col items-center">
      <header className="w-full max-w-md mb-8 flex justify-start">
        <BackButton fallbackRoute="/onboarding/about-you" /> 

      </header>

      <main className="w-full max-w-md flex-1 flex flex-col">
        <h1 className="text-2xl font-bold mb-4 text-center text-black">personalize your journey</h1>
        <p className="text-gray-500 mb-10 text-center text-sm">
          choose what feels most helpful for you right now <br />
          you can always change them later
        </p>

        <div className="w-full space-y-4">
          {dimensions.map((dim) => (
            <DimensionCard
              key={dim.id}
              name={dim.name}
              description={dim.description}
              icon={dim.icon}
              isSelected={selectedIds.includes(dim.id)}
              onSelect={() => toggleDimension(dim.id)}
            />
          ))}
        </div>
      </main>

      <footer className=" w-full max-w-md mt-10 pb-10">
        <Link href="/your-journey"> <Button 
          onClick={handleContinue} 
          disabled={selectedIds.length === 0}
          className="w-full rounded-full bg-black text-white hover:bg-gray-800 text-sm"
        >
        begin your journey
        </Button></Link>
       
      </footer>
    </div>
  )
}