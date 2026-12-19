import { useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  RotateCcw,
  Search,
  Trash2,
  TrendingUp,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { MONTHLY_TREND_DATA } from '../data/studioData';
import {
  FeedbackCategory,
  FeedbackEntry,
  FeedbackSentiment,
} from '../types/studio';
import {
  CATEGORY_LABELS,
  exportFeedbackCsv,
  formatBengaliDate,
  formatBengaliDecimal,
  SENTIMENT_LABELS,
  toBengaliNumber,
} from '../utils/bengali';

interface FeedbackAnalyticsSectionProps {
  entries: FeedbackEntry[];
  onOpenModal: () => void;
  onDeleteEntry: (id: string) => void;
  onResetDefaults: () => void;
  hasUserChanges: boolean;
}

const CATEGORIES: FeedbackCategory[] = [
  'campus',
  'pedagogy',
  'engagement',
  'resources',
];

function SentimentIndicator({ sentiment }: { sentiment: FeedbackSentiment }) {
  if (sentiment === 'positive') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1b4d3e] whitespace-nowrap">
        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>{SENTIMENT_LABELS[sentiment]}</span>
      </span>
    );
  }
  if (sentiment === 'opportunity') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9f5d0d] whitespace-nowrap">
        <TrendingUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>{SENTIMENT_LABELS[sentiment]}</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9a3420] whitespace-nowrap">
      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>{SENTIMENT_LABELS[sentiment]}</span>
    </span>
  );
}

