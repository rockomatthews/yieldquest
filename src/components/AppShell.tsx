"use client";

import "@fontsource-variable/roboto";
import { PropsWithChildren } from "react";
import { CssBaseline, AppBar, Toolbar, Typography, Container } from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import { muiTheme } from "@/theme/theme";
import { TopNav } from "@/components/TopNav";
import { WalletProvider } from "@/providers/wallet";

export function AppShell({ children }: PropsWithChildren) {
  return (
    <WalletProvider>
      <ThemeProvider theme={muiTheme}>
        <CssBaseline />
        <AppBar position="static" color="primary">
          <Toolbar>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              YieldQuest
            </Typography>
          </Toolbar>
        </AppBar>
        <TopNav />
        <Container component="main" sx={{ py: 4 }}>
          {children}
        </Container>
      </ThemeProvider>
    </WalletProvider>
  );
}


