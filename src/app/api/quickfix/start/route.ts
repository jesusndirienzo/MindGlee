import { createClient } from "@supabase/supabase-js";

export async function POST(request: Request) {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
  );

  try {
    const authHeader = request.headers.get("authorization");

    if (!authHeader) {
      return Response.json(
        { error: "No authorization header" },
        { status: 401 },
      );
    }

    const token = authHeader.replace("Bearer ", "");
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser(token);

    if (authError || !user) {
      return Response.json({ error: "User no auth" }, { status: 401 });
    }

    const { data, error } = await supabase
      .from("quickfixsession")
      .insert([{ user_id: user.id, status: "active" }])
      .select();

    if (error) throw error;

    return Response.json({ success: true, session: data });
  } catch {
    return Response.json({ error: "Error" }, { status: 500 });
  }
}
