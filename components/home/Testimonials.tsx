import { Star, Quote } from 'lucide-react';
import FadeIn from '@/components/ui/FadeIn';

export default function Testimonials() {
  return (
    <section className="bg-white py-20 lg:py-24 border-b border-gray-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <FadeIn>
          <div className="inline-flex items-center gap-2 text-[#DF2626] text-xs font-bold uppercase tracking-widest mb-3">
            <span className="w-6 h-0.5 bg-[#DF2626]" />
            Testimonials
            <span className="w-6 h-0.5 bg-[#DF2626]" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#052334] tracking-tight font-heading mb-4">
            What Our Customers Say
          </h2>
          <p className="text-[#1A1D20]/70 text-base max-w-2xl mx-auto mb-12">
            As a family-run business, our customer feedback is essential. We&apos;re always aiming to provide a quality service you can rely on.
          </p>

          {/* Verified Yell Review from andrewharveygroundworks.co.uk */}
          <div className="bg-[#F7F8FA] rounded-2xl p-8 sm:p-11 border border-gray-200 border-l-4 border-l-[#DF2626] relative text-left max-w-3xl mx-auto shadow-md">
            <Quote size={42} className="text-[#052334]/10 absolute top-6 right-7" />
            <div className="flex gap-1 mb-5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={18} className="fill-[#F1B129] text-[#F1B129]" />
              ))}
            </div>
            <blockquote className="text-[#052334] text-lg sm:text-xl font-medium leading-relaxed mb-7">
              &ldquo;Great work done on my extension - must say it is a first class job. It&apos;s was a pleasure to have Andrew and his lads working for me, you couldn&apos;t meet a greater bunch. Thanks Andrew from a very happy customer.&rdquo;
            </blockquote>
            <div className="flex items-center justify-between flex-wrap gap-2 pt-4 border-t border-gray-200">
              <div>
                <div className="font-bold text-[#052334] text-sm">PaulM-293006</div>
                <div className="text-xs text-[#2B5672] font-semibold">Verified Yell Review</div>
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#DF2626] bg-[#DF2626]/10 px-3 py-1 rounded-full">
                5.0 ★ Rating
              </span>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
