"use client";
import { Box, Button, Stack, Typography } from "@mui/material";
import { ConnectButton } from "@rainbow-me/rainbowkit";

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
      <Stack direction="row" spacing={2} alignItems="center">
        <ConnectButton />
        <Button variant="outlined">View Map</Button>
      </Stack>
    </Stack>
  );
}
