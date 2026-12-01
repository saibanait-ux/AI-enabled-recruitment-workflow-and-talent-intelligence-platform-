import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Talent Intelligence Platform',
  description: 'AI-enabled recruitment workflow dashboard'
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
