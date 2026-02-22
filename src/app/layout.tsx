import type { Metadata } from 'next';
import '@/styles/globals.css';
import { AuthClientProvider } from '@/components/auth/AuthClientProvider';

export const metadata: Metadata = {
  title: 'Admin Dashboard',
  description: 'Federated Learning Admin Control Center',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <AuthClientProvider>
          {children}
        </AuthClientProvider>
      </body>
    </html>
  );
}
