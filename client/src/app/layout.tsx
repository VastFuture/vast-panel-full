import type { Metadata } from 'next/layout';
import { inter } from '@/lib/fonts';

export const metadata: Metadata = {
  title: 'Vast-Panel | Management Console',
  description: 'SSH and Port Management Console for VastFuture Organization',
  openGraph: {
    title: 'Vast-Panel',
    description: 'SSH and Port Management Console',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
