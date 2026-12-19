import { ArrowDownRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/studioData';
import { formatBengaliDecimal, toBengaliNumber } from '../utils/bengali';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  totalFeedback: number;
  averageRating: number;
  positiveShare: number;
}

export function HeroSection({
  totalFeedback,
  averageRating,
  positiveShare,
}: HeroSectionProps) {
  return (
    <section id="overview" className="pt-10 pb-14 lg:pt-14 lg:pb-20 border-b border-[#dfe5de]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Two-column editorial hero split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-center">
            <p className="text-xs font-medium text-[#526056] mb-4">
              সমীক্ষা প্রতিবেদন · শিক্ষাবর্ষ ২০২৬ · গ্রামীণ পরিবেশবান্ধব স্থাপত্য
            </p>

            <h1 className="font-display text-[clamp(2.1rem,3.6vw,3.15rem)] font-bold leading-[1.2] tracking-tight text-[#18201b] mb-5">
              প্রকৃতির কোলে আনন্দময় শিক্ষার একটি জীবন্ত স্টুডিও
            </h1>

            <p className="text-base sm:text-[17px] leading-[1.75] text-[#4a5950] max-w-[54ch] mb-8">
              ফ্রেন্ডশিপ স্কুল স্টুডিও প্রকল্পে পরিবেশবান্ধব ক্যাম্পাসের স্থাপত্য, শিক্ষার্থীদের
              হাতে-কলমে ও আনন্দময় পাঠদান পদ্ধতি এবং শিক্ষকদের নিয়মিত ফিডব্যাকের বাস্তব
              বিশ্লেষণ একসাথে উপস্থাপন করা হয়েছে।
            </p>

            <div className="flex flex-wrap items-center gap-5">
              <a
                href="#feedback"
                className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-[#1b4d3e] hover:bg-[#143b2f] rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                শিক্ষকদের বিশ্লেষণ দেখুন
              </a>
              <a
                href="#campus"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#18201b] border-b border-[#18201b]/40 hover:border-[#1b4d3e] hover:text-[#1b4d3e] pb-0.5 transition-colors whitespace-nowrap shrink-0"
              >
                <span>ক্যাম্পাস ঘুরে দেখুন</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col">
            <figure className="h-full flex flex-col">
              <div className="relative overflow-hidden rounded-lg border border-[#dfe5de] bg-[#f2f5f1] aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[380px]">
                <ResilientImage
                  src={HERO_IMAGE}
                  alt="ফ্রেন্ডশিপ স্কুল স্টুডিওর লাল ইট, বাঁশ ও জলাধার বেষ্টিত পরিবেশবান্ধব ক্যাম্পাস"
                  className="w-full h-full object-cover"
                  fallbackTitle="ফ্রেন্ডশিপ স্কুল স্টুডিও ক্যাম্পাস"
                />
              </div>
              <figcaption className="mt-2.5 text-xs text-[#65756b]">
                ফ্রেন্ডশিপ স্কুল স্টুডিও — স্থানীয় পোড়ামাটির ইট, বাঁশের পর্দা এবং কেন্দ্রীয় পুকুরের সমন্বয়ে নির্মিত।
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-width 4-column summary strip directly below hero split */}
        <div className="mt-12 pt-8 border-t border-[#dfe5de] grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6">
          <div>
            <p className="text-xs text-[#65756b] mb-1">দিনের আলোর ব্যবহার</p>
            <p className="font-mono text-2xl sm:text-3xl font-medium text-[#18201b] tabular-nums">
              {toBengaliNumber(94)}%
            </p>
            <p className="text-xs text-[#526056] mt-1">কৃত্রিম বাতি ছাড়াই পাঠদান</p>
          </div>

          <div>
            <p className="text-xs text-[#65756b] mb-1">গড় শিক্ষার্থী সম্পৃক্ততা</p>
            <p className="font-mono text-2xl sm:text-3xl font-medium text-[#18201b] tabular-nums">
              {toBengaliNumber(92)}%
            </p>
            <p className="text-xs text-[#526056] mt-1">সকল আনন্দময় মডিউলের গড়</p>
          </div>

          <div>
            <p className="text-xs text-[#65756b] mb-1">সংগৃহীত শিক্ষক মতামত</p>
            <p className="font-mono text-2xl sm:text-3xl font-medium text-[#18201b] tabular-nums">
              {toBengaliNumber(totalFeedback)}টি
            </p>
            <p className="text-xs text-[#526056] mt-1">
              {toBengaliNumber(positiveShare)}% ইতিবাচক মূল্যায়ন
            </p>
          </div>

          <div>
            <p className="text-xs text-[#65756b] mb-1">গড় সন্তুষ্টি স্কোর</p>
            <p className="font-mono text-2xl sm:text-3xl font-medium text-[#1b4d3e] tabular-nums">
              {formatBengaliDecimal(averageRating, 1)} / ৫
            </p>
            <p className="text-xs text-[#526056] mt-1">শিক্ষকদের সামগ্রিক রেটিং</p>
          </div>
        </div>
      </div>
    </section>
  );
}
