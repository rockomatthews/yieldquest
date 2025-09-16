import { NextResponse } from "next/server";
import { getSupabaseServer } from "@/lib/supabaseServer";

export async function GET() {
  try {
    const supabase = getSupabaseServer();
    if (supabase) {
      const { data, error } = await supabase
        .from("leaderboard")
        .select("wallet,username,xp,guild")
        .order("xp", { ascending: false })
        .limit(50);
      if (error) throw error;
      return NextResponse.json({ leaderboard: data });
    }
    throw new Error("Supabase not configured");
  } catch (_) {
    return NextResponse.json({
      leaderboard: [
        { wallet: "0xabc...123", username: "Alice", xp: 1200, guild: "LiqWizards" },
        { wallet: "0xdef...456", username: "Bob", xp: 900, guild: "APR Hunters" },
      ],
    });
  }
}


