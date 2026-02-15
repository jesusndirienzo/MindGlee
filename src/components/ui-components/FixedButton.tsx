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
    <div className='sticky bottom-0 left-0 right-0 px-5 sm:px-5 pb-10 pt-4 bg-color-main'>
      <div className='w-full max-w-md mx-auto'>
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
