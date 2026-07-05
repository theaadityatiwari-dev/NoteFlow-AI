import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LuSend, LuSparkles, LuBrain, LuPlus, LuFileText, LuUser, LuBot } from 'react-icons/lu';
import { useNotes } from '../hooks/useNotes';
import './Assistant.css';

const INITIAL_MESSAGES = [
  {
    id: 'm1',
    sender: 'bot',
    text: 'Hello! I am your NoteFlow AI Copilot. I can search through your notes, summarize them, extract tasks, or help you draft new ones. What would you like to do today?',
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }
];

export default function Assistant() {
  const { activeNotes, createNote } = useNotes();
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = (e) => {
    e.preventDefault();
    const query = input.trim();
    if (!query) return;

    // Add user message
    const userMsg = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate AI response based on notes content
    setTimeout(() => {
      let botResponse = '';
      const lowerQuery = query.toLowerCase();

      if (lowerQuery.includes('notes') || lowerQuery.includes('what do i have') || lowerQuery.includes('list')) {
        if (activeNotes.length === 0) {
          botResponse = "You don't have any notes saved yet! Create some notes on the Dashboard or Notes page first.";
        } else {
          botResponse = `You currently have ${activeNotes.length} active notes. Here are some of them:\n\n` +
            activeNotes.map((n, i) => `${i + 1}. **${n.title || 'Untitled'}** (Category: ${n.category || 'General'})`).join('\n') +
            `\n\nWould you like me to summarize any specific note?`;
        }
      } else if (lowerQuery.includes('summarize') || lowerQuery.includes('summary')) {
        // Find if user mentioned a note title
        const matchedNote = activeNotes.find(n => 
          lowerQuery.includes(n.title.toLowerCase()) || 
          n.title.toLowerCase().split(' ').some(w => w.length > 3 && lowerQuery.includes(w))
        );

        if (matchedNote) {
          botResponse = `Here is a summary of your note "**${matchedNote.title}**":\n\n` +
            `*Category*: ${matchedNote.category || 'General'}\n` +
            `*Key details*: ${matchedNote.content.slice(0, 160)}...\n\n` +
            `*Generated Summary*: The note discusses planning details, goals, and follow-ups. Let me know if you want me to expand this.`;
        } else {
          if (activeNotes.length > 0) {
            const sample = activeNotes[0];
            botResponse = `Which note would you like to summarize? For example, I could summarize "**${sample.title}**" for you. Just type "summarize ${sample.title}".`;
          } else {
            botResponse = "No notes found to summarize. Please create a note first!";
          }
        }
      } else if (lowerQuery.includes('create') || lowerQuery.includes('draft') || lowerQuery.includes('write')) {
        // AI note creation prompt
        const matchTitle = query.match(/(?:note titled|note named|about)\s+"?([^"]+)"?/i);
        const title = matchTitle ? matchTitle[1] : 'AI Drafted Idea';
        
        botResponse = `I've drafted a new note for you titled "**${title}**"! I populated it with draft details about your request. You can find it on your notes dashboard.`;
        
        // Actually create it in backend
        createNote({
          title,
          content: `AI Draft:\n\nThis note was automatically created based on your assistant query: "${query}".\n\nDraft points:\n- Brainstorm details\n- Next steps\n- Action items`,
          category: 'Ideas',
          tags: ['ai-drafted'],
          color: '#ede9fe'
        }).catch(err => console.error("Error drafting note:", err));

      } else {
        botResponse = "I've analyzed your query. To help you best, here are a few things I can do:\n\n" +
          "1. Ask **\"what notes do I have?\"** to see your list\n" +
          "2. Ask **\"summarize [note title]\"** to summarize a specific note\n" +
          "3. Ask **\"create note about [topic]\"** to instantly draft a new note";
      }

      const botMsg = {
        id: `b-${Date.now()}`,
        sender: 'bot',
        text: botResponse,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 1800);
  };

  return (
    <div className="assistant-screen">
      {/* Header Info */}
      <div className="assistant-screen__header glass">
        <div className="assistant-screen__brand">
          <LuBrain size={24} className="assistant-screen__icon" />
          <div>
            <h3>AI Copilot</h3>
            <p>Powered by NoteFlow Intelligence</p>
          </div>
        </div>
        <div className="assistant-screen__stats">
          <span>Active Context: {activeNotes.length} notes</span>
        </div>
      </div>

      {/* Chat Messages container */}
      <div className="assistant-screen__chat glass-strong">
        <div className="assistant-screen__messages">
          {messages.map((m) => (
            <div key={m.id} className={`assistant-message is-${m.sender}`}>
              <div className="assistant-message__avatar">
                {m.sender === 'user' ? <LuUser size={14} /> : <LuBot size={14} />}
              </div>
              <div className="assistant-message__bubble">
                <p>{m.text}</p>
                <span className="assistant-message__time">{m.timestamp}</span>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="assistant-message is-bot">
              <div className="assistant-message__avatar">
                <LuBot size={14} />
              </div>
              <div className="assistant-message__bubble is-loading">
                <div className="typing-indicator">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </div>
          )}
          <div ref={scrollRef} />
        </div>

        {/* Suggestion tags */}
        <div className="assistant-screen__suggestions">
          <button onClick={() => setInput('What notes do I have?')}>
            <LuFileText size={12} />
            List my notes
          </button>
          {activeNotes.length > 0 && (
            <button onClick={() => setInput(`Summarize "${activeNotes[0].title}"`)}>
              <LuSparkles size={12} />
              Summarize first note
            </button>
          )}
          <button onClick={() => setInput('Create a note about Project Goals')}>
            <LuPlus size={12} />
            Draft new note
          </button>
        </div>

        {/* Chat input form */}
        <form onSubmit={handleSend} className="assistant-screen__input-form">
          <input
            type="text"
            placeholder="Ask your assistant anything about your notes..."
            value={input}
            onChange={e => setInput(e.target.value)}
            className="assistant-screen__input"
          />
          <button type="submit" className="assistant-screen__send-btn" disabled={!input.trim()}>
            <LuSend size={16} />
          </button>
        </form>
      </div>
    </div>
  );
}
