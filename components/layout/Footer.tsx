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
            <div className="inline-flex items-center gap-2 text-[#F1B129] text-xs font-semibold uppercase tracking-wider">
              <span>Available 7 Days A Week</span>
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
