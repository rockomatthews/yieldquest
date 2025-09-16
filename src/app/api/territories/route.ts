import { NextResponse } from "next/server";
import { fetchTopPoolsByAPR } from "@/services/steer";

export async function GET() {
  const pools = await fetchTopPoolsByAPR(1, 10); // Ethereum chainId 1
  // Map pools into hex-territories payload
  const territories = pools.map((p, i) => ({
    id: p.id,
    name: p.name,
    apr: p.apr,
    chainId: p.chainId,
    q: i, // axial coords placeholder
    r: Math.floor(i / 5),
  }));
  return NextResponse.json({ territories });
}


