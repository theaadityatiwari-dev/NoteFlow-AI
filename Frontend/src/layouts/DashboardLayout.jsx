import { useCallback, useEffect, useState } from 'react';
import { useOutlet, useLocation } from 'react-router-dom';
import Sidebar from '../components/layout/Sidebar/Sidebar';
import Navbar from '../components/layout/Sidebar/Navbar/Navbar';
import FloatingActionButton from '../components/common/FloatingActionButton/FloatingActionButton';
import PageTransition from '../components/animations/PageTransition/PageTransition';
import NoteModal from '../components/Modal/NoteModal';
import './DashboardLayout.css';

const COLLAPSE_STORAGE_KEY = 'noteflow-sidebar-collapsed';

export default function DashboardLayout() {
  const location = useLocation();
  const outlet = useOutlet();
  const [isCollapsed, setIsCollapsed] = useState(() => localStorage.getItem(COLLAPSE_STORAGE_KEY) === 'true');
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [noteModalOpen, setNoteModalOpen] = useState(false);

  const toggleCollapse = useCallback(() => {
    setIsCollapsed((prev) => {
      const next = !prev;
      localStorage.setItem(COLLAPSE_STORAGE_KEY, String(next));
      return next;
    });
  }, []);

  const toggleMobile = useCallback(() => setIsMobileOpen((prev) => !prev), []);
  const closeMobile = useCallback(() => setIsMobileOpen(false), []);

  useEffect(() => { closeMobile(); }, [location.pathname, closeMobile]);

  return (
    <div className={`dashboard-layout${isCollapsed ? ' is-collapsed' : ''}`}>
      <Sidebar
        isCollapsed={isCollapsed}
        onToggleCollapse={toggleCollapse}
        isMobileOpen={isMobileOpen}
        onCloseMobile={closeMobile}
      />

      {isMobileOpen && <div className="dashboard-layout__scrim" onClick={closeMobile} aria-hidden="true" />}

      <div className="dashboard-layout__body">
        <Navbar onToggleSidebarMobile={toggleMobile} />
        <main className="dashboard-layout__main">
          <PageTransition locationKey={location.pathname}>
            {outlet}
          </PageTransition>
        </main>
      </div>

      <FloatingActionButton onClick={() => setNoteModalOpen(true)} />
      <NoteModal isOpen={noteModalOpen} onClose={() => setNoteModalOpen(false)} />
    </div>
  );
}