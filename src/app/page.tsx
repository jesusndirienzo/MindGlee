import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";
import { signOut } from "./login/actions";
import { Button } from "@/components/ui/button";
import AnimatedGradientBackground from "@/components/AnimatedGradientBackground";

export default async function Home() {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <AnimatedGradientBackground>
      <main className="flex min-h-screen flex-col items-center justify-center p-24">
        <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm flex flex-col gap-4">
          <h1 className="text-4xl font-bold text-brand-blue">MindGlee</h1>
          {user ? (
            <div className="flex flex-col items-center gap-4">
              <p>
                Logged in as: <span className="font-bold">{user.email}</span>
              </p>
              <form>
                <Button formAction={signOut} variant="outline">
                  Sign out
                </Button>
              </form>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-4">
              <p>You are not logged in.</p>
              <a href="/login">
                <Button>Log in</Button>
              </a>
            </div>
          )}
        </div>
      </main>
    </AnimatedGradientBackground>
  );
}
