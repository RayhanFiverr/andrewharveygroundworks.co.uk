'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { PROJECTS } from '@/lib/constants';

const CATEGORIES = ['All', 'Groundworks', 'Civil Engineering', 'Landscaping', 'Plant Hire'];

export default function ProjectGallery() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <>
      {/* Interactive category filters */}
      <div className="flex flex-wrap gap-2 mb-10" role="tablist" aria-label="Filter projects by category">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={activeCategory === cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2.5 rounded-full text-sm font-semibold border transition-all duration-200 ${
              activeCategory === cat
                ? 'bg-[#052334] text-white border-[#052334] shadow-md shadow-[#052334]/20'
                : 'bg-white text-[#1A1D20]/70 border-gray-200 hover:border-[#052334] hover:text-[#052334] hover:shadow-sm'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filtered.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="group bg-white rounded-2xl overflow-hidden border border-gray-200 hover:border-[#DF2626]/30 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="h-56 relative overflow-hidden bg-[#052334]">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#052334]/60 via-transparent to-transparent group-hover:from-[#052334]/40 transition-colors" />
                <div className="absolute top-4 left-4">
                  <span className="bg-[#DF2626] text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md shadow-[#DF2626]/20 uppercase tracking-wider">
                    {project.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-bold text-[#052334] font-heading text-base mb-1.5">{project.title}</h3>
                <div className="flex items-center gap-1.5 text-xs text-[#DF2626] font-semibold mb-3">
                  <MapPin size={12} />
                  {project.location}
                </div>
                <p className="text-sm text-[#1A1D20]/65 leading-relaxed">{project.description}</p>
              </div>
              {/* Bottom hover bar */}
              <div className="h-1 w-0 bg-[#DF2626] group-hover:w-full transition-all duration-300" />
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
    </>
  );
}
