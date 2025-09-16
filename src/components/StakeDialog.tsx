"use client";

import { Dialog, DialogTitle, DialogContent, Stack, TextField, Button, Typography } from "@mui/material";
import { useState } from "react";

type StakeDialogProps = {
  open: boolean;
  onClose: () => void;
  territoryName: string;
  apr?: number;
};

export function StakeDialog({ open, onClose, territoryName, apr }: StakeDialogProps) {
  const [amount, setAmount] = useState(0);
  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Stake in {territoryName}</DialogTitle>
      <DialogContent>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          APR: {apr ?? 0}%
        </Typography>
        <Stack spacing={2}>
          <TextField
            label="Amount"
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            inputProps={{ min: 0 }}
            fullWidth
          />
          <Stack direction="row" spacing={2}>
            <Button variant="contained" disabled={amount <= 0}>Stake</Button>
            <Button variant="outlined" onClick={onClose}>Cancel</Button>
          </Stack>
        </Stack>
      </DialogContent>
    </Dialog>
  );
}


