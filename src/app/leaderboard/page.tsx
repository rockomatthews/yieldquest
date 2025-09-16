"use client";
import { Card, CardContent, Typography, Table, TableBody, TableCell, TableHead, TableRow } from "@mui/material";
import { useEffect, useState } from "react";

type Entry = { wallet: string; username: string | null; guild: string | null; xp: number };

export default function LeaderboardPage() {
  const [rows, setRows] = useState<Entry[]>([]);
  useEffect(() => {
    fetch("/api/leaderboard").then((r) => r.json()).then((d) => setRows(d.leaderboard));
  }, []);
  return (
    <Card>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          Leaderboard
        </Typography>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Rank</TableCell>
              <TableCell>Player</TableCell>
              <TableCell>Guild</TableCell>
              <TableCell align="right">XP</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((r, idx) => (
              <TableRow key={r.wallet}>
                <TableCell>{idx + 1}</TableCell>
                <TableCell>{r.username ?? r.wallet}</TableCell>
                <TableCell>{r.guild ?? "—"}</TableCell>
                <TableCell align="right">{r.xp}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}


