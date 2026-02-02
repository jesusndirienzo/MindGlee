import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY!,
);

export const dynamic = "force-static";

export async function GET(request: Request) {
  const authHeader = request.headers.get("authorization");
  const token = authHeader?.split(" ")[1];

  if (!token) {
    return new Response("Unauthorized", { status: 401 });
  }

  const { data: authUser, error: userError } =
    await supabase.auth.getUser(token);

  if (!authUser?.user || userError) {
    return new Response("Unauthorized", { status: 401 });
  }

  const logUser = authUser.user.id;

  const { data, error } = await supabase
    .from("JourneyPreference")
    .select("dimensionId")
    .eq("userId", logUser);

  if (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { "Content-Type": "applicaton/json" },
    });
  }
  return new Response(JSON.stringify({ dimensions: data }), {
    headers: { "Content-Type": "applicaton/json" },
  });
}
