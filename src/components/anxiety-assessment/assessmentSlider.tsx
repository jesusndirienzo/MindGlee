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
  const max = 4;
  const percent = ((value[0] - min) / (max - min)) * 100;

  return (
    <div>
      <h2 className='font-bold text-lg text-center py-10'>{question}</h2>
      <div className='space-y-4 relative w-full'>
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
        {/* Moving label under the slider */}
        <div
          style={{
            position: 'absolute',
            left: `calc(${percent}% - 40px)`, // Adjust -40px for label width/center
            top: '2.2rem',
            width: '80px',
            textAlign: 'center',
            pointerEvents: 'none',
            transition: 'left 0.2s',
          }}
        >
          <p>{currentLevel.label}</p>
        </div>
      </div>
    </div>
  )
}
