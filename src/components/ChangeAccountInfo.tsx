// Example component demonstrating architecture patterns

'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { FixedButton } from './ui-components/FixedButton'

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
        <Label htmlFor='preferredName' className='body'>
          preferred name
        </Label>
        <Input
          id='preferredName'
          type='text'
          value={preferredName}
          onChange={(e) => setPreferredName(e.target.value)}
          placeholder='What should we call you?'
        />
      </div>

      <FixedButton type='submit'>save changes</FixedButton>
    </form>
  )
}
