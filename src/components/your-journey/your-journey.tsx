"use client";

import { useEffect, useState } from "react";
import { Button } from "../ui/button";
import { BackButton } from "../back-button/back-button";
import { Card } from "../ui/card";
// import { createClient } from "@supabase/supabase-js";
import FooterNavbar from "../layout/footerNavbar";
import { dimensions } from "@/utils/mock-dimensions";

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
  const [selectedDimensionIds, setSelectedDimensionIds] = useState<string[]>(() => {
    // Initialize state from localStorage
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
      <div className="min-h-screen flex flex-col overflow-hidden">
        <header className="flex justify-between">
          <BackButton fallbackRoute="/onboarding/select-dimensions" />
        </header>

        <main className="flex-1 flex justify-center">
          <div className="flex flex-col items-center gap-4 w-full max-w-md px-4">
            <span className="text-2xl mt-8">your journey</span>

            {userDimensions.length > 0 ? (
              userDimensions.map((dim) => (
                <div
                  key={dim.id}
                  className="w-full rounded-full border border-gray-400 px-8 py-3 text-center"
                >
                  {dim.name}
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-sm">No dimensions selected yet</p>
            )}
          </div>
        </main>
        <FooterNavbar />
      </div>
    </>
  );
}
