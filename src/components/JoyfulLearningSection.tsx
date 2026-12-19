import { useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { LEARNING_METHODS } from '../data/studioData';
import { toBengaliNumber } from '../utils/bengali';
import { ResilientImage } from './ResilientImage';

export function JoyfulLearningSection() {
  const [selectedId, setSelectedId] = useState(LEARNING_METHODS[0].id);
  const activeMethod =
    LEARNING_METHODS.find((item) => item.id === selectedId) ?? LEARNING_METHODS[0];

  const chartData = LEARNING_METHODS.map((item) => ({
    name: item.title.split(' ')[0] + (item.title.split(' ')[1] ? ' ' + item.title.split(' ')[1] : ''),
    fullTitle: item.title,
    traditional: item.engagementTraditional,
    studio: item.engagementStudio,
  }));

  return (
    <section id="learning" className="py-16 lg:py-24 border-b border-[#dfe5de]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium text-[#526056] mb-2">
            ০২. আনন্দময় পড়াশোনার ধরণ
          </p>
          <h2 className="font-display text-3xl sm:text-[2.2rem] font-bold leading-[1.25] text-[#18201b] mb-3">
            মুখস্থ নয়, অভিজ্ঞতা ও কৌতূহলের মাধ্যমে শেখা
          </h2>
          <p className="text-base leading-[1.75] text-[#4a5950]">
            প্রতিটি পাঠে প্রকৃতি, শিল্প, গল্প এবং দলগত কাজ যুক্ত থাকায় শিক্ষার্থীরা আনন্দের
            সাথে অংশগ্রহণ করে। নিচের যেকোনো পদ্ধতি নির্বাচন করে দৈনন্দিন রুটিন ও শিক্ষকের
            পর্যবেক্ষণ দেখুন।
          </p>
        </div>

        {/* Two-column interactive method list + detail panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Clean hairline editorial list */}
          <div
            role="tablist"
            aria-label="পাঠদান পদ্ধতিসমূহ"
            className="lg:col-span-5 divide-y divide-[#dfe5de] border-t border-b border-[#dfe5de]"
          >
            {LEARNING_METHODS.map((method) => {
              const isSelected = method.id === activeMethod.id;
              return (
                <button
                  key={method.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(method.id)}
                  className={`w-full text-left py-4 px-4 transition-colors cursor-pointer flex items-start justify-between gap-4 ${
                    isSelected
                      ? 'bg-[#e6efeb]/65 text-[#18201b]'
                      : 'hover:bg-[#f2f5f1]/80 text-[#4a5950]'
                  }`}
                >
                  <div>
                    <div className="flex items-baseline gap-2.5">
                      <span
                        className={`font-mono text-xs tabular-nums ${
                          isSelected ? 'text-[#1b4d3e] font-medium' : 'text-[#65756b]'
                        }`}
                      >
                        {method.index}
                      </span>
                      <span
                        className={`font-display text-lg font-semibold ${
                          isSelected ? 'text-[#18201b]' : 'text-[#18201b]/90'
                        }`}
                      >
                        {method.title}
                      </span>
                    </div>
                    <p className="mt-1 pl-6 text-xs text-[#65756b]">
                      {method.duration} · {method.ageGroup}
                    </p>
                  </div>

                  <span
                    className={`font-mono text-sm tabular-nums shrink-0 mt-0.5 ${
                      isSelected ? 'text-[#1b4d3e] font-medium' : 'text-[#65756b]'
                    }`}
                  >
                    {toBengaliNumber(method.engagementStudio)}%
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Active method editorial detail */}
          <div
            role="tabpanel"
            className="lg:col-span-7 bg-[#ffffff] border border-[#dfe5de] rounded-lg overflow-hidden"
          >
            <div className="aspect-[16/9] max-h-[290px] w-full overflow-hidden bg-[#f2f5f1] border-b border-[#dfe5de]">
              <ResilientImage
                src={activeMethod.image}
                alt={activeMethod.imageAlt}
                className="w-full h-full object-cover"
                fallbackTitle={activeMethod.title}
              />
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-4 pb-4 border-b border-[#dfe5de]">
                <h3 className="font-display text-2xl font-bold text-[#18201b]">
                  {activeMethod.title}
                </h3>
                <p className="text-xs text-[#65756b]">
                  {activeMethod.duration} · {activeMethod.ageGroup}
                </p>
              </div>

              <p className="mt-4 text-[15px] leading-[1.75] text-[#4a5950]">
                {activeMethod.summary}
              </p>

              {/* Daily routine steps */}
              <div className="mt-6">
                <p className="text-xs font-medium text-[#526056] mb-3">
                  ক্লাসরুমের সাধারণ ধাপসমূহ
                </p>
                <ol className="space-y-2.5 text-sm text-[#18201b]">
                  {activeMethod.routineSteps.map((step, idx) => (
                    <li key={step} className="flex items-start gap-3">
                      <span className="font-mono text-xs text-[#1b4d3e] font-medium mt-0.5 tabular-nums shrink-0">
                        {toBengaliNumber(idx + 1)}.
                      </span>
                      <span className="leading-[1.65]">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Teacher observation quote (clean top/bottom hairlines, no thick left bar) */}
              <blockquote className="mt-6 py-4 border-t border-b border-[#dfe5de] text-[15px] leading-[1.7] text-[#18201b]">
                “{activeMethod.teacherNote}”
                <footer className="mt-1.5 text-xs text-[#65756b]">
                  শিক্ষকের শ্রেণিকক্ষ পর্যবেক্ষণ · স্মরণে রাখার হার{' '}
                  <span className="font-mono tabular-nums text-[#1b4d3e] font-medium">
                    {toBengaliNumber(activeMethod.retentionRate)}%
                  </span>
                </footer>
              </blockquote>
            </div>
          </div>
        </div>

        {/* Comparison Chart: Traditional vs Friendship School Studio */}
        <div className="mt-12 pt-10 border-t border-[#dfe5de]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#18201b]">
                প্রচলিত পাঠদান বনাম স্টুডিও পদ্ধতিতে শিক্ষার্থী সম্পৃক্ততা
              </h3>
              <p className="text-sm text-[#526056] mt-1">
                পাঁচটি শিক্ষণ মডিউলে শ্রেণিকক্ষ পর্যবেক্ষণের ভিত্তিতে তুলনামূলক শতকরা হার
              </p>
            </div>
            <p className="text-xs text-[#65756b] whitespace-nowrap">
              একক: শতাংশ (%) · ২০২৬ প্রান্তিক জরিপ
            </p>
          </div>

          <div className="bg-[#ffffff] border border-[#dfe5de] rounded-lg p-5 sm:p-6">
            <div className="h-[290px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={chartData}
                  margin={{ top: 10, right: 16, left: -12, bottom: 8 }}
                  barGap={6}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#e8ede7" vertical={false} />
                  <XAxis
                    dataKey="name"
                    tick={{ fill: '#4a5950', fontSize: 12 }}
                    axisLine={{ stroke: '#dfe5de' }}
                    tickLine={false}
                  />
                  <YAxis
                    domain={[0, 100]}
                    tickFormatter={(val) => `${toBengaliNumber(val)}%`}
                    tick={{ fill: '#65756b', fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    formatter={(value: unknown, name: unknown) => [
                      `${toBengaliNumber(Number(value))}%`,
                      name === 'studio' ? 'ফ্রেন্ডশিপ স্টুডিও পদ্ধতি' : 'প্রচলিত লেকচার পদ্ধতি',
                    ]}
                    labelFormatter={(_label, payload) =>
                      payload?.[0]?.payload?.fullTitle ?? ''
                    }
                    contentStyle={{
                      backgroundColor: '#ffffff',
                      borderColor: '#dfe5de',
                      borderRadius: '6px',
                      fontSize: '13px',
                    }}
                  />
                  <Legend
                    formatter={(value) =>
                      value === 'studio' ? 'ফ্রেন্ডশিপ স্টুডিও পদ্ধতি' : 'প্রচলিত লেকচার পদ্ধতি'
                    }
                    wrapperStyle={{ fontSize: '13px', paddingTop: '12px' }}
                  />
                  <Bar
                    dataKey="traditional"
                    fill="#b8c4b6"
                    radius={[3, 3, 0, 0]}
                    maxBarSize={34}
                  />
                  <Bar
                    dataKey="studio"
                    fill="#1b4d3e"
                    radius={[3, 3, 0, 0]}
                    maxBarSize={34}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
