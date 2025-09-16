"use client";

import { Card, CardContent, Typography } from "@mui/material";

export default function MapPage() {
  return (
    <Card>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          World Map
        </Typography>
        <Typography color="text.secondary">
          Hex map placeholder with 10 territories. Staking and capture coming next.
        </Typography>
      </CardContent>
    </Card>
  );
}


