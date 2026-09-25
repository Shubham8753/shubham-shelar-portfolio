import ViewCounter from './ViewCounter';
import { Heart } from 'lucide-react';

const links = [{ label: 'LinkedIn', href: 'https://linkedin.com' }, { label: 'GitHub', href: 'https://github.com' }, { label: 'Instagram', href: 'https://instagram.com' }];

export default function Footer() {
  return (
    <footer className="border-t border-stone-200 px-8 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-stone-600 md:flex-row">
        <span className="inline-flex items-center gap-1 text-stone-950">
          Shubham Shelar
          <Heart className="h-3.5 w-3.5 fill-red-500 text-red-500" aria-hidden="true" />
        </span>
        <span>Built with curiosity + code</span>
        <div className="flex items-center gap-6">
          <ViewCounter />
          <span>© 2026</span>
          {links.map((l) => <a key={l.label} href={l.href} className="hover:text-stone-950">{l.label}</a>)}
        </div>
      </div>
    </footer>
  );
}
