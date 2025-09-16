"use client";

import { Card, CardContent, Typography } from "@mui/material";
import { HexMap } from "@/components/HexMap";

export default function MapPage() {
  return (
    <Card>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          World Map
        </Typography>
        <HexMap />
      </CardContent>
    </Card>
  );
}


