import { Nunito_Sans, Playfair_Display } from 'next/font/google';

// Bu dosya scaffolder tarafından üretilir — elle düzenleme.

export const headingFont = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-heading',
  weight: ["500"],
  display: 'swap',
});

export const bodyFont = Nunito_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ["400"],
  display: 'swap',
});
