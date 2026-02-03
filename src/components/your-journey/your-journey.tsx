"use client";

import { useState } from "react";
import { BackButton } from "../back-button/back-button";
import { DimensionCard } from "../dimension-card/dimension-card";
import { Button } from "../ui/button";
import FooterNavbar from "../layout/footerNavbar";
import { dimensions } from "@/utils/mock-dimensions";
import Link from "next/link";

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
  const [selectedDimensionIds, setSelectedDimensionIds] = useState<string[]>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem("selectedDimensions");
      return stored ? JSON.parse(stored) : [];
    }
    return [];
  });

  // Get the full dimension objects for selected IDs
  const userDimensions = dimensions.filter(d => selectedDimensionIds.includes(d.id));

  return (
    <>
      <div className="fixed inset-0 bg-white flex flex-col">
        <header className="w-full max-w-md px-6 pt-6 pb-4 flex justify-start mx-auto flex-shrink-0">
          <BackButton fallbackRoute="/onboarding/select-dimensions" />
        </header>

        <main className="w-full max-w-md flex-1 flex flex-col mx-auto px-10 overflow-y-auto pb-48 sm:pb-20">
          <h1 className="text-2xl font-bold mb-4 text-center text-black py-6">your journey</h1>

          <div className="w-full space-y-4 flex-1">
            {userDimensions.length > 0 ? (
              userDimensions.map((dim) => (
                <DimensionCard
                  key={dim.id}
                  name={dim.name}
                  description={dim.description}
                  icon={dim.icon}
                  isSelected={false}
                  onSelect={() => {}}
                />
              ))
            ) : (
              <p className="text-gray-500 text-sm text-center">No dimensions selected yet</p>
            )}
          </div>
          <div className="w-full mt-6 mb-4 py-3 flex-shrink-0">
            <Link href="onboarding/select-dimensions">
              <Button size="sm" className="w-full rounded-full bg-black text-white hover:bg-gray-800 text-sm py-4">
                reselect your dimensions
              </Button>
            </Link>
          </div>
          
        </main>
        <FooterNavbar />
      </div>
    </>
  );
}
