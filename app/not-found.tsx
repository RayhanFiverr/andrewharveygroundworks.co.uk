import Link from 'next/link';
import { ArrowLeft, Home, Phone } from 'lucide-react';
import { COMPANY } from '@/lib/constants';
import { telLink } from '@/lib/utils';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-[#F7F8FA]">
      <div className="max-w-lg mx-auto px-4 sm:px-6 text-center">
        {/* Large 404 */}
        <div className="relative mb-6">
          <div className="text-[10rem] font-extrabold text-[#052334]/[0.06] leading-none font-heading select-none">
            404
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 bg-[#DF2626] rounded-2xl flex items-center justify-center shadow-xl shadow-[#DF2626]/20">
              <span className="text-white font-extrabold text-2xl font-heading">404</span>
            </div>
          </div>
        </div>

        <h1 className="text-3xl font-extrabold text-[#052334] font-heading mb-3 tracking-tight">
          Page Not Found
        </h1>
        <p className="text-[#1A1D20]/60 text-base mb-8 leading-relaxed">
          Sorry, we couldn&apos;t find the page you were looking for. It may have been moved or no longer exists.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-[#052334] text-white px-6 py-3.5 rounded-xl font-bold text-sm uppercase tracking-wider hover:bg-[#DF2626] transition-all w-full sm:w-auto justify-center"
          >
            <Home size={16} />
            Back to Home
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-white text-[#052334] border border-gray-200 px-6 py-3.5 rounded-xl font-bold text-sm uppercase tracking-wider hover:border-[#DF2626] hover:text-[#DF2626] transition-all w-full sm:w-auto justify-center"
          >
            <ArrowLeft size={16} />
            Contact Us
          </Link>
        </div>

        <div className="mt-10 pt-8 border-t border-gray-200">
          <p className="text-xs text-[#1A1D20]/50 mb-2">Need help? Call us directly:</p>
          <a
            href={telLink(COMPANY.phone.office)}
            className="inline-flex items-center gap-2 text-[#DF2626] font-bold text-sm hover:text-[#052334] transition-colors"
          >
            <Phone size={14} />
            {COMPANY.phone.office}
          </a>
        </div>
      </div>
    </div>
  );
}
