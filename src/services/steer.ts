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

    let poolsUnknown: unknown[] = [];
    if (data && typeof data === "object" && Array.isArray((data as { pools?: unknown }).pools)) {
      poolsUnknown = (data as { pools?: unknown[] }).pools ?? [];
    } else if (Array.isArray(data)) {
      poolsUnknown = data;
    }

    const pools = poolsUnknown
      .filter((x): x is Record<string, unknown> => typeof x === "object" && x !== null)
      .slice(0, limit)
      .map((p, idx) => ({
        id: String((p.id as string | number | undefined) ?? idx),
        name: (p.name as string | undefined) ?? `Pool #${idx + 1}`,
        chainId: (p.chainId as number | undefined) ?? chainId,
        apr: Number((p.apr as number | string | undefined) ?? 0),
        address: p.address as string | undefined,
      }));

    return pools;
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


