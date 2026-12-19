interface FooterProps {
  onOpenFeedbackModal: () => void;
}

export function Footer({ onOpenFeedbackModal }: FooterProps) {
  return (
    <footer className="bg-[#f2f5f1] border-t border-[#dfe5de] py-12">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <p className="font-display text-lg font-bold text-[#18201b]">
            ফ্রেন্ডশিপ স্কুল স্টুডিও
          </p>
          <p className="text-xs text-[#526056] mt-1">
            পরিবেশবান্ধব ক্যাম্পাস, আনন্দময় শিক্ষা এবং শিক্ষকদের মতামত বিশ্লেষণ · ২০২৬
          </p>
        </div>

        <nav
          aria-label="ফুটার লিংক"
          className="flex flex-wrap items-center gap-6 text-sm text-[#4a5950]"
        >
          <a href="#overview" className="hover:text-[#18201b] transition-colors">
            পরিচিতি
          </a>
          <a href="#campus" className="hover:text-[#18201b] transition-colors">
            ক্যাম্পাস
          </a>
          <a href="#learning" className="hover:text-[#18201b] transition-colors">
            পাঠদান ধরণ
          </a>
          <a href="#feedback" className="hover:text-[#18201b] transition-colors">
            বিশ্লেষণ
          </a>
          <button
            type="button"
            onClick={onOpenFeedbackModal}
            className="text-[#1b4d3e] font-medium hover:underline cursor-pointer"
          >
            মতামত যুক্ত করুন
          </button>
        </nav>
      </div>
    </footer>
  );
}
