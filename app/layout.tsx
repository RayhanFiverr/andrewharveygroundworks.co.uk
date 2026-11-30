import type { Metadata } from 'next';
import { Inter, Manrope } from 'next/font/google';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import BackToTop from '@/components/ui/BackToTop';
import InitialLoader from '@/components/ui/InitialLoader';
import { COMPANY } from '@/lib/constants';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || 'https://www.andrewharveygroundworks.co.uk'
  ),
  title: {
    default: `${COMPANY.name} | Groundworks, Civil Engineering & Landscaping, Kendal, Cumbria`,
    template: `%s | ${COMPANY.name}`,
  },
  description:
    'Andrew Harvey Groundworks — a family-run contractor established in 1997, delivering expert groundworks, civil engineering, landscaping and plant hire across Cumbria, South Lakes and North Lancashire.',
  keywords: [
    'groundworks Kendal',
    'groundworks Cumbria',
    'civil engineering Cumbria',
    'landscaping Kendal',
    'plant hire Cumbria',
    'Andrew Harvey Groundworks',
    'South Lakes groundworks',
    'drainage installation Cumbria',
  ],
  openGraph: {
    title: `${COMPANY.name} | Groundworks & Civil Engineering, Cumbria`,
    description:
      'Expert groundworks, civil engineering, landscaping and plant hire across Cumbria. Family-run, established 1997.',
    url: 'https://www.andrewharveygroundworks.co.uk',
    siteName: COMPANY.name,
    locale: 'en_GB',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/images/andrew-harvey-logo.avif',
    apple: '/images/andrew-harvey-logo.avif',
  },
  alternates: {
    canonical: 'https://www.andrewharveygroundworks.co.uk',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${inter.variable} ${manrope.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              name: 'Andrew Harvey Groundworks',
              alternateName: 'Andrew Harvey Ltd',
              url: 'https://www.andrewharveygroundworks.co.uk',
              telephone: COMPANY.phone.office,
              email: COMPANY.email,
              address: {
                '@type': 'PostalAddress',
                streetAddress: COMPANY.address.street,
                addressLocality: COMPANY.address.town,
                addressRegion: COMPANY.address.county,
                postalCode: COMPANY.address.postcode,
                addressCountry: 'GB',
              },
              openingHoursSpecification: [
                {
                  '@type': 'OpeningHoursSpecification',
                  dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
                  opens: '07:30',
                  closes: '17:00',
                },
                {
                  '@type': 'OpeningHoursSpecification',
                  dayOfWeek: ['Sunday'],
                  opens: '10:00',
                  closes: '16:00',
                },
              ],
              description:
                'Family-run groundworks, civil engineering, landscaping, and plant hire contractor based in Kendal, Cumbria. Established 1997.',
              areaServed: [
                'Kendal', 'Cumbria', 'South Lakes', 'North Lancashire',
                'North Yorkshire', 'Windermere', 'Ambleside',
              ],
              foundingDate: '1997',
            }),
          }}
        />
        <InitialLoader />
        <Header />
        <main>{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
