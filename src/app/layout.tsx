import { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Providers } from './provider';
import { Toaster } from 'sonner';

const inter = Inter({ subsets: ['latin']});

export const metadata: Metadata = {
  title: 'Todolist App',
  description: 'Manage your task efficiency',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          {children}
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}