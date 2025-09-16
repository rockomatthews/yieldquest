"use client";

import { useEffect, useState } from "react";
import { Box, Dialog, DialogContent, DialogTitle, Button, Typography, Grid, Paper, Stack } from "@mui/material";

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
      <Grid container spacing={2}>
        {territories.map((t) => (
          <Grid item key={t.id} xs={6} sm={4} md={3} lg={2}>
            <Paper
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
          </Grid>
        ))}
      </Grid>

      <Dialog open={!!selected} onClose={() => setSelected(null)} maxWidth="sm" fullWidth>
        <DialogTitle>{selected?.name}</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            Estimated APR: {selected?.apr}%
          </Typography>
          <Stack direction="row" spacing={2}>
            <Button variant="contained">Stake</Button>
            <Button variant="outlined" onClick={() => setSelected(null)}>Close</Button>
          </Stack>
        </DialogContent>
      </Dialog>
    </Box>
  );
}


