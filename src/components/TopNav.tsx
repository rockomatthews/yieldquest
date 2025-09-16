"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Tabs, Tab, Box } from "@mui/material";

const routes = [
  { label: "Home", href: "/" },
  { label: "Map", href: "/map" },
  { label: "Quests", href: "/quests" },
  { label: "Inventory", href: "/inventory" },
  { label: "Leaderboard", href: "/leaderboard" },
];

export function TopNav() {
  const pathname = usePathname();
  const current = routes.find((r) => pathname === r.href) ? pathname : false;

  return (
    <Box sx={{ borderTop: 1, borderColor: "divider", bgcolor: "background.paper" }}>
      <Tabs value={current} variant="scrollable" scrollButtons="auto">
        {routes.map((route) => (
          <Tab
            key={route.href}
            label={route.label}
            value={route.href}
            component={Link}
            href={route.href}
          />
        ))}
      </Tabs>
    </Box>
  );
}


