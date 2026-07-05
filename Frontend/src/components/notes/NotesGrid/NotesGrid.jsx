import { AnimatePresence, motion } from 'framer-motion';
import { LuNotebookText } from 'react-icons/lu';
import NoteCard from '../NoteCard/NoteCard';
import EmptyState from '../../common/EmptyState/EmptyState';
import './NotesGrid.css';

export default function NotesGrid({
  notes,
  variant = 'active',
  emptyTitle = 'No notes yet',
  emptyDescription = 'Notes you create will show up here.',
}) {
  if (!notes || !notes.length) {
    return <EmptyState icon={LuNotebookText} title={emptyTitle} description={emptyDescription} />;
  }

  return (
    <motion.div className="notes-grid" layout>
      <AnimatePresence>
        {notes.map((note) => (
          <NoteCard key={note._id || note.id} note={note} variant={variant} />
        ))}
      </AnimatePresence>
    </motion.div>
  );
}