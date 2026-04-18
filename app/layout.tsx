import type { Metadata } from 'next';
import './globals.css';
import { headingFont, bodyFont } from '../lib/fonts';
import { content } from '../lib/content';

// Minimal root layout — yalnızca <html> + <body>.
// Site chrome'u (site)/layout.tsx'te, admin chrome'u admin/layout.tsx'te.

export const metadata: Metadata = {
  title: {
    default: `${content.meta.companyName} | ${content.meta.tagline}`,
    template: `%s | ${content.meta.companyName}`,
  },
  description: content.meta.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang={content.meta.language}
      className={`${headingFont.variable} ${bodyFont.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