export function FeedbackAnalyticsSection({
  entries,
  onOpenModal,
  onDeleteEntry,
  onResetDefaults,
  hasUserChanges,
}: FeedbackAnalyticsSectionProps) {
  const [sentimentFilter, setSentimentFilter] = useState<'all' | FeedbackSentiment>('all');
  const [categoryFilter, setCategoryFilter] = useState<'all' | FeedbackCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(entries[0]?.id ?? null);

  const filteredEntries = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return entries.filter((entry) => {
      if (sentimentFilter !== 'all' && entry.sentiment !== sentimentFilter) return false;
      if (categoryFilter !== 'all' && entry.category !== categoryFilter) return false;
      if (!query) return true;
      return (
        entry.teacherName.toLowerCase().includes(query) ||
        entry.role.toLowerCase().includes(query) ||
        entry.comment.toLowerCase().includes(query) ||
        CATEGORY_LABELS[entry.category].toLowerCase().includes(query)
      );
    });
  }, [entries, sentimentFilter, categoryFilter, searchQuery]);

  // Compute category averages dynamically from all live entries
  const categoryStats = useMemo(() => {
    return CATEGORIES.map((cat) => {
      const catEntries = entries.filter((e) => e.category === cat);
      const avg =
        catEntries.length > 0
          ? catEntries.reduce((sum, item) => sum + item.rating, 0) / catEntries.length
          : 0;
      return {
        category: cat,
        label: CATEGORY_LABELS[cat],
        average: Number(avg.toFixed(2)),
        count: catEntries.length,
      };
    });
  }, [entries]);

  // Compute sentiment counts dynamically
  const sentimentCounts = useMemo(() => {
    const positive = entries.filter((e) => e.sentiment === 'positive').length;
    const opportunity = entries.filter((e) => e.sentiment === 'opportunity').length;
    const attention = entries.filter((e) => e.sentiment === 'attention').length;
    const total = Math.max(entries.length, 1);
    return {
      positive,
      opportunity,
      attention,
      positivePct: Math.round((positive / total) * 100),
      opportunityPct: Math.round((opportunity / total) * 100),
      attentionPct: Math.round((attention / total) * 100),
    };
  }, [entries]);

  // Merge user-added June/current-month averages into trend chart
  const trendData = useMemo(() => {
    return MONTHLY_TREND_DATA.map((point, index) => {
      if (index !== MONTHLY_TREND_DATA.length - 1) return point;
      const latestEntries = entries.filter((e) => e.monthKey >= point.monthKey);
      if (latestEntries.length === 0) return point;
      const avgFor = (cat: FeedbackCategory, fallback: number) => {
        const subset = latestEntries.filter((e) => e.category === cat);
        if (subset.length === 0) return fallback;
        return Number(
          (subset.reduce((sum, e) => sum + e.rating, 0) / subset.length).toFixed(2)
        );
      };
      return {
        ...point,
        campus: avgFor('campus', point.campus),
        pedagogy: avgFor('pedagogy', point.pedagogy),
        engagement: avgFor('engagement', point.engagement),
        resources: avgFor('resources', point.resources),
      };
    });
  }, [entries]);

  const activeEntry =
    filteredEntries.find((e) => e.id === expandedId) ?? filteredEntries[0] ?? null;

  return (
    <section id="feedback" className="py-16 lg:py-24 bg-[#ffffff]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Section Heading + Primary Action */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#526056] mb-2">
              ০৩. শিক্ষকদের ফিডব্যাক বিশ্লেষণ
            </p>
            <h2 className="font-display text-3xl sm:text-[2.2rem] font-bold leading-[1.25] text-[#18201b] mb-3">
              শ্রেণিকক্ষের অভিজ্ঞতা থেকে প্রাপ্ত মতামত ও উন্নয়নের ক্ষেত্র
            </h2>
            <p className="text-base leading-[1.75] text-[#4a5950]">
              নতুন কোনো মতামত যুক্ত করলে নিচের বিভাগভিত্তিক রেটিং, মাসিক ধারা এবং
              সামগ্রিক মূল্যায়ন তাৎক্ষণিকভাবে হালনাগাদ হয়।
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => exportFeedbackCsv(filteredEntries)}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#18201b] bg-[#f2f5f1] hover:bg-[#e6efeb] border border-[#dfe5de] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>CSV ডাউনলোড</span>
            </button>
            <button
              type="button"
              onClick={onOpenModal}
              className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-[#1b4d3e] hover:bg-[#143b2f] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              নতুন মতামত লিখুন
            </button>
          </div>
        </div>

        {/* Sentiment Distribution Summary Strip (unboxed text + clean horizontal proportion bar) */}
        <div className="mb-10 pb-8 border-b border-[#dfe5de]">
          <div className="flex flex-wrap items-baseline justify-between gap-4 mb-3">
            <p className="text-sm font-medium text-[#18201b]">
              মোট {toBengaliNumber(entries.length)}টি মতামতের ধরন অনুযায়ী বিভাজন
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#4a5950]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#1b4d3e]" aria-hidden="true" />
                ইতিবাচক:{' '}
                <strong className="font-mono text-[#18201b] tabular-nums">
                  {toBengaliNumber(sentimentCounts.positive)} ({toBengaliNumber(sentimentCounts.positivePct)}%)
                </strong>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-[#9f5d0d]" aria-hidden="true" />
                উন্নয়নের সুযোগ:{' '}
                <strong className="font-mono text-[#18201b] tabular-nums">
                  {toBengaliNumber(sentimentCounts.opportunity)} ({toBengaliNumber(sentimentCounts.opportunityPct)}%)
                </strong>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5 text-[#9a3420]" aria-hidden="true" />
                মনোযোগ প্রয়োজন:{' '}
                <strong className="font-mono text-[#18201b] tabular-nums">
                  {toBengaliNumber(sentimentCounts.attention)} ({toBengaliNumber(sentimentCounts.attentionPct)}%)
                </strong>
              </span>
            </div>
          </div>

          <div
            className="h-2.5 w-full rounded-full overflow-hidden flex bg-[#f2f5f1]"
            role="img"
            aria-label={`ইতিবাচক ${sentimentCounts.positivePct} শতাংশ, উন্নয়নের সুযোগ ${sentimentCounts.opportunityPct} শতাংশ, মনোযোগ প্রয়োজন ${sentimentCounts.attentionPct} শতাংশ`}
          >
            <div
              className="h-full bg-[#1b4d3e] transition-opacity duration-200"
              style={{ width: `${sentimentCounts.positivePct}%` }}
            />
            <div
              className="h-full bg-[#c67c1f] transition-opacity duration-200"
              style={{ width: `${sentimentCounts.opportunityPct}%` }}
            />
            <div
              className="h-full bg-[#b84730] transition-opacity duration-200"
              style={{ width: `${sentimentCounts.attentionPct}%` }}
            />
          </div>
        </div>

        {/* Analytics Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          {/* Left: Horizontal Category Rating Bar Chart */}
          <div className="lg:col-span-5 bg-[#fafbf9] border border-[#dfe5de] rounded-lg p-5 sm:p-6">
            <div className="mb-4">
              <h3 className="font-display text-lg font-bold text-[#18201b]">
                বিভাগভিত্তিক গড় রেটিং
              </h3>
              <p className="text-xs text-[#65756b] mt-0.5">
                সর্বোচ্চ ৫.০ স্কেলে শিক্ষকদের মূল্যায়ন
              </p>
            </div>
            <div className="h-[240px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={categoryStats}
                  layout="vertical"
                  margin={{ top: 4, right: 20, left: 10, bottom: 4 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#e3e8e2" horizontal={false} />
                  <XAxis
                    type="number"
                    domain={[0, 5]}
                    tickCount={6}
                    tickFormatter={(v) => toBengaliNumber(v)}
                    tick={{ fill: '#65756b', fontSize: 12 }}
                    axisLine={{ stroke: '#dfe5de' }}
                    tickLine={false}
                  />
                  <YAxis
                    type="category"
                    dataKey="label"
                    width={118}
                    tick={{ fill: '#18201b', fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    formatter={(value: unknown, _name, props) => [
                      `${formatBengaliDecimal(Number(value), 2)} / ৫ (${toBengaliNumber(props?.payload?.count ?? 0)}টি মতামত)`,
                      'গড় রেটিং',
                    ]}
                    contentStyle={{
                      backgroundColor: '#ffffff',
                      borderColor: '#dfe5de',
                      borderRadius: '6px',
                      fontSize: '13px',
                    }}
                  />
                  <Bar
                    dataKey="average"
                    fill="#1b4d3e"
                    radius={[0, 3, 3, 0]}
                    barSize={24}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Right: Monthly Trend Line Chart */}
          <div className="lg:col-span-7 bg-[#fafbf9] border border-[#dfe5de] rounded-lg p-5 sm:p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
              <div>
                <h3 className="font-display text-lg font-bold text-[#18201b]">
                  মাসভিত্তিক মূল্যায়নের ধারা (জানুয়ারি – জুন)
                </h3>
                <p className="text-xs text-[#65756b] mt-0.5">
                  ক্যাম্পাস, পাঠদান পদ্ধতি ও উপকরণ খাতে ক্রমান্বয়ে অগ্রগতি
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-xs text-[#4a5950]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-0.5 bg-[#1b4d3e] inline-block" aria-hidden="true" />
                  ক্যাম্পাস
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-0.5 bg-[#4a7c6b] inline-block" aria-hidden="true" />
                  পাঠদান পদ্ধতি
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-0.5 bg-[#b4690e] inline-block" aria-hidden="true" />
                  উপকরণ
                </span>
              </div>
            </div>
            <div className="h-[240px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={trendData}
                  margin={{ top: 8, right: 16, left: -16, bottom: 4 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#e3e8e2" vertical={false} />
                  <XAxis
                    dataKey="monthLabel"
                    tick={{ fill: '#4a5950', fontSize: 12 }}
                    axisLine={{ stroke: '#dfe5de' }}
                    tickLine={false}
                  />
                  <YAxis
                    domain={[2.5, 5]}
                    tickFormatter={(v) => formatBengaliDecimal(Number(v), 1)}
                    tick={{ fill: '#65756b', fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    formatter={(value: unknown, name: unknown) => {
                      const key = String(name) as FeedbackCategory;
                      return [
                        `${formatBengaliDecimal(Number(value), 2)} / ৫`,
                        CATEGORY_LABELS[key] ?? key,
                      ];
                    }}
                    contentStyle={{
                      backgroundColor: '#ffffff',
                      borderColor: '#dfe5de',
                      borderRadius: '6px',
                      fontSize: '13px',
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="campus"
                    stroke="#1b4d3e"
                    strokeWidth={2.5}
                    dot={{ r: 3.5, fill: '#1b4d3e' }}
                    activeDot={{ r: 5 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="pedagogy"
                    stroke="#4a7c6b"
                    strokeWidth={2}
                    dot={{ r: 3, fill: '#4a7c6b' }}
                    activeDot={{ r: 5 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="resources"
                    stroke="#b4690e"
                    strokeWidth={2}
                    strokeDasharray="5 4"
                    dot={{ r: 3, fill: '#b4690e' }}
                    activeDot={{ r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Interactive Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#dfe5de]">
          {/* Sentiment filter segmented buttons */}
          <div
            role="group"
            aria-label="মতামতের ধরন অনুযায়ী বাছাই"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#f2f5f1] border border-[#dfe5de] rounded-lg"
          >
            {(
              [
                { id: 'all', label: 'সব মতামত' },
                { id: 'positive', label: 'ইতিবাচক' },
                { id: 'opportunity', label: 'উন্নয়নের সুযোগ' },
                { id: 'attention', label: 'মনোযোগ প্রয়োজন' },
              ] as const
            ).map((tab) => {
              const isActive = sentimentFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSentimentFilter(tab.id)}
                  className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#ffffff] text-[#1b4d3e] shadow-xs border border-[#dfe5de]'
                      : 'text-[#4a5950] border border-transparent hover:text-[#18201b]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="sr-only" htmlFor="category-filter">
              বিভাগ নির্বাচন করুন
            </label>
            <select
              id="category-filter"
              value={categoryFilter}
              onChange={(e) =>
                setCategoryFilter(e.target.value as 'all' | FeedbackCategory)
              }
              className="px-3 py-2 text-sm text-[#18201b] bg-[#fafbf9] border border-[#dfe5de] rounded-md cursor-pointer"
            >
              <option value="all">সকল বিভাগ</option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {CATEGORY_LABELS[cat]}
                </option>
              ))}
            </select>

            <div className="relative flex-1 sm:flex-initial">
              <Search
                className="w-4 h-4 text-[#65756b] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="শিক্ষক বা মন্তব্য খুঁজুন..."
                aria-label="শিক্ষক বা মন্তব্য খুঁজুন"
                className="w-full sm:w-56 pl-9 pr-3 py-2 text-sm text-[#18201b] placeholder:text-[#65756b] bg-[#fafbf9] border border-[#dfe5de] rounded-md"
              />
            </div>

            {hasUserChanges && (
              <button
                type="button"
                onClick={onResetDefaults}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#526056] hover:text-[#18201b] border border-[#dfe5de] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                title="নমুনা ডেটায় ফিরে যান"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>রিসেট</span>
              </button>
            )}
          </div>
        </div>

        {/* Feedback Ledger Table + Active Entry Detail Split */}
        {filteredEntries.length === 0 ? (
          <div className="py-14 text-center border-b border-[#dfe5de]">
            <p className="font-display text-xl font-semibold text-[#18201b] mb-2">
              এই ফিল্টারে কোনো মতামত পাওয়া যায়নি
            </p>
            <p className="text-sm text-[#526056] mb-5">
              অন্য কোনো বিভাগ বা অনুসন্ধান শব্দ চেষ্টা করুন অথবা নতুন একটি মতামত যুক্ত করুন।
            </p>
            <button
              type="button"
              onClick={() => {
                setSentimentFilter('all');
                setCategoryFilter('all');
                setSearchQuery('');
              }}
              className="px-4 py-2 text-sm font-medium text-[#1b4d3e] bg-[#e6efeb] hover:bg-[#d5e5de] rounded-md transition-colors cursor-pointer"
            >
              সব ফিল্টার পরিষ্কার করুন
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-6 items-start">
            {/* Table */}
            <div className="lg:col-span-8 overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#c7d1c6] text-xs font-medium text-[#526056]">
                    <th className="py-3 pr-4">শিক্ষক</th>
                    <th className="py-3 pr-4">বিভাগ</th>
                    <th className="py-3 pr-4 text-right">রেটিং</th>
                    <th className="py-3 pr-4">মূল্যায়নের ধরন</th>
                    <th className="py-3 text-right">তারিখ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#dfe5de] text-sm">
                  {filteredEntries.map((entry) => {
                    const isActive = activeEntry?.id === entry.id;
                    return (
                      <tr
                        key={entry.id}
                        onClick={() => setExpandedId(entry.id)}
                        className={`cursor-pointer transition-colors ${
                          isActive
                            ? 'bg-[#e6efeb]/65'
                            : 'hover:bg-[#f2f5f1]/80'
                        }`}
                      >
                        <td className="py-3.5 pr-4 align-top">
                          <p className="font-medium text-[#18201b] whitespace-nowrap">
                            {entry.teacherName}
                          </p>
                          <p className="text-xs text-[#65756b] whitespace-nowrap">
                            {entry.role}
                          </p>
                        </td>
                        <td className="py-3.5 pr-4 align-top text-[#4a5950] whitespace-nowrap">
                          {CATEGORY_LABELS[entry.category]}
                        </td>
                        <td className="py-3.5 pr-4 align-top text-right font-mono font-medium text-[#18201b] tabular-nums whitespace-nowrap">
                          {formatBengaliDecimal(entry.rating, 1)} / ৫
                        </td>
                        <td className="py-3.5 pr-4 align-top">
                          <SentimentIndicator sentiment={entry.sentiment} />
                        </td>
                        <td className="py-3.5 align-top text-right text-xs text-[#65756b] tabular-nums whitespace-nowrap">
                          {formatBengaliDate(entry.date)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Selected Feedback Detail Reader */}
            {activeEntry && (
              <aside className="lg:col-span-4 bg-[#fafbf9] border border-[#dfe5de] rounded-lg p-6">
                <div className="flex items-start justify-between gap-3 pb-4 border-b border-[#dfe5de]">
                  <div>
                    <p className="text-xs text-[#65756b] mb-1">
                      {CATEGORY_LABELS[activeEntry.category]} · {formatBengaliDate(activeEntry.date)}
                    </p>
                    <h3 className="font-display text-xl font-bold text-[#18201b]">
                      {activeEntry.teacherName}
                    </h3>
                    <p className="text-sm text-[#526056]">{activeEntry.role}</p>
                  </div>
                  <span className="font-mono text-lg font-medium text-[#1b4d3e] tabular-nums shrink-0">
                    {formatBengaliDecimal(activeEntry.rating, 1)}/৫
                  </span>
                </div>

                <div className="py-3 border-b border-[#dfe5de] flex items-center justify-between gap-2">
                  <SentimentIndicator sentiment={activeEntry.sentiment} />
                  {activeEntry.isUserAdded && (
                    <span className="text-xs text-[#65756b]">নতুন যুক্ত</span>
                  )}
                </div>

                <p className="mt-4 text-[15px] leading-[1.8] text-[#18201b]">
                  “{activeEntry.comment}”
                </p>

                {activeEntry.actionTaken && (
                  <div className="mt-5 pt-4 border-t border-[#dfe5de]">
                    <p className="text-xs font-medium text-[#526056] mb-1">
                      গৃহীত পদক্ষেপ
                    </p>
                    <p className="text-sm leading-[1.7] text-[#4a5950]">
                      {activeEntry.actionTaken}
                    </p>
                  </div>
                )}

                {activeEntry.isUserAdded && (
                  <div className="mt-5 pt-4 border-t border-[#dfe5de] flex justify-end">
                    <button
                      type="button"
                      onClick={() => onDeleteEntry(activeEntry.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9a3420] hover:underline cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>মতামতটি মুছে ফেলুন</span>
                    </button>
                  </div>
                )}
              </aside>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
