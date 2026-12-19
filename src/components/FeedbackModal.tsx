import { FormEvent, useState } from 'react';
import { X } from 'lucide-react';
import {
  FeedbackCategory,
  FeedbackEntry,
  FeedbackSentiment,
} from '../types/studio';
import {
  CATEGORY_LABELS,
  inferSentimentFromRating,
  SENTIMENT_LABELS,
  toBengaliNumber,
} from '../utils/bengali';

interface FeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (entry: FeedbackEntry) => void;
}

const CATEGORIES: FeedbackCategory[] = [
  'campus',
  'pedagogy',
  'engagement',
  'resources',
];

export function FeedbackModal({ isOpen, onClose, onSubmit }: FeedbackModalProps) {
  const [teacherName, setTeacherName] = useState('');
  const [role, setRole] = useState('');
  const [category, setCategory] = useState<FeedbackCategory>('campus');
  const [rating, setRating] = useState<number>(5);
  const [sentiment, setSentiment] = useState<FeedbackSentiment>('positive');
  const [comment, setComment] = useState('');
  const [actionTaken, setActionTaken] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleRatingChange = (newRating: number) => {
    setRating(newRating);
    setSentiment(inferSentimentFromRating(newRating));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!teacherName.trim() || !comment.trim()) {
      setError('অনুগ্রহ করে শিক্ষকের নাম এবং বিস্তারিত মতামত লিখুন।');
      return;
    }

    const today = new Date();
    const isoDate = today.toISOString().slice(0, 10);
    const monthKey = '2026-06';

    const newEntry: FeedbackEntry = {
      id: `fb-user-${Date.now()}`,
      teacherName: teacherName.trim(),
      role: role.trim() || 'সহকারী শিক্ষক',
      category,
      sentiment,
      rating,
      date: isoDate,
      monthKey,
      comment: comment.trim(),
      actionTaken: actionTaken.trim() || undefined,
      isUserAdded: true,
    };

    onSubmit(newEntry);
    setTeacherName('');
    setRole('');
    setCategory('campus');
    setRating(5);
    setSentiment('positive');
    setComment('');
    setActionTaken('');
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#18201b]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="feedback-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-[#fafbf9] border border-[#dfe5de] rounded-lg shadow-xl max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#dfe5de]">
          <h2
            id="feedback-modal-title"
            className="font-display text-xl font-bold text-[#18201b]"
          >
            নতুন শিক্ষক মতামত যুক্ত করুন
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="বন্ধ করুন"
            className="w-9 h-9 inline-flex items-center justify-center rounded-md text-[#4a5950] hover:bg-[#f2f5f1] hover:text-[#18201b] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <p className="text-sm text-[#9a3420] bg-[#f8e9e6] px-3.5 py-2.5 rounded-md">
              {error}
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="teacher-name"
                className="block text-sm font-medium text-[#18201b] mb-1.5"
              >
                শিক্ষকের নাম
              </label>
              <input
                id="teacher-name"
                type="text"
                value={teacherName}
                onChange={(e) => setTeacherName(e.target.value)}
                placeholder="যেমন: আনিসুর রহমান"
                className="w-full px-3 py-2 text-sm bg-[#ffffff] border border-[#dfe5de] rounded-md text-[#18201b]"
                required
              />
            </div>

            <div>
              <label
                htmlFor="teacher-role"
                className="block text-sm font-medium text-[#18201b] mb-1.5"
              >
                পদবি ও বিষয়
              </label>
              <input
                id="teacher-role"
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="যেমন: সহকারী শিক্ষক · বাংলা"
                className="w-full px-3 py-2 text-sm bg-[#ffffff] border border-[#dfe5de] rounded-md text-[#18201b]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="feedback-category"
                className="block text-sm font-medium text-[#18201b] mb-1.5"
              >
                মূল্যায়নের বিভাগ
              </label>
              <select
                id="feedback-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as FeedbackCategory)}
                className="w-full px-3 py-2 text-sm bg-[#ffffff] border border-[#dfe5de] rounded-md text-[#18201b]"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {CATEGORY_LABELS[cat]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <span className="block text-sm font-medium text-[#18201b] mb-1.5">
                রেটিং (৫ এর মধ্যে)
              </span>
              <div className="grid grid-cols-5 gap-1.5">
                {[1, 2, 3, 4, 5].map((value) => {
                  const active = rating === value;
                  return (
                    <button
                      key={value}
                      type="button"
                      onClick={() => handleRatingChange(value)}
                      className={`py-2 text-sm font-mono font-medium rounded-md border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#1b4d3e] text-white border-[#1b4d3e]'
                          : 'bg-[#ffffff] text-[#18201b] border-[#dfe5de] hover:bg-[#f2f5f1]'
                      }`}
                    >
                      {toBengaliNumber(value)}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div>
            <span className="block text-sm font-medium text-[#18201b] mb-1.5">
              মতামতের ধরন
            </span>
            <div className="flex flex-wrap gap-2">
              {(['positive', 'opportunity', 'attention'] as const).map((item) => {
                const active = sentiment === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setSentiment(item)}
                    className={`px-3.5 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#e6efeb] text-[#1b4d3e] border-[#1b4d3e]'
                        : 'bg-[#ffffff] text-[#4a5950] border-[#dfe5de] hover:text-[#18201b]'
                    }`}
                  >
                    {SENTIMENT_LABELS[item]}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label
              htmlFor="feedback-comment"
              className="block text-sm font-medium text-[#18201b] mb-1.5"
            >
              বিস্তারিত মতামত ও পর্যবেক্ষণ
            </label>
            <textarea
              id="feedback-comment"
              rows={4}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="পরিবেশবান্ধব ক্যাম্পাস বা শিক্ষার্থীদের আনন্দময় পড়াশোনা সম্পর্কে আপনার পর্যবেক্ষণ লিখুন..."
              className="w-full px-3 py-2 text-sm bg-[#ffffff] border border-[#dfe5de] rounded-md text-[#18201b] resize-y"
              required
            />
          </div>

          <div>
            <label
              htmlFor="feedback-action"
              className="block text-sm font-medium text-[#18201b] mb-1.5"
            >
              প্রস্তাবিত বা গৃহীত পদক্ষেপ (ঐচ্ছিক)
            </label>
            <input
              id="feedback-action"
              type="text"
              value={actionTaken}
              onChange={(e) => setActionTaken(e.target.value)}
              placeholder="যেমন: অতিরিক্ত বাগান সরঞ্জাম সংযোজনের পরিকল্পনা"
              className="w-full px-3 py-2 text-sm bg-[#ffffff] border border-[#dfe5de] rounded-md text-[#18201b]"
            />
          </div>

          <div className="pt-3 flex items-center justify-end gap-3 border-t border-[#dfe5de]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-[#4a5950] hover:text-[#18201b] cursor-pointer"
            >
              বাতিল
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-sm font-medium text-white bg-[#1b4d3e] hover:bg-[#143b2f] rounded-md transition-colors cursor-pointer"
            >
              মতামত সংরক্ষণ করুন
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
