import { Card, CardContent, Typography } from "@mui/material";

export default function QuestsPage() {
  return (
    <Card>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          Quests
        </Typography>
        <Typography color="text.secondary">Daily and weekly quests (mocked).</Typography>
      </CardContent>
    </Card>
  );
}


