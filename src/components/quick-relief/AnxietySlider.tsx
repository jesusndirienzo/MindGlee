'use client'

import { Slider } from '@/components/ui/slider'
import { AssessmentType } from './types'
import PageLayout from '../page-layout/PageLayout'
import { BackButton } from '@/components/ui-components/BackButton'

interface Props {
  value: number[]
  onChange: (val: number[]) => void
}

export default function AnxietySlider({ value, onChange }: Props) {
  const color = AssessmentType[value[0] - 1].color;
  return (
    <div className='w-full'>
      <PageLayout
        leftComponent={<BackButton fallbackRoute='/onboarding/about-you' />}
        title={
          <div className='px-4 sm:px-6'>
            <h1 className='title'>how are you feeling today?</h1>
          </div>
        }
      >
        <div className='flex flex-col pt-7'>
          <div className='min-h-[6rem] flex items-center justify-center px-4'>
            <h2 className="text-lg text-center">
              {AssessmentType[value[0] - 1].description ?? ''}
            </h2>
          </div>
          <div>
            <div className='text-center min-h-[4rem] flex items-center justify-center mt-30 transition-all duration-200 ease-out'>
              {AssessmentType[value[0] - 1].label}
            </div>
            <Slider
              value={value}
              min={1}
              max={10}
              step={1}
              onValueChange={onChange}
              className='w-full max-w-4xl cursor-pointer pt-4 pb-5'
              color={color || 'var(--color-emerald)'}
            />
          </div>
        </div>
      </PageLayout>
    </div>
  )
}

// 'use client'

// import { Slider } from '@/components/ui/slider'
// import { AssessmentType } from './types'
// import PageLayout from '../page-layout/PageLayout'
// import { BackButton } from '@/components/ui-components/BackButton'

// interface Props {
//   value: number[]
//   onChange: (val: number[]) => void
// }

// export default function AnxietySlider({ value, onChange }: Props) {
//   const color = AssessmentType[value[0] - 1].color;
//   return (
//     <div className='w-full'>
//       <PageLayout
//         leftComponent={<BackButton fallbackRoute='/onboarding/about-you' />}
//         title={
//           <div className='px-4 sm:px-6'>
//             <h1 className='title'>how are you feeling today?</h1>
//           </div>
//         }
//       >
//         <div className='flex flex-col gap-20 pt-7'>
//           {AssessmentType[value[0] - 1].description && (
//             <h2 className="text-lg text-center py-10 mb-5">
//               {AssessmentType[value[0] - 1].description}
//             </h2>
//           )}
//           <div className='flex flex-col pt-7'>
//   <div className='min-h-[6rem] flex items-center justify-center px-4'>
//     <h2 className="text-lg text-center">
//       {AssessmentType[value[0] - 1].description ?? ''}
//     </h2>
//   </div>
//   <div>
//     <div className='text-center min-h-[4rem] flex items-center justify-center'>
//       {AssessmentType[value[0] - 1].label}
//     </div>
//     <Slider
//       value={value}
//       min={1}
//       max={10}
//       step={1}
//       onValueChange={onChange}
//       className='w-full max-w-4xl cursor-pointer pt-4 pb-5'
//       color={color || 'var(--color-emerald)'}
//     />
//   </div>
// </div>
//           {/* <div>
//             <div className=' text-center min-h-[3rem]'>
//               {AssessmentType[value[0] - 1].label}
//             </div>
//             <Slider
//               value={value}
//               min={1}
//               max={10}
//               step={1}
//               onValueChange={onChange}
//               className='w-full max-w-4xl cursor-pointer pt-4 pb-5'
//               color={color || 'var(--color-emerald)'}
//             />
//           </div>
//         </div> */}
//       </PageLayout>
//     </div>
//   )
// }
