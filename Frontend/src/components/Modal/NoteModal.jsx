import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { LuX } from 'react-icons/lu';
import { useNotes } from '../../hooks/useNotes';
import './NoteModal.css';

const COLORS = ['#ffffff', '#fef3c7', '#dcfce7', '#dbeafe', '#ede9fe', '#fce7f3', '#ffedd5'];
const CATEGORIES = ['General', 'Work', 'Personal', 'Study', 'Ideas', 'Meetings', 'Tasks'];

const DEFAULT = { title: '', content: '', category: 'General', tags: [], color: '#ffffff' };

export default function NoteModal({ isOpen, onClose, note = null }) {
  const { createNote, updateNote } = useNotes();
  const [form, setForm] = useState(DEFAULT);
  const [tagInput, setTagInput] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const titleRef = useRef(null);
  const isEdit = !!note;

  useEffect(() => {
    if (isOpen) {
      setForm(note
        ? { title: note.title, content: note.content, category: note.category || 'General', tags: note.tags || [], color: note.color || '#ffffff' }
        : DEFAULT);
      setTagInput('');
      setError('');
      setTimeout(() => titleRef.current?.focus(), 80);
    }
  }, [isOpen, note]);

  // Close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    if (isOpen) document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [isOpen, onClose]);

  const set = (key) => (e) => setForm((p) => ({ ...p, [key]: e.target.value }));

  const addTag = () => {
    const t = tagInput.trim();
    if (t && !form.tags.includes(t)) setForm((p) => ({ ...p, tags: [...p.tags, t] }));
    setTagInput('');
  };

  const removeTag = (tag) => setForm((p) => ({ ...p, tags: p.tags.filter((t) => t !== tag) }));

  const handleTagKey = (e) => {
    if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); addTag(); }
    if (e.key === 'Backspace' && !tagInput && form.tags.length) {
      setForm((p) => ({ ...p, tags: p.tags.slice(0, -1) }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) { setError('Title is required.'); return; }
    if (!form.content.trim()) { setError('Content is required.'); return; }
    setSaving(true);
    setError('');
    try {
      if (isEdit) { await updateNote(note._id || note.id, form); }
      else { await createNote(form); }
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save note.');
    } finally {
      setSaving(false);
    }
  };

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="note-modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
        >
          <motion.div
            className="note-modal"
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label={isEdit ? 'Edit note' : 'New note'}
          >
            <div className="note-modal__header">
              <span className="note-modal__title">{isEdit ? 'Edit note' : 'New note'}</span>
              <button type="button" className="note-modal__close" onClick={onClose} aria-label="Close">
                <LuX size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              <div className="note-modal__body">
                {error && <p style={{ color: 'var(--color-danger)', fontSize: 'var(--fs-sm)' }}>{error}</p>}

                <div className="note-modal__field">
                  <label className="note-modal__label" htmlFor="nm-title">Title *</label>
                  <input
                    ref={titleRef}
                    id="nm-title"
                    type="text"
                    className="note-modal__input"
                    placeholder="Note title…"
                    value={form.title}
                    onChange={set('title')}
                    required
                  />
                </div>

                <div className="note-modal__field">
                  <label className="note-modal__label" htmlFor="nm-content">Content *</label>
                  <textarea
                    id="nm-content"
                    className="note-modal__textarea"
                    placeholder="Write your note here…"
                    value={form.content}
                    onChange={set('content')}
                    required
                  />
                </div>

                <div className="note-modal__row">
                  <div className="note-modal__field">
                    <label className="note-modal__label" htmlFor="nm-category">Category</label>
                    <select id="nm-category" className="note-modal__select" value={form.category} onChange={set('category')}>
                      {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>

                  <div className="note-modal__field">
                    <label className="note-modal__label">Color</label>
                    <div className="note-modal__colors">
                      {COLORS.map((c) => (
                        <button
                          key={c}
                          type="button"
                          className={`note-modal__color-swatch${form.color === c ? ' is-active' : ''}`}
                          style={{ background: c === '#ffffff' ? 'rgba(255,255,255,0.15)' : c }}
                          onClick={() => setForm((p) => ({ ...p, color: c }))}
                          aria-label={`Color ${c}`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="note-modal__field">
                  <label className="note-modal__label">Tags</label>
                  <div className="note-modal__tags-wrap">
                    {form.tags.map((tag) => (
                      <span key={tag} className="note-modal__tag-pill">
                        {tag}
                        <button type="button" className="note-modal__tag-remove" onClick={() => removeTag(tag)} aria-label={`Remove ${tag}`}>✕</button>
                      </span>
                    ))}
                    <input
                      className="note-modal__tags-input"
                      placeholder={form.tags.length ? '' : 'Add tags (Enter or comma)'}
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      onKeyDown={handleTagKey}
                      onBlur={addTag}
                    />
                  </div>
                </div>
              </div>

              <div className="note-modal__footer">
                <button type="button" className="note-modal__btn note-modal__btn--cancel" onClick={onClose}>Cancel</button>
                <button type="submit" className="note-modal__btn note-modal__btn--save" disabled={saving} id="note-save-btn">
                  {saving ? 'Saving…' : isEdit ? 'Save changes' : 'Create note'}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
