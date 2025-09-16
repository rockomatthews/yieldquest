import { NextResponse } from "next/server";
import { getSupabaseServer } from "@/lib/supabaseServer";

export async function GET() {
  try {
    const supabase = getSupabaseServer();
    if (supabase) {
      const { data, error } = await supabase.from("quests").select("id,title,type,reward_xp,active").order("created_at", { ascending: false });
      if (error) throw error;
      return NextResponse.json({ quests: data });
    }
    throw new Error("Supabase not configured");
  } catch (_) {
    return NextResponse.json({
      quests: [
        { id: "q1", title: "Stake any ETH pool", type: "daily", reward_xp: 25, active: true },
        { id: "q2", title: "Bond assets to a pool", type: "weekly", reward_xp: 100, active: true },
      ],
    });
  }
}


