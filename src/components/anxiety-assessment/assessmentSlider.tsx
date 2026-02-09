import { Slider } from '@/components/ui/slider'
import { AssessmentType, AssessmentSliderProps } from './types'

export default function AssessmentSlider({
  question,
  value,
  onValueChange,
}: AssessmentSliderProps) {
  const currentLevel = AssessmentType[value[0]]

  // Calculate the left position as a percentage
  const min = 0;
  const max = 3;
  const percent = ((value[0] - min) / (max - min)) * 100;

  return (
    <div>
      <h2 className='font-bold text-lg text-center py-10'>{question}</h2>
      <div className='space-y-4 relative w-full max-w-xs mx-auto'>
        {/* Moving label above the slider */}
        <div
          className="transition-all duration-200 ease-out"
          style={{
            position: 'absolute',
            left: `min(max(${percent}%, 8%), 92%)`, // Clamp between 8% and 92%
            top: '-2.2rem',
            transform: 'translateX(-50%)',
            textAlign: 'center',
            pointerEvents: 'none',
            whiteSpace: 'nowrap',
          }}
        >
          <p>{currentLevel.label}</p>
        </div>
        <Slider
          value={value}
          onValueChange={(val) => {
            onValueChange(val)
          }}
          min={min}
          max={max}
          step={1}
          className='w-full slider-beige'
        />
      </div>
    </div>
  )
}
