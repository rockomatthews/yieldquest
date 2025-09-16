"use client";

import { PropsWithChildren, useMemo } from "react";
import { WagmiProvider, createConfig, http } from "wagmi";
import { mainnet, arbitrum } from "wagmi/chains";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { getDefaultConfig, RainbowKitProvider, lightTheme, darkTheme } from "@rainbow-me/rainbowkit";

const projectId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID ?? "demo";

const wagmiConfig = createConfig(
  getDefaultConfig({
    appName: "YieldQuest",
    projectId,
    chains: [mainnet, arbitrum],
    transports: {
      [mainnet.id]: http(),
      [arbitrum.id]: http(),
    },
    ssr: true,
  })
);

export function WalletProvider({ children }: PropsWithChildren) {
  const queryClient = useMemo(() => new QueryClient(), []);
  return (
    <WagmiProvider config={wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider
          theme={{
            lightMode: lightTheme({ overlayBlur: 'small' }),
            darkMode: darkTheme({ overlayBlur: 'small' }),
          }}
        >
          {children}
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}


