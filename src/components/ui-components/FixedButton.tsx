import { Button } from '@/components/ui/button'

interface FixedButtonProps {
  children: React.ReactNode
  formAction?: () => void
  onClick?: () => void
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
  variant?: 'default' | 'outline'
}

export function FixedButton({
  children,
  formAction,
  onClick,
  disabled = false,
  type = 'button',
  variant,
}: FixedButtonProps) {
  return (
    <div className='fixed bottom-0 left-0 right-0 px-12 py-[32px] bg-color-main'>
      <div className='max-w-screen mx-auto flex justify-center'>
        <Button
          formAction={formAction}
          onClick={onClick}
          className='subtitle w-full'
          disabled={disabled}
          type={type}
          variant={variant}
        >
          {children}
        </Button>
      </div>
    </div>
  )
}
