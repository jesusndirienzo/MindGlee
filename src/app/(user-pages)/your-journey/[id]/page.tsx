import { notFound } from 'next/navigation'
import PageLayout from '@/components/page-layout/PageLayout'
import { BackButton } from '@/components/ui-components/BackButton'
import { ExerciseCard } from '@/components/ui-components/ExerciseCard'
import { getJourneyColors } from '@/lib/journey-colors'
import { getExercisesByJourneyId, getJourneyById } from '@/utils/mock-journeys'

export default async function JourneyDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  const journey = getJourneyById(id)

  if (!journey) {
    notFound()
  }

  const exercises = getExercisesByJourneyId(id)
  const colors = getJourneyColors(journey.color)

  const completedCount = exercises.filter((e) => e.completed).length
  const progress = (completedCount / journey.totalExercises) * 100

  return (
    <div className='relative flex flex-col h-screen overflow-hidden'>
      <div className='shrink-0'>
        <PageLayout
          leftComponent={<BackButton />}
          title={
            <div>
              <h1>{journey.name}</h1>
            </div>
          }
        />
      </div>

      <div className='h-full mb-10 flex overflow-y-auto overflow-x-hidden min-h-0'>
        <div className='flex flex-col items-center justify-center gap-6 w-full max-w-md mx-auto'>
          <div className='w-full'>
            <div className='flex flex-row justify-between'>
              <span
                className='body text-shadow-2xs'
                style={{ color: colors.progress }}
              >
                progress
              </span>
              <span
                className='body text-shadow-2xs'
                style={{ color: colors.progress }}
              >
                {journey.exercisesLeft} exercise
                {journey.exercisesLeft !== 1 ? 's' : ''} left
              </span>
            </div>
            <div className='h-2 bg-gray-200 rounded-full overflow-hidden'>
              <div
                className='h-full rounded-full transition-all duration-500 ease-out'
                style={{
                  width: `${progress}%`,
                  backgroundColor: colors.progress,
                }}
              />
            </div>
          </div>

          <div className='flex flex-col gap-4 w-full'>
            {exercises.map((exercise, index) => {
              let status: 'previous' | 'current' | 'next'

              if (exercise.completed) {
                status = 'previous'
              } else if (index === exercises.findIndex((e) => !e.completed)) {
                status = 'current'
              } else {
                status = 'next'
              }

              return (
                <ExerciseCard
                  key={exercise.id}
                  href={
                    status === 'current'
                      ? `/your-journey/${id}/exercise/${exercise.id}`
                      : undefined
                  }
                  name={exercise.name}
                  completed={exercise.completed}
                  status={status}
                  color={journey.color}
                  dimension={exercise.dimension}
                />
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
