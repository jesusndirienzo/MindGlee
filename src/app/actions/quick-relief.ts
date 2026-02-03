"use server";

import prisma from "@/lib/prisma";
import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";

export async function createQuickReliefLog(reason: string, minutes: number) {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    throw new Error("No authentication");
  }

  const dbUser = await prisma.user.findUnique({
    where: { id: user.id },
  });

  if (!dbUser) {
    await prisma.user.create({
      data: {
        id: user.id,
        email: user.email || "",
      },
    });
  }

  try {
    const log = await prisma.quickReliefLog.create({
      data: {
        userId: user.id,
        userInput: reason,
        requestedDuration: minutes,
        llmCategory: "pending",
        sanityActivityId: "pending",
      },
    });

    return { success: true, data: log };
  } catch (error) {
    return { success: false, error };
  }
}
