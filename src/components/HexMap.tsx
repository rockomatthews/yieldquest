"use client";

import { useEffect, useState } from "react";
import { Box, Typography, Paper, Stack } from "@mui/material";
import { StakeDialog } from "@/components/StakeDialog";

type Territory = {
  id: string;
  name: string;
  apr: number;
  q: number;
  r: number;
};

export function HexMap() {
  const [territories, setTerritories] = useState<Territory[]>([]);
  const [selected, setSelected] = useState<Territory | null>(null);

  useEffect(() => {
    fetch("/api/territories").then((r) => r.json()).then((d) => setTerritories(d.territories));
  }, []);

  return (
    <Box>
      <Box
        sx={{
          display: "grid",
          gap: 2,
          gridTemplateColumns: {
            xs: "repeat(2, 1fr)",
            sm: "repeat(3, 1fr)",
            md: "repeat(4, 1fr)",
            lg: "repeat(6, 1fr)",
          },
        }}
      >
        {territories.map((t) => (
          <Paper
            key={t.id}
            onClick={() => setSelected(t)}
            sx={{
              p: 2,
              cursor: "pointer",
              background: "linear-gradient(180deg, rgba(157,78,221,0.2), rgba(0,229,255,0.1))",
              border: "1px solid rgba(0,229,255,0.25)",
            }}
          >
            <Stack>
              <Typography variant="subtitle1">{t.name}</Typography>
              <Typography variant="body2" color="text.secondary">APR: {t.apr}%</Typography>
            </Stack>
          </Paper>
        ))}
      </Box>

      <StakeDialog
        open={!!selected}
        onClose={() => setSelected(null)}
        territoryName={selected?.name || ""}
        apr={selected?.apr}
      />
    </Box>
  );
}


