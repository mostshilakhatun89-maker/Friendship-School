import { FeedbackCategory, FeedbackEntry, FeedbackSentiment } from '../types/studio';

const BENGALI_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

export function toBengaliNumber(input: number | string): string {
  return String(input).replace(/\d/g, (digit) => BENGALI_DIGITS[Number(digit)] ?? digit);
}

export function formatBengaliDecimal(value: number, decimals = 1): string {
  return toBengaliNumber(value.toFixed(decimals));
}

export function formatBengaliDate(isoDate: string): string {
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const [year, month, day] = parts;
  const monthNames = [
    'জানুয়ারি',
    'ফেব্রুয়ারি',
    'মার্চ',
    'এপ্রিল',
    'মে',
    'জুন',
    'জুলাই',
    'আগস্ট',
    'সেপ্টেম্বর',
    'অক্টোবর',
    'নভেম্বর',
    'ডিসেম্বর',
  ];
  const monthIndex = Number(month) - 1;
  const monthLabel = monthNames[monthIndex] ?? month;
  return `${toBengaliNumber(Number(day))} ${monthLabel} ${toBengaliNumber(year)}`;
}

export const CATEGORY_LABELS: Record<FeedbackCategory, string> = {
  campus: 'ক্যাম্পাস পরিবেশ',
  pedagogy: 'পাঠদান পদ্ধতি',
  engagement: 'শিক্ষার্থী সম্পৃক্ততা',
  resources: 'উপকরণ ও নিরাপত্তা',
};

export const SENTIMENT_LABELS: Record<FeedbackSentiment, string> = {
  positive: 'ইতিবাচক',
  opportunity: 'উন্নয়নের সুযোগ',
  attention: 'মনোযোগ প্রয়োজন',
};

export function inferSentimentFromRating(rating: number): FeedbackSentiment {
  if (rating >= 4) return 'positive';
  if (rating === 3) return 'opportunity';
  return 'attention';
}

export function exportFeedbackCsv(entries: FeedbackEntry[]): void {
  const header = [
    'শিক্ষকের নাম',
    'পদবি ও বিষয়',
    'বিভাগ',
    'রেটিং (৫ এর মধ্যে)',
    'ধরন',
    'তারিখ',
    'মতামত',
    'গৃহীত পদক্ষেপ',
  ];

  const rows = entries.map((entry) => [
    entry.teacherName,
    entry.role,
    CATEGORY_LABELS[entry.category],
    String(entry.rating),
    SENTIMENT_LABELS[entry.sentiment],
    entry.date,
    entry.comment,
    entry.actionTaken ?? '',
  ]);

  const escapeCell = (cell: string) => `"${cell.replace(/"/g, '""')}"`;
  const csvContent =
    '\uFEFF' + [header, ...rows].map((row) => row.map(escapeCell).join(',')).join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', 'friendship-school-teacher-feedback.csv');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
