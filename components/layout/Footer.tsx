import Link from 'next/link';
import Image from 'next/image';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { COMPANY, NAV_LINKS, SERVICES } from '@/lib/constants';
import { telLink, mailLink } from '@/lib/utils';

export default function Footer() {
  return (
    <footer className="bg-[#052334] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24 lg:pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-5 inline-block bg-white rounded-lg p-2.5">
              <Image
                src="/images/andrew-harvey-logo.avif"
                alt="Andrew Harvey Limited"
                width={170}
                height={52}
                className="h-9 w-auto object-contain"
              />
            </div>
            <p className="text-white/80 text-sm leading-relaxed mb-4">
              {COMPANY.legalName}, set up in {COMPANY.established} by Andrew and Clare Harvey, joined by Mark in 2019.
              Trusted groundworks, civil engineering, and landscaping contractors across Cumbria.
            </p>
            <div className="inline-flex items-center gap-2 text-[#F1B129] text-xs font-semibold uppercase tracking-wider mb-6">
              <span>Available 7 Days A Week</span>
            </div>

            {/* Follow Us & Find Us On Yell */}
            <div className="pt-4 border-t border-white/15 space-y-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-white/90 mb-2.5">
                  FOLLOW US:
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={COMPANY.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow Andrew Harvey Limited on Facebook"
                    title="Facebook"
                    className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#1877F2] text-white flex items-center justify-center transition-colors"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                    </svg>
                  </a>
                  <a
                    href={COMPANY.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow Andrew Harvey Limited on Instagram"
                    title="Instagram"
                    className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#E4405F] text-white flex items-center justify-center transition-colors"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  </a>
                  <a
                    href={COMPANY.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow Andrew Harvey Limited on LinkedIn"
                    title="LinkedIn"
                    className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#0A66C2] text-white flex items-center justify-center transition-colors"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                    </svg>
                  </a>
                  <a
                    href={COMPANY.social.google}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Find Andrew Harvey Limited on Google"
                    title="Google"
                    className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#4285F4] text-white flex items-center justify-center transition-colors"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81z" />
                    </svg>
                  </a>
                  <a
                    href={COMPANY.social.yell}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Find Andrew Harvey Limited on Yell"
                    title="Yell"
                    className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#FFDC00] hover:text-[#052334] text-white flex items-center justify-center transition-colors font-extrabold text-xs"
                  >
                    Y
                  </a>
                </div>
              </div>

              <a
                href={COMPANY.social.yell}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Find Andrew Harvey Limited on Yell"
                className="inline-block bg-white rounded-lg p-1.5 hover:opacity-90 transition-opacity"
              >
                <Image
                  src="/images/yell-find-us-on.avif"
                  alt="Find us on Yell"
                  width={130}
                  height={46}
                  className="h-10 w-auto object-contain"
                />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-white text-sm uppercase tracking-wider mb-5 border-b border-white/15 pb-2">
              Services
            </h3>
            <ul className="space-y-3">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <Link
                    href={`/${s.slug}`}
                    className="text-white/75 text-sm hover:text-[#F1B129] transition-colors"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/services"
                  className="text-white/75 text-sm hover:text-[#F1B129] transition-colors"
                >
                  All Services
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-white text-sm uppercase tracking-wider mb-5 border-b border-white/15 pb-2">
              Navigation
            </h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/75 text-sm hover:text-[#F1B129] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours */}
          <div>
            <h3 className="font-bold text-white text-sm uppercase tracking-wider mb-5 border-b border-white/15 pb-2">
              Contact &amp; Hours
            </h3>
            <ul className="space-y-3.5">
              <li className="flex items-start gap-3">
                <Phone size={15} className="text-[#DF2626] mt-0.5 shrink-0" />
                <div className="space-y-1 text-sm">
                  <a href={telLink(COMPANY.phone.office)} className="text-white/85 hover:text-[#F1B129] block">
                    TEL: {COMPANY.phone.office}
                  </a>
                  <a href={telLink(COMPANY.phone.andrew)} className="text-white/85 hover:text-[#F1B129] block">
                    ANDREW: {COMPANY.phone.andrew}
                  </a>
                  <a href={telLink(COMPANY.phone.mark)} className="text-white/85 hover:text-[#F1B129] block">
                    MARK: {COMPANY.phone.mark}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={15} className="text-[#DF2626] mt-0.5 shrink-0" />
                <a
                  href={mailLink(COMPANY.email)}
                  className="text-white/85 text-sm hover:text-[#F1B129] break-all"
                >
                  {COMPANY.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={15} className="text-[#DF2626] mt-0.5 shrink-0" />
                <span className="text-white/80 text-sm">
                  {COMPANY.address.street}, {COMPANY.address.town}, {COMPANY.address.county}, {COMPANY.address.postcode}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={15} className="text-[#F1B129] mt-0.5 shrink-0" />
                <div className="text-white/80 text-sm">
                  <div>{COMPANY.hours.weekdays}</div>
                  <div>{COMPANY.hours.sunday}</div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar with official company registration */}
        <div className="border-t border-white/15 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/60 text-center md:text-left">
          <p>
            ANDREW HARVEY LIMITED, registered as a limited company in England and Wales under company number:{' '}
            <span className="text-white/85 font-medium">{COMPANY.companyNumber}</span>. Registered Address: 25 Underley Road, Kendal, Cumbria, LA9 5ET.
          </p>
          <p className="shrink-0">© {new Date().getFullYear()} Andrew Harvey Limited. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
