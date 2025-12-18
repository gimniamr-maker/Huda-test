
import type { Metadata } from 'next';
import { Cairo } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const cairo = Cairo({ 
  subsets: ['arabic'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-cairo'
});

export const metadata: Metadata = {
  title: 'أكاديمية هدى - التعلم بحب، والتميّز هدفنا',
  description: 'أكاديمية هدى للتعليم والتدريب في اليمن. نقدم دورات متنوعة في الرياضيات، الفيزياء، اللغة الإنجليزية، المهارات الحياتية، والقراءة. التعلم بحب والتميز هدفنا.',
  keywords: 'أكاديمية هدى، التعليم، التدريب، اليمن، صنعاء، دورات تعليمية، الرياضيات، الفيزياء، اللغة الإنجليزية، المهارات الحياتية، القراءة',
  authors: [{ name: 'أكاديمية هدى' }],
  creator: 'أكاديمية هدى',
  publisher: 'أكاديمية هدى',
  robots: 'index, follow',
  openGraph: {
    title: 'أكاديمية هدى - التعلم بحب، والتميّز هدفنا',
    description: 'أكاديمية هدى للتعليم والتدريب في اليمن. نقدم دورات متنوعة في الرياضيات، الفيزياء، اللغة الإنجليزية، المهارات الحياتية، والقراءة.',
    type: 'website',
    locale: 'ar_YE',
    siteName: 'أكاديمية هدى',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'أكاديمية هدى - التعلم بحب، والتميّز هدفنا',
    description: 'أكاديمية هدى للتعليم والتدريب في اليمن. نقدم دورات متنوعة في الرياضيات، الفيزياء، اللغة الإنجليزية، المهارات الحياتية، والقراءة.',
  },
  alternates: {
    canonical: 'https://hudacademy.com',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className="overflow-x-hidden">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#1A2A4F" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="format-detection" content="telephone=no" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
      </head>
      <body className={`${cairo.variable} font-cairo antialiased overflow-x-hidden w-full max-w-full`}>
        <div className="min-h-screen w-full max-w-full overflow-x-hidden">
          <Header />
          <main className="w-full max-w-full overflow-x-hidden">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
