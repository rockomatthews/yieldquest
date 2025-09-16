import { Box, Button, Stack, Typography } from "@mui/material";

export default function Home() {
  return (
    <Stack spacing={4} alignItems="flex-start">
      <Box>
        <Typography variant="h3" gutterBottom>
          YieldQuest
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Gamified yield farming powered by Steer. Connect your wallet to begin the tutorial quest.
        </Typography>
      </Box>
      <Stack direction="row" spacing={2}>
        <Button variant="contained">Connect Wallet</Button>
        <Button variant="outlined">View Map</Button>
      </Stack>
    </Stack>
  );
}
