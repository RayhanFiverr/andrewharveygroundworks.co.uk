import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, MapPin } from 'lucide-react';
import { PROJECTS } from '@/lib/constants';
import FadeIn from '@/components/ui/FadeIn';

export default function FeaturedProjects() {
  const featured = PROJECTS.slice(0, 3);

  return (
    <section className="bg-[#F7F8FA] py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-[#DF2626] text-xs font-bold uppercase tracking-widest mb-3">
              <span className="w-6 h-0.5 bg-[#DF2626]" />
              Our Work
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#052334] tracking-tight font-heading">
              Featured Projects
            </h2>
          </div>
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 text-[#052334] font-bold text-xs uppercase tracking-wider hover:text-[#DF2626] transition-colors whitespace-nowrap"
          >
            View All Projects
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featured.map((project, index) => (
            <FadeIn key={project.id} delay={index * 0.08}>
              <div className="group bg-white rounded-2xl overflow-hidden border border-gray-200 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 h-full flex flex-col">
                <div className="h-60 relative overflow-hidden bg-[#052334]">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#052334]/75 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#DF2626] text-white text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-md shadow-sm">
                      {project.category}
                    </span>
                  </div>
                  <div className="absolute bottom-3 left-4 flex items-center gap-1.5 text-white/90 text-xs font-semibold">
                    <MapPin size={13} className="text-[#F1B129]" />
                    {project.location}
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-[#052334] font-heading text-lg mb-2 group-hover:text-[#DF2626] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-[#1A1D20]/75 leading-relaxed">{project.description}</p>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
