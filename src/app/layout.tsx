import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Forum, Montserrat } from 'next/font/google';
import './globals.css';

const forum = Forum({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-forum',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-cormorant',
  display: 'swap',
});

const montserrat = Montserrat({
  weight: ['200', '300', '400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://elen-azambuja-nutri.vercel.app'),
  title: 'Elen Azambuja — App de Nutrição | Saúde da Mulher',
  description:
    'Acompanhamento nutricional individualizado para Saúde da Mulher: ciclo menstrual, endometriose, lipedema, SOP, cardápio inteligente, sintomas e leitura funcional de exames.',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Elen Azambuja',
  },
};

export const viewport: Viewport = {
  themeColor: '#555749',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${forum.variable} ${cormorant.variable} ${montserrat.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans text-burgundy selection:bg-nudeEmber/40 selection:text-burgundy">
        {children}
      </body>
    </html>
  );
}
