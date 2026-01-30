// Example component demonstrating architecture patterns


'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'

const DIMENSIONS = [
  { id: 'Art Therapy', label: 'Art Therapy' },
  { id: 'Spirituality', label: 'Spirituality' },
  { id: 'Psychology', label: 'Psychology' },
  { id: 'Nutrition', label: 'Nutrition' },
  { id: 'Exercise', label: 'Exercise' },
]

export function ChangeSettings() {
  const [preferredName, setPreferredName] = useState('')
  const [selectedDimensions, setSelectedDimensions] = useState<string[]>([])

  function handleDimensionToggle(dimensionId: string) {
    setSelectedDimensions(prev =>
      prev.includes(dimensionId)
        ? prev.filter(id => id !== dimensionId)
        : [...prev, dimensionId]
    )
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    
    // Example API call
    const response = await fetch('/api/users/settings', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ preferredName, selectedDimensions })
    })
    
    const data = await response.json()
    console.log('Settings updated:', data)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-md">
      <div>
        <Label htmlFor="preferredName">Preferred Name</Label>
        <Input
          id="preferredName"
          type="text"
          value={preferredName}
          onChange={(e) => setPreferredName(e.target.value)}
          placeholder="What should we call you?"
        />
      </div>
      
      <div>
        <Label className="mb-3 block">Selected Dimensions</Label>
        <div className="space-y-3">
          {DIMENSIONS.map((dimension) => (
            <div key={dimension.id} className="flex items-center space-x-2">
              <Checkbox
                id={dimension.id}
                checked={selectedDimensions.includes(dimension.id)}
                onCheckedChange={() => handleDimensionToggle(dimension.id)}
              />
              <label
                htmlFor={dimension.id}
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
              >
                {dimension.label}
              </label>
            </div>
          ))}
        </div>
      </div>
      
      <Button type="submit">Save Changes</Button>
    </form>
  )
}
