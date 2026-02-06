// Example component demonstrating architecture patterns

'use client'

import { useState } from 'react'
import { Button } from '@/components/ui-shadcn/button'
import { Input } from '@/components/ui-shadcn/input'
import { Label } from '@/components/ui-shadcn/label'

export function ChangeAccountInfo() {
  const [preferredName, setPreferredName] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    // Example API call
    const response = await fetch('/api/users/settings', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ preferredName }),
    })

    const data = await response.json()
    console.log('Settings updated:', data)
  }

  return (
    <form onSubmit={handleSubmit} className='space-y-6 max-w-md'>
      <div>
        <Label htmlFor='preferredName'>Preferred Name</Label>
        <Input
          id='preferredName'
          type='text'
          value={preferredName}
          onChange={(e) => setPreferredName(e.target.value)}
          placeholder='What should we call you?'
        />
      </div>

      <Button type='submit'>Save Changes</Button>
    </form>
  )
}
