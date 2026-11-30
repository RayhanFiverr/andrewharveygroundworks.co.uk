import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-white/70 flex-wrap">
      <Link href="/" className="hover:text-[#F1B129] transition-colors">
        Home
      </Link>
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-1.5">
          <ChevronRight size={13} className="text-white/40" />
          {item.href && i < items.length - 1 ? (
            <Link href={item.href} className="hover:text-[#F1B129] transition-colors">
              {item.label}
            </Link>
          ) : (
            <span className="text-[#F1B129] font-semibold">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
