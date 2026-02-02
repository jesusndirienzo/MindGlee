"use client";

// import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { CircleArrowLeftIcon } from "lucide-react";
// import { createClient } from "@supabase/supabase-js";
import FooterNavbar from "./layout/footerNavbar";
// import Dimensions from "@/app/(user-pages)/dimensions/page";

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
  const userDimensions = [{dimensionId: 1}, {dimensionId: 2}, {dimensionId: 3}];

  return (
    <>
      <div className="min-h-screen flex flex-col overflow-hidden">
        <header className="flex justify-between">
          <div>
            <CircleArrowLeftIcon className="h-10 w-10" strokeWidth={0.5} />
          </div>
        </header>

        <main className="flex-1  flex justify-center">
          <div className="flex flex-col items-center gap-13">
            <span className="text-2xl mt-15">your journey</span>

            {/* {userDimensions.map((d, i) => (
              <Button
                key={d.dimensionId || i}
                variant="outline"
                size="lg"
                className="rounded-full px-30 py-9 border-gray-400"
              >
                <span className="text-base">dimension name {dimensionId}</span>
              </Button>
            ))} */}
            <Button
              variant="outline"
              size="lg"
              className="rounded-full px-29 py-9  border-gray-400"
            >
              <span className="text-base">dimension name</span>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="rounded-full px-29 py-9  border-gray-400"
            >
              <span className="text-base">dimension name</span>
            </Button>
          </div>
        </main>
          <FooterNavbar />

      </div>
    </>
  );
}
