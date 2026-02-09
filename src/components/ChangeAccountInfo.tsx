// // Example component demonstrating architecture patterns

// 'use client'

// import { useState } from 'react'
// import { Button } from '@/components/ui/button'
// import { Input } from '@/components/ui/input'
// import { Label } from '@/components/ui/label'
// import { FixedButton } from './ui-components/FixedButton'

// export function ChangeAccountInfo() {
//   const [preferredName, setPreferredName] = useState('')

//   async function handleSubmit(e: React.FormEvent) {
//     e.preventDefault()

//     // Example API call
//     const response = await fetch('/api/users/settings', {
//       method: 'PUT',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({ preferredName }),
//     })

//     const data = await response.json()
//     console.log('Settings updated:', data)
//   }

//   return (
//     <form onSubmit={handleSubmit} className='max-w-md'>
//       <div className='flex flex-col gap-3'>
//         <Label htmlFor='preferredName' className='secondary'>
//           preferred name
//         </Label>
//         <Input
//           id='preferredName'
//           type='text'
//           value={preferredName}
//           onChange={(e) => setPreferredName(e.target.value)}
//           placeholder='what should we call you?'
//           className='rounded-full'
//         />
//       </div>

//       <FixedButton type='submit'>save changes</FixedButton>
//     </form>
//   )
// }

'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { FixedButton } from './ui-components/FixedButton'
import { Button } from './ui/button'

export function ChangeAccountInfo() {
  const [preferredName, setPreferredName] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [saveSuccess, setSaveSuccess] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setIsLoading(true)
    setSaveSuccess(false)

    try {
      const response = await fetch('/api/users/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ preferredName }),
      })

      const data = await response.json()
      console.log('Settings updated:', data)

      setSaveSuccess(true)
      setTimeout(() => setSaveSuccess(false), 3000)
    } catch (error) {
      console.error('Error updating settings:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      {/* Preferred Name */}
      <div className='gap-2 flex flex-col items-center'>
        <Label htmlFor='preferredName' className='body lowercase'>
          preferred name
        </Label>
        <Input
          id='preferredName'
          type='text'
          value={preferredName}
          onChange={(e) => setPreferredName(e.target.value)}
          placeholder='what should we call you?'
          className='rounded-full border-gray-200 placeholder:text-sm'
        />
      </div>

      {/* Success Message */}
      {saveSuccess && (
        <div className='p-4 bg-green-50 border border-green-200 rounded-3xl'>
          <p className='secondary text-green-700 text-center lowercase'>
            changes saved successfully ✓
          </p>
        </div>
      )}

      {/* Submit Button */}
      <FixedButton type='submit' disabled={isLoading}>
        {isLoading ? 'saving...' : 'save changes'}
      </FixedButton>
    </form>
  )
}
