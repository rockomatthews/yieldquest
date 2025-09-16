export type SteerPool = {
  id: string;
  name: string;
  chainId: number;
  apr: number;
  address?: string;
};

const STEER_API_BASE = process.env.NEXT_PUBLIC_STEER_API_BASE || "";

export async function fetchTopPoolsByAPR(chainId: number, limit: number): Promise<SteerPool[]> {
  try {
    if (!STEER_API_BASE) throw new Error("STEER_API_BASE not set");
    const url = `${STEER_API_BASE}/v1/pools?chainId=${chainId}&sort=apr&order=desc&limit=${limit}`;
    const res = await fetch(url, { next: { revalidate: 60 } });
    if (!res.ok) throw new Error(`Steer API error ${res.status}`);
    const data: unknown = await res.json();
    const pools = Array.isArray((data as any)?.pools) ? (data as any).pools : Array.isArray(data) ? (data as any) : [];
    return pools.slice(0, limit).map((p: Record<string, unknown>, idx: number) => ({
      id: String(p.id ?? idx),
      name: p.name ?? `Pool #${idx + 1}`,
      chainId: p.chainId ?? chainId,
      apr: Number(p.apr ?? 0),
      address: p.address,
    }));
  } catch {
    // Fallback placeholder pools
    return Array.from({ length: limit }).map((_, i) => ({
      id: `mock-${i + 1}`,
      name: `ETH Pool ${i + 1}`,
      chainId,
      apr: Math.round(500 + Math.random() * 1500) / 100,
    }));
  }
}


