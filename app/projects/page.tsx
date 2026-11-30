import type { Metadata } from 'next';
import Image from 'next/image';
import Breadcrumb from '@/components/ui/Breadcrumb';
import FadeIn from '@/components/ui/FadeIn';
import FinalCTA from '@/components/home/FinalCTA';
import ProjectGallery from '@/components/projects/ProjectGallery';

export const metadata: Metadata = {
  title: 'Our Projects | Groundworks & Civil Engineering Portfolio, Cumbria',
  description:
    'View our portfolio of groundworks, civil engineering, and landscaping projects across Cumbria, South Lakes, and North Lancashire.',
};

export default function ProjectsPage() {
  return (
    <>
      {/* Hero */}
      <div className="relative bg-[#052334] py-24 overflow-hidden">
        <Image
          src="/images/project-1.webp"
          alt="Andrew Harvey Groundworks projects portfolio"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#052334]/75 via-[#052334]/55 to-[#052334]/35" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(241,177,41,0.1),transparent_50%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Projects' }]} />
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white font-heading mt-6 mb-5 tracking-tight">
            Our Projects
          </h1>
          <p className="text-white/75 text-lg max-w-2xl leading-relaxed">
            A selection of groundworks, civil engineering, and landscaping projects delivered across Cumbria and the surrounding regions.
          </p>
        </div>
      </div>

      {/* Gallery */}
      <section className="bg-[#F7F8FA] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-14">
            <div className="inline-flex items-center gap-2 text-[#DF2626] text-xs font-bold uppercase tracking-widest mb-3 justify-center">
              <span className="w-6 h-0.5 bg-[#DF2626]" />
              Portfolio
              <span className="w-6 h-0.5 bg-[#DF2626]" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#052334] font-heading tracking-tight">
              Recent Work
            </h2>
            <p className="text-[#1A1D20]/65 text-base mt-3 max-w-2xl mx-auto">
              Browse our portfolio of completed projects across Cumbria, South Lakes, North Lancashire and North Yorkshire.
            </p>
          </FadeIn>

          <ProjectGallery />

          <FadeIn delay={0.2}>
            <div className="bg-white rounded-2xl p-8 border border-gray-200 text-center mt-14">
              <p className="text-[#1A1D20]/65 text-sm mb-4">
                Want to see more examples of our work?
              </p>
              <p className="text-[#052334] font-semibold text-base">
                Contact us to arrange a free site visit and discuss your project.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
