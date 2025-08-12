import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';
import { LanguageProvider } from '@/contexts/language-context';
import Navigation from '@/components/navigation';
import Footer from '@/components/footer';
import { Toaster } from '@/components/ui/sonner';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Tran Duy Nhat Quang - IT Student & Developer Portfolio',
  description: 'Portfolio of Tran Duy Nhat Quang, a 4th-year IT student specializing in Python, Java, and web development at DaLat University.',
  keywords: ['portfolio', 'web development', 'python', 'java', 'IT student', 'DaLat University'],
  authors: [{ name: 'Tran Duy Nhat Quang' }],
  openGraph: {
    title: 'Tran Duy Nhat Quang - IT Student & Developer',
    description: 'Portfolio showcasing projects in web development, mobile apps, and software testing.',
    type: 'website',
    locale: 'en_US',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <LanguageProvider>
            <div className="min-h-screen flex flex-col">
              <Navigation />
              <main className="flex-1">
                {children}
              </main>
              <Footer />
            </div>
            <Toaster />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}