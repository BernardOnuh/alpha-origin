'use client'; // Add this if using Next.js 13+ app directory (remove if using pages directory)

import { createAppKit } from '@reown/appkit/react';
import { WagmiProvider } from 'wagmi';
import { mainnet } from 'viem/chains';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { WagmiAdapter } from '@reown/appkit-adapter-wagmi';

// 1. Get projectId from https://cloud.reown.com
const projectId = process.env.NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID || 'YOUR_PROJECT_ID';

// 2. Set up networks (add more chains if needed)
const networks = [mainnet];

// 3. Create wagmiAdapter
const wagmiAdapter = new WagmiAdapter({
  networks,
  projectId,
  ssr: true, // Enable for Next.js SSR support
});

// 4. Create the AppKit modal
createAppKit({
  adapters: [wagmiAdapter],
  networks,
  projectId,
  metadata: {
    name: 'Alpha Origin',
    description: 'Alpha Origin Application',
    url: typeof window !== 'undefined' ? window.location.origin : 'https://yourapp.com',
    icons: ['https://avatars.githubusercontent.com/u/37784886']
  },
  features: {
    analytics: true, // Optional: Enable analytics
  }
});

// 5. Create QueryClient instance
const queryClient = new QueryClient();

export function Providers({ children }) {
  return (
    <WagmiProvider config={wagmiAdapter.wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        {children}
      </QueryClientProvider>
    </WagmiProvider>
  );
}