"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

export function BackButton() {
  const router = useRouter()

  return (
    <Button 
      variant="outline" 
      size="icon"
      onClick={() => router.back()} 
      className="rounded-full h-12 w-12 border-2 border-black"
    >
      <ArrowLeft className="h-6 w-6 text-black" />
    </Button>
  )
}