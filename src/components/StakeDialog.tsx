"use client";

import { Dialog, DialogTitle, DialogContent, Stack, TextField, Button, Typography, Alert } from "@mui/material";
import { useEffect, useState } from "react";
import { useAccount, useChainId, useSwitchChain, useWriteContract } from "wagmi";
import { parseEther } from "viem";
import { steerRewardsAbi } from "@/abi/steerRewards";

type StakeDialogProps = {
  open: boolean;
  onClose: () => void;
  territoryName: string;
  apr?: number;
};

export function StakeDialog({ open, onClose, territoryName, apr }: StakeDialogProps) {
  const [amount, setAmount] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const { isConnected } = useAccount();
  const chainId = useChainId();
  const { switchChainAsync } = useSwitchChain();
  const { writeContractAsync, isPending } = useWriteContract();

  useEffect(() => {
    setError(null);
  }, [open]);

  async function onStake() {
    try {
      setError(null);
      if (!isConnected) throw new Error("Connect your wallet first");
      if (chainId !== 1) {
        await switchChainAsync({ chainId: 1 });
      }
      // Placeholder address; replace with Steer Smart Rewards contract
      const contractAddress = "0x0000000000000000000000000000000000000000" as `0x${string}`;
      await writeContractAsync({
        address: contractAddress,
        abi: steerRewardsAbi,
        functionName: "stake",
        args: [parseEther(String(amount))],
      });
      onClose();
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Transaction failed");
    }
  }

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
          {error && <Alert severity="error">{error}</Alert>}
          <Stack direction="row" spacing={2}>
            <Button variant="contained" disabled={amount <= 0 || isPending} onClick={onStake}>
              {isPending ? "Staking..." : "Stake"}
            </Button>
            <Button variant="outlined" onClick={onClose}>Cancel</Button>
          </Stack>
        </Stack>
      </DialogContent>
    </Dialog>
  );
}


