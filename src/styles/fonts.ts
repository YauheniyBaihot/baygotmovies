import {Cormorant_Garamond, Plus_Jakarta_Sans} from 'next/font/google';

export const editorialSerif = Cormorant_Garamond({
  subsets: ['latin', 'latin-ext', 'cyrillic'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-editorial-serif',
  display: 'swap',
});

export const editorialSans = Plus_Jakarta_Sans({
  subsets: ['latin', 'latin-ext', 'cyrillic-ext'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-editorial-sans',
  display: 'swap',
});
