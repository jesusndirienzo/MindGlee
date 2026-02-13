import AnimatedGradientBackground from '@/components/AnimatedGradientBackground'

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <AnimatedGradientBackground>
        <div className='min-h-screen'>{children}</div>
      </AnimatedGradientBackground>
    </>
  )
}
