'use client'

import FooterNavbar from '@/components/layout/footerNavbar'
import PageLayout from '@/components/page-layout/PageLayout'
import { JourneyCard } from '@/components/ui-components/JourneyCard'
import { MoodTrigger } from '@/components/ui-components/MoodTrigger'
import { useState } from 'react'
import { dimensions } from '@/utils/mock-dimensions'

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
      >
        <div className='w-full space-y-[20px] pb-4'>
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
      </PageLayout>

      <FooterNavbar />
    </div>
  )
}
