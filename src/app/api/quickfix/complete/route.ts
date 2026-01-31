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
      return Response.json({ error: "user no auth" }, { status: 401 });
    }

    const { sessionId } = await request.json();

    const { data: session, error: fetchError } = await supabase
      .from("quickfixsession")
      .select("*")
      .eq("id", sessionId)
      .eq("user_id", user.id)
      .single();

    if (fetchError || !session) {
      return Response.json({ error: "session no found" }, { status: 404 });
    }

    if (session.status === "completed") {
      return Response.json(
        { error: "This session is completed" },
        { status: 400 },
      );
    }

    const { data, error } = await supabase
      .from("quickfixsession")
      .update({ status: "completed" })
      .eq("id", sessionId)
      .select();

    if (error) throw error;

    return Response.json({
      success: true,
      session: data,
    });
  } catch {
    return Response.json({ error: "Error" }, { status: 500 });
  }
}
