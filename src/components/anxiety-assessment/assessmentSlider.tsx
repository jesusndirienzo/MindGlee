import { Slider } from '@/components/ui/slider'
import { AssessmentType, AssessmentSliderProps } from './types'


export default function AssessmentSlider({
  question,
  value,
  onValueChange,
  onInteract,
  hasInteracted,
}: AssessmentSliderProps) {
  const currentLevel = AssessmentType[value[0]]

  return (
    <div>
      <h2 className='font-bold text-lg text-center py-10'>{question}</h2>
      <div className='space-y-4'>
        <Slider
          value={value}
          onValueChange={(val) => {
            onValueChange(val)
            onInteract()
          }}
          min={0}
          max={4}
          step={1}
          className='w-full slider-beige'
        />

        {hasInteracted && (
          <div className='text-center mt-6'>
            <p className='text-lg'>{currentLevel.label}</p>
          </div>
        )}
      </div>
    </div>
  )
}
