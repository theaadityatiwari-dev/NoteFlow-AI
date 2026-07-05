import NotesGrid from '../components/notes/NotesGrid/NotesGrid';
import { useNotes } from '../hooks/useNotes';
import './Dashboard.css';

export default function Trash() {
  const { trashedNotes, loading } = useNotes();

  return (
    <div className="dashboard-page">
      <div style={{ marginBottom: 'var(--space-6)' }}>
        <h2 style={{ fontSize: 'var(--fs-xl)', fontWeight: 'var(--fw-bold)', marginBottom: 'var(--space-1)' }}>Trash</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--fs-sm)' }}>
          Items in trash are permanently removed after 30 days · {trashedNotes.length} item{trashedNotes.length !== 1 ? 's' : ''}
        </p>
      </div>

      {loading ? (
        <div className="dashboard-page__loading"><span className="dashboard-page__spinner" /></div>
      ) : (
        <NotesGrid
          notes={trashedNotes}
          variant="trashed"
          emptyTitle="Trash is empty"
          emptyDescription="Deleted notes appear here before being permanently removed."
        />
      )}
    </div>
  );
}