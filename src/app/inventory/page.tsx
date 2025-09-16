import { Card, CardContent, Typography } from "@mui/material";

export default function InventoryPage() {
  return (
    <Card>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          Inventory
        </Typography>
        <Typography color="text.secondary">Your NFT loot (mocked).</Typography>
      </CardContent>
    </Card>
  );
}


