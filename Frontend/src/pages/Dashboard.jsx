import { useState } from 'react';
import { LuNotebookText, LuPin, LuArchive, LuSparkles, LuRefreshCw } from 'react-icons/lu';
import WelcomeBanner from '../components/dashboard/WelcomeBanner/WelcomeBanner';
import StatsCard from '../components/dashboard/StatsCard/StatsCard';
import QuickActions from '../components/dashboard/QuickActions/QuickActions';
import NotesGrid from '../components/notes/NotesGrid/NotesGrid';
import NoteModal from '../components/Modal/NoteModal';
import { useNotes } from '../hooks/useNotes';
import { useAuth } from '../context/AuthContext';
import './Dashboard.css';

export default function Dashboard() {
  const { user } = useAuth();
  const { pinnedNotes, recentNotes, stats, loading, error, fetchAll } = useNotes();
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="dashboard-page">
      <WelcomeBanner name={user?.name?.split(' ')[0] || 'there'} />

      <div className="dashboard-page__stats">
        <StatsCard icon={LuNotebookText} label="Total notes"  value={stats.total}        accent="primary"   index={0} />
        <StatsCard icon={LuPin}          label="Pinned"       value={stats.pinned}        accent="secondary" index={1} />
        <StatsCard icon={LuArchive}      label="Archived"     value={stats.archived}      accent="neutral"   index={2} />
        <StatsCard icon={LuSparkles}     label="In trash"     value={stats.trashed}       accent="primary"   index={3} />
      </div>

      <QuickActions onNewNote={() => setModalOpen(true)} />

      {error && (
        <div className="dashboard-page__error" role="alert">
          <span>{error}</span>
          <button type="button" onClick={fetchAll} aria-label="Retry">
            <LuRefreshCw size={14} /> Retry
          </button>
        </div>
      )}

      {loading ? (
        <div className="dashboard-page__loading">
          <span className="dashboard-page__spinner" />
        </div>
      ) : (
        <>
          {pinnedNotes.length > 0 && (
            <section className="dashboard-page__section">
              <h3>📌 Pinned</h3>
              <NotesGrid notes={pinnedNotes} />
            </section>
          )}

          <section className="dashboard-page__section">
            <h3>Recent notes</h3>
            <NotesGrid
              notes={recentNotes}
              emptyTitle="No notes yet"
              emptyDescription="Tap + to create your first note."
            />
          </section>
        </>
      )}

      <NoteModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}