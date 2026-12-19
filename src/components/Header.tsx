import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onOpenFeedbackModal: () => void;
}

const NAV_ITEMS = [
  { href: '#overview', label: 'পরিচিতি' },
  { href: '#campus', label: 'ক্যাম্পাস' },
  { href: '#learning', label: 'পাঠদান ধরণ' },
  { href: '#feedback', label: 'শিক্ষক মতামত' },
];

export function Header({ onOpenFeedbackModal }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#fafbf9]/95 backdrop-blur-sm border-b border-[#dfe5de]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#overview"
          className="font-display text-lg font-bold tracking-tight text-[#18201b] whitespace-nowrap shrink-0 hover:text-[#1b4d3e] transition-colors"
        >
          ফ্রেন্ডশিপ স্কুল স্টুডিও
        </a>

        {/* Zone 2: 4 clean single-line navigation links */}
        <nav
          aria-label="প্রধান নেভিগেশন"
          className="hidden md:flex items-center gap-7 text-[15px] font-medium text-[#4a5950]"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:text-[#18201b] hover:border-[#1b4d3e] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenFeedbackModal}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-[#1b4d3e] hover:bg-[#143b2f] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            মতামত যুক্ত করুন
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md text-[#18201b] hover:bg-[#f2f5f1] transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? 'মেনু বন্ধ করুন' : 'মেনু খুলুন'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#dfe5de] bg-[#fafbf9] px-5 py-4 space-y-2">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 text-base font-medium text-[#18201b] border-b border-[#dfe5de]/70 last:border-b-0"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenFeedbackModal();
            }}
            className="mt-3 w-full inline-flex items-center justify-center px-4 py-2.5 text-sm font-medium text-white bg-[#1b4d3e] hover:bg-[#143b2f] rounded-md transition-colors cursor-pointer"
          >
            মতামত যুক্ত করুন
          </button>
        </div>
      )}
    </header>
  );
}
