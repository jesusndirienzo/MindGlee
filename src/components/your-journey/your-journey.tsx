'use client'

import { useState } from 'react'
import { DimensionCard } from '../ui/DimensionCard'
import { Button } from '../ui-shadcn/button'
import FooterNavbar from '../layout/footerNavbar'
import { dimensions } from '@/utils/mock-dimensions'
import Link from 'next/link'
import { JourneyCard } from '../ui/JourneyCard'
import { BackButton } from '../ui/BackButton'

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
    <>
      {/* <div className='min-h-screen flex flex-col'>
        <header className='w-full max-w-md px-6 pt-6 pb-4 flex justify-start mx-auto flex-shrink-0'></header>

        <main className='w-full max-w-md flex-1 flex flex-col mx-auto px-10 pb-48 sm:pb-20'>
          <h1 className='title mb-4 text-center text-black py-6'>
            your journey
          </h1>

          <div className='w-full flex-1'>
            {userDimensions.length > 0 ? (
              userDimensions.map((dim) => (
                <JourneyCard
                  key={dim.id}
                  name={dim.name}
                  description={dim.description}
                  icon={dim.icon}
                  isSelected={false}
                  onSelect={() => {}}
                />
              ))
            ) : (
              <p className='text-gray-500 subtitle text-center'>
                No dimensions selected yet
              </p>
            )}
          </div>
        </main> */}

      <div className='relative flex flex-col h-[calc(100vh-64px-80px)]'>
        {/* FIXED TITLE */}
        <div className='h-18' />
        <div className='flex-shrink-0'>
          <div className='h-34 flex flex-col items-center gap-2 text-center'>
            <h1 className='title'>your journey</h1>
          </div>
        </div>

        {/* SCROLLABLE CONTENT */}
        <div className='flex-1 overflow-y-auto'>
          <div className='w-full space-y-4 pb-4'>
            {userDimensions.length > 0 ? (
              userDimensions.map((dim) => (
                <JourneyCard
                  key={dim.id}
                  name={dim.name}
                  description={dim.description}
                  icon={dim.icon}
                  isSelected={false}
                  onSelect={() => {}}
                />
              ))
            ) : (
              <p className='text-gray-500 subtitle text-center'>
                No dimensions selected yet
              </p>
            )}
          </div>
        </div>

        <FooterNavbar />
      </div>
    </>
  )
}
