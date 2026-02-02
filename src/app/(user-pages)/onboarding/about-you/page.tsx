"use client"

import { useRouter } from "next/navigation"
import { BackButton } from "@/components/back-button/back-button"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function AboutYouPage() {
  const router = useRouter()

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault()
    router.push("/onboarding/select-dimensions")
  }

  return (
    <main className="min-h-screen bg-white p-6 flex flex-col font-[family-name:var(--font-work-sans)]">
      <div className="mb-8">
        <BackButton fallbackRoute="/login" />
      </div>

      <div className="flex-1 max-w-md mx-auto w-full space-y-8">
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold tracking-tight">about you</h1>
          <p className="text-gray-500 text-sm">we want to get to know you better to personalize your experience.</p>
        </div>

        <form onSubmit={handleNext} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-sm font-medium">how should we call you?</Label>
            <Input 
              id="name" 
              placeholder="your name" 
              className="rounded-xl border-gray-200 h-12 focus-visible:ring-black"
              required 
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="age" className="text-sm font-medium">how old are you?</Label>
            <Input 
              id="age" 
              type="number" 
              placeholder="your age" 
              className="rounded-xl border-gray-200 h-12 focus-visible:ring-black"
              required 
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="gender" className="text-sm font-medium">gender</Label>
            <select 
              id="gender"
              className="flex h-12 w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black transition-all appearance-none"
              required
            >
              <option value="" disabled selected>select your gender</option>
              <option value="male">male</option>
              <option value="female">female</option>
              <option value="non-binary">non-binary</option>
              <option value="prefer-not-to-say">prefer not to say</option>
            </select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="help" className="text-sm font-medium">what would you like to have help with?</Label>
            <textarea 
              id="help"
              placeholder="describe what brings you here..."
              className="w-full min-h-[120px] p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-black transition-all resize-none text-sm"
              required
            />
          </div>

          <div className="pt-4">
            <Button 
              type="submit"
              className="w-full rounded-full bg-black text-white h-12 hover:bg-gray-800 transition-all font-medium text-sm"
            >
              continue
            </Button>
          </div>
        </form>
      </div>
    </main>
  )
}