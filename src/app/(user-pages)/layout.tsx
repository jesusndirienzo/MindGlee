import { NavBar } from "@/components/layout/navbar";
import { MoodProvider } from "@/contexts/MoodContext";
import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";

export default async function ProfilePagesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const {
    data: { user },
  } = await supabase.auth.getUser();
  return (
    <MoodProvider>
      <div className="min-h-screen flex flex-col">
        {user && <NavBar />}
        <main className="flex-1 container mx-auto px-4 pt-16 pb-8 max-w-4xl">
          {children}
        </main>
        <footer className="border-t py-6 mt-auto hidden md:block">
          <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
            © 2026 MindGlee. All rights reserved.
          </div>
        </footer>
      </div>
    </MoodProvider>
  );
}
