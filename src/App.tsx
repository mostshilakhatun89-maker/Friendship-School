import { useEffect, useMemo, useState } from 'react';
import { EcoCampusSection } from './components/EcoCampusSection';
import { FeedbackAnalyticsSection } from './components/FeedbackAnalyticsSection';
import { FeedbackModal } from './components/FeedbackModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { JoyfulLearningSection } from './components/JoyfulLearningSection';
import { INITIAL_FEEDBACK } from './data/studioData';
import { FeedbackEntry } from './types/studio';

const STORAGE_KEY = 'friendship-school-studio-feedback-v1';

function loadInitialFeedback(): FeedbackEntry[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_FEEDBACK;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed as FeedbackEntry[];
    }
  } catch {
    // Fallback cleanly to initial dataset if storage is unavailable
  }
  return INITIAL_FEEDBACK;
}

export default function App() {
  const [entries, setEntries] = useState<FeedbackEntry[]>(loadInitialFeedback);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // Ignore storage quota or privacy-mode errors
    }
  }, [entries]);

  const metrics = useMemo(() => {
    const total = entries.length;
    const avg =
      total > 0
        ? entries.reduce((sum, entry) => sum + entry.rating, 0) / total
        : 0;
    const positiveCount = entries.filter((e) => e.sentiment === 'positive').length;
    const positiveShare = total > 0 ? Math.round((positiveCount / total) * 100) : 0;
    return { total, avg, positiveShare };
  }, [entries]);

  const hasUserChanges = useMemo(
    () => entries.some((entry) => entry.isUserAdded),
    [entries]
  );

  const handleAddFeedback = (newEntry: FeedbackEntry) => {
    setEntries((prev) => [newEntry, ...prev]);
    const section = document.getElementById('feedback');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleDeleteEntry = (id: string) => {
    setEntries((prev) => prev.filter((entry) => entry.id !== id));
  };

  const handleResetDefaults = () => {
    setEntries(INITIAL_FEEDBACK);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fafbf9] text-[#18201b]">
      <Header onOpenFeedbackModal={() => setIsModalOpen(true)} />

      <main className="flex-1">
        <HeroSection
          totalFeedback={metrics.total}
          averageRating={metrics.avg}
          positiveShare={metrics.positiveShare}
        />

        <EcoCampusSection />

        <JoyfulLearningSection />

        <FeedbackAnalyticsSection
          entries={entries}
          onOpenModal={() => setIsModalOpen(true)}
          onDeleteEntry={handleDeleteEntry}
          onResetDefaults={handleResetDefaults}
          hasUserChanges={hasUserChanges}
        />
      </main>

      <Footer onOpenFeedbackModal={() => setIsModalOpen(true)} />

      <FeedbackModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddFeedback}
      />
    </div>
  );
}
