'use client';

import { ThemeProvider } from 'next-themes';
import { Toaster } from '@repo/ui';
import type { ReactNode } from 'react';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <Toaster>{children}</Toaster>
    </ThemeProvider>
  );
}
