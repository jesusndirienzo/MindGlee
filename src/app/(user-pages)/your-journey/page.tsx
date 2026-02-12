'use client'

import FooterNavbar from '@/components/layout/footerNavbar'
import PageLayout from '@/components/page-layout/PageLayout'
import { JourneyCard } from '@/components/ui-components/JourneyCard'
import { MoodTrigger } from '@/components/ui-components/MoodTrigger'
import { useState } from 'react'
import { dimensions } from '@/utils/mock-dimensions'
import { journeys } from '@/utils/mock-journeys'

//Code for fetching user dimensions from Supabase is commented out for now

// const supabase = createClient(
//   process.env.NEXT_PUBLIC_SUPABASE_URL!,
//   process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY!,
// );

// export default function YourJourney() {
//   const [userDimensions, setUserDimensions] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     async function loadUserDimensions() {
//       setLoading(true);
//       try {
//         const {
//           data: { session },
//         } = await supabase.auth.getSession();

//         const accessToken = session?.access_token;

//         if (!accessToken) {
//           alert("Error loading data. Please log in.");
//           setLoading(false);
//           return;
//         }

//         const response = await fetch("/api/getalluserdimensions", {
//           headers: { Authorization: `Bearer ${accessToken}` },
//         });

//         if (!response.ok) {
//           alert("Failed to load dimensions");
//           setLoading(false);
//           return;
//         }

//         const result = await response.json();
//         setUserDimensions(result.dimensions || []);
//       } catch (error) {
//         alert("Failed to load dimensions.");
//       } finally {
//         setLoading(false);
//       }
//     }
//     loadUserDimensions();
//   }, []);

export default function YourJourney() {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [selectedDimensionIds, setSelectedDimensionIds] = useState<string[]>(
    () => {
      if (typeof window !== 'undefined') {
        const stored = localStorage.getItem('selectedDimensions')
        return stored ? JSON.parse(stored) : []
      }
      return []
    }
  )

  // Get the full dimension objects for selected IDs
  const userDimensions = dimensions.filter((d) =>
    selectedDimensionIds.includes(d.id)
  )

  return (
    <div className='relative flex flex-col h-screen'>
      <PageLayout
        rightComponent={<MoodTrigger />}
        title={
          <div>
            <h1 className='title'>your journey</h1>
          </div>
        }
      ></PageLayout>

      <div className='flex justify-center px-4'>
        <div className='flex flex-col gap-4 w-full max-w-md'>
          {journeys.map((journey) => (
            <JourneyCard
              key={journey.id}
              href={`/your-journey/${journey.id}`}
              name={journey.name}
              exercisesLeft={journey.exercisesLeft}
              totalExercises={journey.totalExercises}
              color={journey.color}
            />
          ))}
        </div>
      </div>
      <FooterNavbar />
    </div>
  )
}
