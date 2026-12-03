import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';

const bricolageGrotesque = localFont({
  src: '../public/BricolageGrotesque_24pt-Bold.ttf',
  variable: '--font-bricolage',
  display: 'swap',
  weight: '700',
});

export const metadata: Metadata = {
  title: 'Saltmere Living | Modern Hostel & Co-Living Residence ERP',
  description:
    'Modern residential living with fully-furnished rooms, 24/7 quiet co-working pods, high-speed Wi-Fi 6, chef-curated nutritious dining, and biometric security for residents.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${bricolageGrotesque.variable} ${bricolageGrotesque.className} scroll-smooth`}
    >
      <body className="min-h-screen bg-linen text-primary font-sans antialiased selection:bg-primary selection:text-white">
        {children}
      </body>
    </html>
  );
}
