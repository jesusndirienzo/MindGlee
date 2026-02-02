"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { BackButton } from "@/components/back-button/back-button"
import { Button } from "@/components/ui/button"

export default function AboutYouPage() {
  const router = useRouter()
  
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "" as "MALE" | "FEMALE" | "OTHER" | "PREFER_NOT_TO_SAY" | "",
    helpContext: ""
  })

  const isFormValid = formData.name && formData.age && formData.gender && formData.helpContext

  const handleContinue = () => {
    if (!isFormValid) return
    router.push("/onboarding/select-dimensions")
  }

  const inputClasses = "w-full p-4 rounded-2xl border border-gray-100 bg-white text-sm focus:border-black outline-none transition-all text-black placeholder:text-gray-400"

  return (
    <div className="min-h-screen bg-white p-6 flex flex-col items-center">
      <header className="w-full max-w-md mb-8 flex justify-start">
        <BackButton fallbackRoute="/onboarding" />
      </header>

      <main className="w-full max-w-md flex-1 flex flex-col">
        <h1 className="text-2xl font-bold mb-4 text-center text-black">about you</h1>
        <p className="text-gray-500 mb-8 text-center text-sm">
          we want to get to know you better to <br />
          personalize your experience
        </p>

        <div className="w-full space-y-6">
          <div className="space-y-2">
            <label className="text-lg font-bold text-black">what is your name?</label>
            <input
              type="text"
              placeholder="your name"
              className={inputClasses}
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <label className="text-lg font-bold text-black">how old are you?</label>
            <input
              type="number"
              placeholder="your age"
              className={inputClasses}
              value={formData.age}
              onChange={(e) => setFormData({ ...formData, age: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <label className="text-lg font-bold text-black">what is your gender?</label>
            <select
              className={`${inputClasses} appearance-none bg-no-repeat bg-[right_1.5rem_center]`}
              style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='currentColor'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`, backgroundSize: '1.5em' }}
              value={formData.gender}
              onChange={(e) => setFormData({ ...formData, gender: e.target.value as any })}
            >
              <option value="" disabled>select your gender</option>
              <option value="MALE">male</option>
              <option value="FEMALE">female</option>
              <option value="OTHER">other</option>
              <option value="PREFER_NOT_TO_SAY">prefer not to say</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-lg font-bold text-black">what would you like help with?</label>
            <textarea
              placeholder="e.g. managing daily stress..."
              className={`${inputClasses} h-24 resize-none`}
              value={formData.helpContext}
              onChange={(e) => setFormData({ ...formData, helpContext: e.target.value })}
            />
          </div>
        </div>
      </main>

      <footer className="w-full max-w-md mt-10 pb-10">
        <Button 
          onClick={handleContinue} 
          disabled={!isFormValid}
          className="w-full rounded-full bg-black text-white hover:bg-gray-800 text-sm py-6"
        >
          continue
        </Button>
      </footer>
    </div>
  )
}