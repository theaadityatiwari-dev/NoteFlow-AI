import NotesGrid from '../components/notes/NotesGrid/NotesGrid';
import { useNotes } from '../hooks/useNotes';
import './Dashboard.css';

export default function Archive() {
  const { archivedNotes, loading } = useNotes();

  return (
    <div className="dashboard-page">
      <div style={{ marginBottom: 'var(--space-6)' }}>
        <h2 style={{ fontSize: 'var(--fs-xl)', fontWeight: 'var(--fw-bold)', marginBottom: 'var(--space-1)' }}>Archive</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--fs-sm)' }}>
          {archivedNotes.length} archived note{archivedNotes.length !== 1 ? 's' : ''}
        </p>
      </div>

      {loading ? (
        <div className="dashboard-page__loading"><span className="dashboard-page__spinner" /></div>
      ) : (
        <NotesGrid
          notes={archivedNotes}
          variant="archived"
          emptyTitle="Nothing archived"
          emptyDescription="Notes you archive will appear here."
        />
      )}
    </div>
  );
}