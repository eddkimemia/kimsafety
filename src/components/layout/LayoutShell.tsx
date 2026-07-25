'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Header } from '@/components/safety/Header';
import { Footer } from '@/components/safety/Footer';
import { MobileMenu } from '@/components/safety/MobileMenu';
import { CartSheet } from '@/components/safety/CartSheet';
import { TopBar } from '@/components/safety/TopBar';
import { LiveChatWidget } from '@/components/safety/LiveChatWidget';
import { BottomNav } from '@/components/safety/BottomNav';
import { useSafetyStore } from '@/store/safety-store';
import { getToken } from '@/lib/api-client';

function AuthHydrator({ children }: { children: React.ReactNode }) {
  const { setAuth, token, user } = useSafetyStore();

  useEffect(() => {
    const storedToken = getToken();
    if (storedToken && storedToken !== token && !user) {
      fetch('/api/auth/me', {
        headers: { Authorization: `Bearer ${storedToken}` },
      })
        .then((r) => r.json())
        .then((data) => {
          if (data.user) setAuth(data.user, storedToken);
        })
        .catch(() => {});
    }
  }, [setAuth, token, user]);

  return <>{children}</>;
}

export function LayoutShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith('/admin');
  const [queryClient] = useState(() => new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000,
        refetchOnWindowFocus: false,
      },
    },
  }));

  return (
    <QueryClientProvider client={queryClient}>
      <AuthHydrator>
        <div className="min-h-screen flex flex-col">
          {!isAdmin && <TopBar />}
          {!isAdmin && <MobileMenu />}
          {!isAdmin && <Header />}
          <CartSheet />
          {!isAdmin && <LiveChatWidget />}
          <main className="flex-1 pb-14 lg:pb-0">{children}</main>
          <BottomNav />
          {!isAdmin && <Footer />}
        </div>
      </AuthHydrator>
    </QueryClientProvider>
  );
}
