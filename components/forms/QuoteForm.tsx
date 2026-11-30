'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useState } from 'react';
import { Send, Mail, Phone } from 'lucide-react';
import { COMPANY } from '@/lib/constants';
import { telLink } from '@/lib/utils';

const schema = z.object({
  name: z.string().min(2, 'Please enter your full name'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(7, 'Please enter a valid phone number'),
  projectType: z.string().min(1, 'Please select a project type'),
  location: z.string().min(2, 'Please enter your project location or postcode'),
  message: z.string().min(20, 'Please describe your project in at least 20 characters'),
});

type FormData = z.infer<typeof schema>;

const PROJECT_TYPES = [
  'Groundworks',
  'Civil Engineering',
  'Landscaping',
  'Plant Hire',
  'General Enquiry',
  'Other',
];

export default function QuoteForm() {
  const [validatedData, setValidatedData] = useState<FormData | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  /**
   * Backend Integration Point:
   * Replace this handler with a POST request to `/api/contact`
   * (e.g. using Resend, Nodemailer, or Formspree) once email credentials are configured.
   * Per project guidelines, no fake submission success is displayed.
   */
  const onSubmit = (data: FormData) => {
    setValidatedData(data);
  };

  const buildMailtoHref = (data: FormData) => {
    const subject = encodeURIComponent(`Quote Enquiry: ${data.projectType} (${data.location})`);
    const body = encodeURIComponent(
      `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone}\nProject Type: ${data.projectType}\nLocation/Postcode: ${data.location}\n\nProject Description:\n${data.message}`
    );
    return `mailto:${COMPANY.email}?subject=${subject}&body=${body}`;
  };

  if (validatedData) {
    return (
      <div className="bg-[#F7F8FA] rounded-2xl p-8 border border-[#E5E7EB]">
        <div className="w-12 h-12 bg-[#DF2626]/15 rounded-full flex items-center justify-center mb-4">
          <Mail size={22} className="text-[#DF2626]" />
        </div>
        <h3 className="text-xl font-bold text-[#052334] font-heading mb-2">
          Your Enquiry Is Ready to Send
        </h3>
        <p className="text-[#1A1D20]/70 text-sm leading-relaxed mb-5">
          Automated server-side email delivery is not yet connected on this preview site.
          Your details have been validated — click below to send your enquiry directly via your email client,
          or call us to arrange a free site visit.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 mb-5">
          <a
            href={buildMailtoHref(validatedData)}
            className="inline-flex items-center justify-center gap-2 bg-[#052334] text-white px-5 py-3 rounded-lg text-sm font-semibold hover:bg-[#DF2626] transition-colors"
          >
            <Mail size={16} />
            Open Email Draft to {COMPANY.email}
          </a>
          <a
            href={telLink(COMPANY.phone.office)}
            className="inline-flex items-center justify-center gap-2 bg-white border border-[#E5E7EB] text-[#052334] px-5 py-3 rounded-lg text-sm font-semibold hover:border-[#052334] transition-colors"
          >
            <Phone size={16} />
            Call {COMPANY.phone.office}
          </a>
        </div>
        <button
          type="button"
          onClick={() => {
            setValidatedData(null);
            reset();
          }}
          className="text-[#DF2626] text-sm font-semibold hover:underline"
        >
          Edit or start a new enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      {/* Name + Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="quote-name" className="block text-sm font-medium text-[#1A1D20] mb-1.5">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            id="quote-name"
            {...register('name')}
            type="text"
            placeholder="Your name"
            className="w-full px-4 py-3 rounded-lg border border-[#E5E7EB] bg-white text-[#1A1D20] text-sm placeholder:text-[#1A1D20]/40 focus:outline-none focus:ring-2 focus:ring-[#DF2626]/30 focus:border-[#DF2626] transition"
          />
          {errors.name && (
            <p className="mt-1.5 text-xs text-red-500">{errors.name.message}</p>
          )}
        </div>
        <div>
          <label htmlFor="quote-email" className="block text-sm font-medium text-[#1A1D20] mb-1.5">
            Email Address <span className="text-red-500">*</span>
          </label>
          <input
            id="quote-email"
            {...register('email')}
            type="email"
            placeholder="your@email.com"
            className="w-full px-4 py-3 rounded-lg border border-[#E5E7EB] bg-white text-[#1A1D20] text-sm placeholder:text-[#1A1D20]/40 focus:outline-none focus:ring-2 focus:ring-[#DF2626]/30 focus:border-[#DF2626] transition"
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-red-500">{errors.email.message}</p>
          )}
        </div>
      </div>

      {/* Phone + Project type */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="quote-phone" className="block text-sm font-medium text-[#1A1D20] mb-1.5">
            Phone Number <span className="text-red-500">*</span>
          </label>
          <input
            id="quote-phone"
            {...register('phone')}
            type="tel"
            placeholder="e.g. 07700 123456"
            className="w-full px-4 py-3 rounded-lg border border-[#E5E7EB] bg-white text-[#1A1D20] text-sm placeholder:text-[#1A1D20]/40 focus:outline-none focus:ring-2 focus:ring-[#DF2626]/30 focus:border-[#DF2626] transition"
          />
          {errors.phone && (
            <p className="mt-1.5 text-xs text-red-500">{errors.phone.message}</p>
          )}
        </div>
        <div>
          <label htmlFor="quote-type" className="block text-sm font-medium text-[#1A1D20] mb-1.5">
            Project Type <span className="text-red-500">*</span>
          </label>
          <select
            id="quote-type"
            {...register('projectType')}
            className="w-full px-4 py-3 rounded-lg border border-[#E5E7EB] bg-white text-[#1A1D20] text-sm focus:outline-none focus:ring-2 focus:ring-[#DF2626]/30 focus:border-[#DF2626] transition"
          >
            <option value="">Select a service...</option>
            {PROJECT_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          {errors.projectType && (
            <p className="mt-1.5 text-xs text-red-500">{errors.projectType.message}</p>
          )}
        </div>
      </div>

      {/* Location */}
      <div>
        <label htmlFor="quote-location" className="block text-sm font-medium text-[#1A1D20] mb-1.5">
          Project Location / Postcode <span className="text-red-500">*</span>
        </label>
        <input
          id="quote-location"
          {...register('location')}
          type="text"
          placeholder="e.g. Kendal, LA9 or Windermere"
          className="w-full px-4 py-3 rounded-lg border border-[#E5E7EB] bg-white text-[#1A1D20] text-sm placeholder:text-[#1A1D20]/40 focus:outline-none focus:ring-2 focus:ring-[#DF2626]/30 focus:border-[#DF2626] transition"
        />
        {errors.location && (
          <p className="mt-1.5 text-xs text-red-500">{errors.location.message}</p>
        )}
      </div>

      {/* Message */}
      <div>
        <label htmlFor="quote-message" className="block text-sm font-medium text-[#1A1D20] mb-1.5">
          Project Description <span className="text-red-500">*</span>
        </label>
        <textarea
          id="quote-message"
          {...register('message')}
          rows={5}
          placeholder="Please describe your project, what you need, and any relevant details..."
          className="w-full px-4 py-3 rounded-lg border border-[#E5E7EB] bg-white text-[#1A1D20] text-sm placeholder:text-[#1A1D20]/40 focus:outline-none focus:ring-2 focus:ring-[#DF2626]/30 focus:border-[#DF2626] transition resize-none"
        />
        {errors.message && (
          <p className="mt-1.5 text-xs text-red-500">{errors.message.message}</p>
        )}
      </div>

      <button
        type="submit"
        className="w-full flex items-center justify-center gap-2 bg-[#052334] text-white py-4 rounded-lg font-semibold text-sm hover:bg-[#DF2626] transition-colors"
      >
        <Send size={17} />
        Prepare Enquiry
      </button>

      <p className="text-xs text-[#1A1D20]/45 text-center">
        Free site visit &amp; quotation available. Call {COMPANY.phone.office} or email {COMPANY.email}.
      </p>
    </form>
  );
}
