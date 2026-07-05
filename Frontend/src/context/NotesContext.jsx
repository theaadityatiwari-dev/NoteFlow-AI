import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { noteService } from '../services/noteService';
import { useAuth } from './AuthContext';

export const NotesContext = createContext(undefined);

export function NotesProvider({ children }) {
  const { isAuthenticated } = useAuth();
  const [notes, setNotes] = useState([]);
  const [archivedNotes, setArchivedNotes] = useState([]);
  const [trashedNotes, setTrashedNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchAll = useCallback(async () => {
    if (!isAuthenticated) return;
    setLoading(true);
    setError(null);
    try {
      const [active, archived, trashed] = await Promise.all([
        noteService.getAll(),
        noteService.getArchived(),
        noteService.getTrashed(),
      ]);
      setNotes(active);
      setArchivedNotes(archived);
      setTrashedNotes(trashed);
    } catch (e) {
      setError(e.response?.data?.message || 'Failed to load notes');
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  const createNote = useCallback(async (noteData) => {
    const note = await noteService.create(noteData);
    setNotes((prev) => [note, ...prev]);
    return note;
  }, []);

  const updateNote = useCallback(async (id, noteData) => {
    const updated = await noteService.update(id, noteData);
    setNotes((prev) => prev.map((n) => n._id === id ? updated : n));
    return updated;
  }, []);

  const togglePin = useCallback(async (id) => {
    const updated = await noteService.togglePin(id);
    setNotes((prev) => prev.map((n) => n._id === id ? updated : n));
  }, []);

  const archiveNote = useCallback(async (id) => {
    const updated = await noteService.toggleArchive(id);
    if (updated.isArchived) {
      setNotes((prev) => prev.filter((n) => n._id !== id));
      setArchivedNotes((prev) => [updated, ...prev]);
    } else {
      setArchivedNotes((prev) => prev.filter((n) => n._id !== id));
      setNotes((prev) => [updated, ...prev]);
    }
  }, []);

  const trashNote = useCallback(async (id) => {
    const updated = await noteService.toggleTrash(id);
    if (updated.isTrashed) {
      setNotes((prev) => prev.filter((n) => n._id !== id));
      setArchivedNotes((prev) => prev.filter((n) => n._id !== id));
      setTrashedNotes((prev) => [updated, ...prev]);
    } else {
      setTrashedNotes((prev) => prev.filter((n) => n._id !== id));
      setNotes((prev) => [updated, ...prev]);
    }
  }, []);

  const restoreNote = useCallback(async (id) => {
    await trashNote(id); // toggles isTrashed back to false
  }, [trashNote]);

  const deleteForever = useCallback(async (id) => {
    await noteService.delete(id);
    setTrashedNotes((prev) => prev.filter((n) => n._id !== id));
  }, []);

  const activeNotes = useMemo(() => notes.filter((n) => !n.isArchived && !n.isTrashed), [notes]);
  const pinnedNotes = useMemo(() => activeNotes.filter((n) => n.isPinned).sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)), [activeNotes]);
  const recentNotes = useMemo(() => [...activeNotes].sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)), [activeNotes]);

  const stats = useMemo(() => ({
    total: activeNotes.length,
    pinned: pinnedNotes.length,
    archived: archivedNotes.length,
    trashed: trashedNotes.length,
  }), [activeNotes, pinnedNotes, archivedNotes, trashedNotes]);

  const value = useMemo(() => ({
    notes, activeNotes, pinnedNotes, recentNotes, archivedNotes, trashedNotes,
    stats, loading, error,
    fetchAll, createNote, updateNote, togglePin, archiveNote, trashNote, restoreNote, deleteForever,
  }), [notes, activeNotes, pinnedNotes, recentNotes, archivedNotes, trashedNotes,
       stats, loading, error, fetchAll, createNote, updateNote, togglePin, archiveNote, trashNote, restoreNote, deleteForever]);

  return <NotesContext.Provider value={value}>{children}</NotesContext.Provider>;
}