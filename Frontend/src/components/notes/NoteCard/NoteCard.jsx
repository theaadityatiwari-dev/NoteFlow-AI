import { useState } from 'react';
import { motion } from 'framer-motion';
import { LuPin, LuArchive, LuTrash2, LuSparkles, LuEllipsis, LuPencil, LuRotateCcw, LuTrash } from 'react-icons/lu';
import Badge from '../../common/Badges/Badges';
import Dropdown from '../../common/Dropdown/Dropdown';
import NoteModal from '../../Modal/NoteModal';
import { formatRelativeTime } from '../../../utils/Helper';
import { useNotes } from '../../../hooks/useNotes';
import './NoteCard.css';

export default function NoteCard({ note, variant = 'active' }) {
  const { togglePin, archiveNote, trashNote, restoreNote, deleteForever } = useNotes();
  const [editOpen, setEditOpen] = useState(false);

  const id = note._id || note.id;

  const activeItems = [
    { label: 'Edit note', icon: LuPencil, onClick: () => setEditOpen(true) },
    { label: note.isPinned ? 'Unpin' : 'Pin', icon: LuPin, onClick: () => togglePin(id) },
    { label: 'Archive', icon: LuArchive, onClick: () => archiveNote(id) },
    { label: 'Move to trash', icon: LuTrash2, danger: true, onClick: () => trashNote(id) },
  ];

  const archivedItems = [
    { label: 'Restore', icon: LuRotateCcw, onClick: () => archiveNote(id) },
    { label: 'Move to trash', icon: LuTrash2, danger: true, onClick: () => trashNote(id) },
  ];

  const trashedItems = [
    { label: 'Restore', icon: LuRotateCcw, onClick: () => restoreNote(id) },
    { label: 'Delete forever', icon: LuTrash, danger: true, onClick: () => deleteForever(id) },
  ];

  const menuItems = variant === 'archived' ? archivedItems : variant === 'trashed' ? trashedItems : activeItems;

  return (
    <>
      <motion.article
        className={`note-card glass${note.isPinned ? ' is-pinned' : ''}`}
        style={{ '--note-color': note.color && note.color !== '#ffffff' ? note.color : undefined }}
        layout
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96 }}
        whileHover={{ y: -6 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="note-card__gradient-border" aria-hidden="true" />

        <div onClick={() => setEditOpen(true)} style={{ cursor: 'pointer', flex: 1 }}>
          <header className="note-card__header">
            <div className="note-card__title-row">
              {note.isPinned && <LuPin size={13} className="note-card__pin-icon" aria-hidden="true" />}
              {note.isAIGenerated && <Badge variant="primary" icon={LuSparkles}>AI</Badge>}
              <h5 className="note-card__title">{note.title}</h5>
            </div>
            <div onClick={e => e.stopPropagation()}>
              <Dropdown
                align="right"
                trigger={<span className="note-card__menu-trigger" aria-label="Note actions"><LuEllipsis size={16} /></span>}
                items={menuItems}
              />
            </div>
          </header>

          <p className="note-card__preview">{note.content}</p>
        </div>

        <footer className="note-card__footer">
          <div className="note-card__tags">
            {(note.tags || []).slice(0, 2).map((tag) => (
              <Badge key={tag} variant="neutral">{tag}</Badge>
            ))}
            {note.category && note.category !== 'General' && (
              <Badge variant="neutral">{note.category}</Badge>
            )}
          </div>
          <time className="note-card__time text-mono text-tertiary">
            {formatRelativeTime(note.updatedAt || note.createdAt)}
          </time>
        </footer>
      </motion.article>

      <NoteModal isOpen={editOpen} onClose={() => setEditOpen(false)} note={note} />
    </>
  );
}