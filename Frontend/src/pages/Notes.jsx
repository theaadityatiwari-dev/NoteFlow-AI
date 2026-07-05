import { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LuSearch, LuFolder, LuTag, LuPlus, LuSave, LuSparkles,
  LuTrash2, LuArchive, LuPin, LuAlignLeft,
  LuArrowRight, LuRefreshCw, LuSmile, LuBookmark
} from 'react-icons/lu';
import { useNotes } from '../hooks/useNotes';
import Badge from '../components/common/Badges/Badges';
import './Notes.css';

const CATEGORIES = ['All', 'General', 'Work', 'Personal', 'Study', 'Ideas', 'Meetings', 'Tasks'];

export default function Notes() {
  const {
    activeNotes, stats, loading, createNote, updateNote,
    togglePin, archiveNote, trashNote
  } = useNotes();

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedTag, setSelectedTag] = useState(null);
  const [activeNoteId, setActiveNoteId] = useState(null);
  const [activeView, setActiveView] = useState('list'); // 'folders', 'list', 'editor'

  // Editor states
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');
  const [editCategory, setEditCategory] = useState('General');
  const [editColor, setEditColor] = useState('#ffffff');
  const [editTags, setEditTags] = useState([]);
  const [newTagInput, setNewTagInput] = useState('');
  const [saveStatus, setSaveStatus] = useState('Saved'); // Saved, Saving, Error
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResult, setAiResult] = useState('');

  // Find active note object
  const activeNote = useMemo(() => {
    return activeNotes.find(n => (n._id || n.id) === activeNoteId);
  }, [activeNotes, activeNoteId]);

  // Set active note to first one if none selected
  useEffect(() => {
    if (activeNotes.length > 0 && !activeNoteId) {
      setActiveNoteId(activeNotes[0]._id || activeNotes[0].id);
    }
  }, [activeNotes, activeNoteId]);

  // Sync editor with active note
  useEffect(() => {
    if (activeNote) {
      setEditTitle(activeNote.title);
      setEditContent(activeNote.content);
      setEditCategory(activeNote.category || 'General');
      setEditColor(activeNote.color || '#ffffff');
      setEditTags(activeNote.tags || []);
      setSaveStatus('Saved');
      setAiResult('');
    } else if (activeNotes.length > 0) {
      // If active note was deleted/archived, switch to another
      setActiveNoteId(activeNotes[0]._id || activeNotes[0].id);
    } else {
      setEditTitle('');
      setEditContent('');
      setEditCategory('General');
      setEditColor('#ffffff');
      setEditTags([]);
      setSaveStatus('No Note');
    }
  }, [activeNote, activeNotes]);

  // Extract all unique tags
  const allTags = useMemo(() => {
    const tagsSet = new Set();
    activeNotes.forEach(n => {
      if (n.tags && Array.isArray(n.tags)) {
        n.tags.forEach(t => tagsSet.add(t));
      }
    });
    return Array.from(tagsSet);
  }, [activeNotes]);

  const filteredNotes = useMemo(() => {
    return activeNotes.filter(n => {
      const title = n.title || '';
      const content = n.content || '';
      const matchesSearch =
        title.toLowerCase().includes(search.toLowerCase()) ||
        content.toLowerCase().includes(search.toLowerCase());
      
      const matchesCategory = selectedCategory === 'All' || n.category === selectedCategory;
      const matchesTag = !selectedTag || (n.tags && n.tags.includes(selectedTag));

      return matchesSearch && matchesCategory && matchesTag;
    });
  }, [activeNotes, search, selectedCategory, selectedTag]);

  // Save changes to backend
  const handleSave = async () => {
    if (!activeNoteId) return;
    setSaveStatus('Saving');
    try {
      await updateNote(activeNoteId, {
        title: editTitle,
        content: editContent,
        category: editCategory,
        color: editColor,
        tags: editTags
      });
      setSaveStatus('Saved');
    } catch (err) {
      setSaveStatus('Error');
    }
  };

  // Add tag to note
  const handleAddTag = () => {
    const t = newTagInput.trim();
    if (t && !editTags.includes(t)) {
      setEditTags(prev => [...prev, t]);
    }
    setNewTagInput('');
  };

  // Remove tag from note
  const handleRemoveTag = (tagToRemove) => {
    setEditTags(prev => prev.filter(t => t !== tagToRemove));
  };

  // Create a brand new note
  const handleCreateNew = async () => {
    try {
      const note = await createNote({
        title: 'Untitled Note',
        content: 'Start writing...',
        category: selectedCategory !== 'All' ? selectedCategory : 'General',
        tags: selectedTag ? [selectedTag] : [],
        color: '#ffffff'
      });
      setActiveNoteId(note._id || note.id);
      setActiveView('editor');
    } catch (err) {
      console.error(err);
    }
  };

  // Run AI actions
  const runAIAction = async (actionType) => {
    if (!editContent) return;
    setAiLoading(true);
    setAiResult('');
    
    // Simulate AI delay and process actual note contents
    setTimeout(() => {
      let result = '';
      if (actionType === 'summarize') {
        result = `SUMMARY:\nThe note discusses "${editTitle || 'untitled topic'}". Key details: ${editContent.slice(0, 120)}...`;
      } else if (actionType === 'tasks') {
        const words = editContent.split(/\s+/);
        const actionItems = words.filter((w, i) => {
          const lower = w.toLowerCase();
          return ['todo', 'task', 'need', 'must', 'should', 'action', 'schedule'].includes(lower);
        });
        result = `EXTRACTED ACTION ITEMS:\n`;
        if (actionItems.length > 0) {
          result += `- [ ] Review items relating to: "${actionItems.slice(0, 3).join(', ')}"\n`;
        }
        result += `- [ ] Follow up on design points\n- [ ] Draft completion checklist`;
      } else if (actionType === 'tone') {
        result = `PROFESSIONAL REWRITE:\nDear Team,\n\nI wanted to align on the following points: ${editContent}\n\nBest regards,\nAlex`;
      }
      setAiResult(result);
      setAiLoading(false);
    }, 1500);
  };

  return (
    <div className={`notes-screen view-${activeView}`}>
      {/* Column 1: Folders / Categories */}
      <div className="notes-screen__sidebar glass">
        <div className="notes-screen__sidebar-header">
          <h3>Folders</h3>
          <button onClick={handleCreateNew} className="notes-screen__add-folder-btn" title="Create note">
            <LuPlus size={18} />
          </button>
        </div>

        <div className="notes-screen__list-group">
          <div className="notes-screen__list-label">Categories</div>
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => { setSelectedCategory(cat); setSelectedTag(null); setActiveView('list'); }}
              className={`notes-screen__sidebar-link ${selectedCategory === cat && !selectedTag ? 'is-active' : ''}`}
            >
              <LuFolder size={16} />
              <span>{cat}</span>
              <span className="notes-screen__sidebar-count">
                {cat === 'All' ? activeNotes.length : activeNotes.filter(n => n.category === cat).length}
              </span>
            </button>
          ))}
        </div>

        {allTags.length > 0 && (
          <div className="notes-screen__list-group">
            <div className="notes-screen__list-label">Tags</div>
            {allTags.map(tag => (
              <button
                key={tag}
                onClick={() => { setSelectedTag(selectedTag === tag ? null : tag); setActiveView('list'); }}
                className={`notes-screen__sidebar-link ${selectedTag === tag ? 'is-active' : ''}`}
              >
                <LuTag size={16} />
                <span>#{tag}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Column 2: Notes List */}
      <div className="notes-screen__notes-list glass-strong">
        <div className="notes-screen__search-wrap">
          <button 
            type="button" 
            className="notes-screen__mobile-back-btn" 
            onClick={() => setActiveView('folders')}
            title="Back to folders"
          >
            <LuFolder size={18} />
            <span>Folders</span>
          </button>
          
          <div className="notes-screen__search-field">
            <LuSearch size={16} className="notes-screen__search-icon" />
            <input
              type="text"
              placeholder="Search notes..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="notes-screen__search-input"
            />
          </div>
        </div>

        <div className="notes-screen__notes-items">
          {filteredNotes.length === 0 ? (
            <div className="notes-screen__empty-list">
              <p>No notes found</p>
            </div>
          ) : (
            filteredNotes.map(n => {
              const isSelected = (n._id || n.id) === activeNoteId;
              return (
                <button
                  key={n._id || n.id}
                  onClick={() => {
                    setActiveNoteId(n._id || n.id);
                    setActiveView('editor');
                  }}
                  className={`notes-screen__note-item ${isSelected ? 'is-selected' : ''}`}
                  style={{ '--border-accent': n.color && n.color !== '#ffffff' ? n.color : 'transparent' }}
                >
                  <div className="notes-screen__note-item-header">
                    {n.isPinned && <LuPin size={12} className="notes-screen__pin-indicator" />}
                    <h4 className="notes-screen__note-item-title">{n.title || 'Untitled Note'}</h4>
                  </div>
                  <p className="notes-screen__note-item-preview">
                    {n.content ? n.content.slice(0, 60) : 'No content'}...
                  </p>
                  <div className="notes-screen__note-item-footer">
                    <span>{new Date(n.updatedAt || n.createdAt).toLocaleDateString()}</span>
                    {n.category && <Badge variant="neutral">{n.category}</Badge>}
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Column 3: Rich Note Editor */}
      <div className="notes-screen__editor glass">
        {activeNote ? (
          <div className="notes-screen__editor-inner">
            {/* Editor Action Bar */}
            <div className="notes-screen__editor-bar">
              <button 
                type="button" 
                className="notes-screen__mobile-back-btn" 
                onClick={() => setActiveView('list')}
                title="Back to notes"
              >
                <LuAlignLeft size={18} />
                <span>Notes</span>
              </button>

              <div className="notes-screen__save-status">
                <span className={`notes-screen__save-dot is-${saveStatus.toLowerCase()}`} />
                <span>{saveStatus}</span>
              </div>
              <div className="notes-screen__editor-actions">
                <button
                  onClick={() => togglePin(activeNoteId)}
                  className={`notes-screen__icon-action ${activeNote.isPinned ? 'is-active' : ''}`}
                  title="Pin note"
                >
                  <LuPin size={16} />
                </button>
                <button
                  onClick={() => archiveNote(activeNoteId)}
                  className="notes-screen__icon-action"
                  title="Archive note"
                >
                  <LuArchive size={16} />
                </button>
                <button
                  onClick={() => trashNote(activeNoteId)}
                  className="notes-screen__icon-action is-danger"
                  title="Move to trash"
                >
                  <LuTrash2 size={16} />
                </button>
                <button
                  onClick={handleSave}
                  className="notes-screen__save-btn"
                  title="Save changes"
                >
                  <LuSave size={16} />
                  <span>Save</span>
                </button>
              </div>
            </div>

            {/* Note Fields */}
            <div className="notes-screen__editor-scroll">
              <input
                type="text"
                value={editTitle}
                onChange={e => { setEditTitle(e.target.value); setSaveStatus('Unsaved'); }}
                className="notes-screen__title-input"
                placeholder="Title"
              />

              <div className="notes-screen__meta-row">
                <div className="notes-screen__meta-field">
                  <span className="notes-screen__meta-label">Category</span>
                  <select
                    value={editCategory}
                    onChange={e => { setEditCategory(e.target.value); setSaveStatus('Unsaved'); }}
                    className="notes-screen__meta-select"
                  >
                    {CATEGORIES.filter(c => c !== 'All').map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div className="notes-screen__meta-field">
                  <span className="notes-screen__meta-label">Accent Color</span>
                  <div className="notes-screen__color-pickers">
                    {['#ffffff', '#fef3c7', '#dcfce7', '#dbeafe', '#ede9fe', '#fce7f3', '#ffedd5'].map(color => (
                      <button
                        key={color}
                        type="button"
                        onClick={() => { setEditColor(color); setSaveStatus('Unsaved'); }}
                        className={`notes-screen__color-swatch ${editColor === color ? 'is-active' : ''}`}
                        style={{ backgroundColor: color === '#ffffff' ? 'rgba(255,255,255,0.1)' : color }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <textarea
                value={editContent}
                onChange={e => { setEditContent(e.target.value); setSaveStatus('Unsaved'); }}
                className="notes-screen__content-input"
                placeholder="Start writing your thoughts here..."
              />

              {/* Tags Section */}
              <div className="notes-screen__tags-section">
                <div className="notes-screen__meta-label">Tags</div>
                <div className="notes-screen__tags-list">
                  {editTags.map(tag => (
                    <span key={tag} className="notes-screen__tag-pill">
                      #{tag}
                      <button onClick={() => { handleRemoveTag(tag); setSaveStatus('Unsaved'); }}>×</button>
                    </span>
                  ))}
                  <div className="notes-screen__tag-input-wrap">
                    <input
                      type="text"
                      placeholder="Add tag..."
                      value={newTagInput}
                      onChange={e => setNewTagInput(e.target.value)}
                      onKeyDown={e => { if (e.key === 'Enter') { handleAddTag(); setSaveStatus('Unsaved'); } }}
                      className="notes-screen__tag-input"
                    />
                    <button onClick={() => { handleAddTag(); setSaveStatus('Unsaved'); }}>+</button>
                  </div>
                </div>
              </div>

              {/* AI Copilot Card */}
              <div className="notes-screen__ai-copilot">
                <div className="notes-screen__ai-header">
                  <div className="notes-screen__ai-title">
                    <LuSparkles size={16} />
                    <span>AI Copilot</span>
                  </div>
                  <div className="notes-screen__ai-buttons">
                    <button onClick={() => runAIAction('summarize')} disabled={aiLoading}>
                      Summarize
                    </button>
                    <button onClick={() => runAIAction('tasks')} disabled={aiLoading}>
                      Extract Tasks
                    </button>
                    <button onClick={() => runAIAction('tone')} disabled={aiLoading}>
                      Professional Tone
                    </button>
                  </div>
                </div>

                <AnimatePresence>
                  {(aiLoading || aiResult) && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="notes-screen__ai-body"
                    >
                      {aiLoading ? (
                        <div className="notes-screen__ai-loading">
                          <LuRefreshCw size={16} className="notes-screen__spinner" />
                          <span>AI is analyzing your note...</span>
                        </div>
                      ) : (
                        <div className="notes-screen__ai-result">
                          <pre>{aiResult}</pre>
                          <button
                            onClick={() => {
                              setEditContent(prev => `${prev}\n\n${aiResult}`);
                              setSaveStatus('Unsaved');
                              setAiResult('');
                            }}
                            className="notes-screen__ai-insert-btn"
                          >
                            Insert at end
                            <LuArrowRight size={14} />
                          </button>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        ) : (
          <div className="notes-screen__no-active">
            <LuBookmark size={48} />
            <h4>No note selected</h4>
            <p>Select a note from the list, or create a brand new one to get started.</p>
            <button onClick={handleCreateNew} className="notes-screen__create-btn">
              Create New Note
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
