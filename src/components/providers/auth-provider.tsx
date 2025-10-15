'use client';

import { ClerkProvider } from '@clerk/nextjs';
import { ReactNode } from 'react';

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  return (
    <ClerkProvider
      publishableKey={process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY!}
      appearance={{
        baseTheme: undefined, // This will respect system theme
        variables: {
          colorPrimary: '#8B5CF6', // Purple theme matching our design
        },
      }}
    >
      {children}
    </ClerkProvider>
  );
}