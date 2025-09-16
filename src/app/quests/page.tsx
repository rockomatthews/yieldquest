"use client";
import { Card, CardContent, Typography, List, ListItem, ListItemText } from "@mui/material";
import { useEffect, useState } from "react";

type Quest = { id: string; title: string; type: string; reward_xp: number; active: boolean };

export default function QuestsPage() {
  const [quests, setQuests] = useState<Quest[]>([]);
  useEffect(() => {
    fetch("/api/quests").then((r) => r.json()).then((d) => setQuests(d.quests));
  }, []);
  return (
    <Card>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          Quests
        </Typography>
        <List>
          {quests.map((q) => (
            <ListItem key={q.id} divider>
              <ListItemText primary={q.title} secondary={`${q.type} • +${q.reward_xp} XP`} />
            </ListItem>
          ))}
        </List>
      </CardContent>
    </Card>
  );
}


