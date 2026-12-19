import { useState } from 'react';
import { CAMPUS_ZONES } from '../data/studioData';
import { ResilientImage } from './ResilientImage';

export function EcoCampusSection() {
  const [activeZoneId, setActiveZoneId] = useState(CAMPUS_ZONES[0].id);
  const activeZone =
    CAMPUS_ZONES.find((zone) => zone.id === activeZoneId) ?? CAMPUS_ZONES[0];

  return (
    <section id="campus" className="py-16 lg:py-24 border-b border-[#dfe5de] bg-[#ffffff]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Section header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#526056] mb-2">
              ০১. পরিবেশবান্ধব ক্যাম্পাস
            </p>
            <h2 className="font-display text-3xl sm:text-[2.2rem] font-bold leading-[1.25] text-[#18201b]">
              প্রকৃতির সাথে মানিয়ে গড়ে ওঠা স্থাপত্য ও পরিবেশ ব্যবস্থা
            </h2>
          </div>

          {/* Interactive segmented zone control */}
          <div
            role="tablist"
            aria-label="ক্যাম্পাসের পরিবেশবান্ধব বৈশিষ্ট্য"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#f2f5f1] border border-[#dfe5de] rounded-lg"
          >
            {CAMPUS_ZONES.map((zone) => {
              const isSelected = zone.id === activeZone.id;
              return (
                <button
                  key={zone.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveZoneId(zone.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#ffffff] text-[#1b4d3e] shadow-xs border border-[#dfe5de]'
                      : 'text-[#4a5950] border border-transparent hover:text-[#18201b]'
                  }`}
                >
                  {zone.shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Zone Showcase */}
        <div
          role="tabpanel"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
        >
          <figure className="lg:col-span-6">
            <div className="overflow-hidden rounded-lg border border-[#dfe5de] bg-[#f2f5f1] aspect-[4/3]">
              <ResilientImage
                src={activeZone.image}
                alt={activeZone.imageAlt}
                className="w-full h-full object-cover transition-opacity duration-200"
                fallbackTitle={activeZone.title}
              />
            </div>
            <figcaption className="mt-2.5 text-xs text-[#65756b]">
              {activeZone.caption}
            </figcaption>
          </figure>

          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="flex items-baseline justify-between gap-4 pb-5 border-b border-[#dfe5de]">
                <h3 className="font-display text-2xl font-bold text-[#18201b]">
                  {activeZone.index}. {activeZone.title}
                </h3>
              </div>

              <p className="mt-5 text-base leading-[1.8] text-[#4a5950] max-w-[62ch]">
                {activeZone.description}
              </p>

              {/* Single focal sustainability metric */}
              <div className="mt-6 py-4 px-5 bg-[#f2f5f1] rounded-lg flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <span className="font-mono text-3xl font-medium text-[#1b4d3e] tabular-nums">
                  {activeZone.metricValue}
                </span>
                <span className="text-sm font-medium text-[#18201b]">
                  {activeZone.metricLabel}
                </span>
              </div>
            </div>

            {/* Editorial hairline specification definition list */}
            <dl className="mt-6 divide-y divide-[#dfe5de] border-t border-b border-[#dfe5de]">
              {activeZone.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4"
                >
                  <dt className="sm:col-span-4 text-sm font-medium text-[#526056]">
                    {spec.label}
                  </dt>
                  <dd className="sm:col-span-8 text-sm text-[#18201b]">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
