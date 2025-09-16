import { Card, CardContent, Typography } from "@mui/material";

export default function LeaderboardPage() {
  return (
    <Card>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          Leaderboard
        </Typography>
        <Typography color="text.secondary">Top players and guilds (mocked).</Typography>
      </CardContent>
    </Card>
  );
}


