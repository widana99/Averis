import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AuthModal } from './components/AuthModal';

import { HomePage } from './pages/HomePage';
import { SimulatorHubPage } from './pages/SimulatorHubPage';
import { SimulatorDetailPage } from './pages/SimulatorDetailPage';
import { ArticlesPage } from './pages/ArticlesPage';
import { MethodologyPage } from './pages/MethodologyPage';
import { DashboardPage } from './pages/DashboardPage';
import { ComparePage } from './pages/ComparePage';
import { supabase, fetchSavedRunsFromCloud, saveRunToCloud, deleteRunFromCloud } from './lib/supabaseClient';

export interface SavedRun {
  id?: string;
  simulatorId: string;
  title: string;
  date: string;
  summary: string;
  recommendation: string;
  payload: any;
}

export function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [user, setUser] = useState<{ name: string; email: string; id?: string } | null>(() => {
    const savedUser = localStorage.getItem('averis_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [savedRuns, setSavedRuns] = useState<SavedRun[]>(() => {
    const runs = localStorage.getItem('averis_saved_runs');
    return runs ? JSON.parse(runs) : [];
  });

  useEffect(() => {
    localStorage.setItem('averis_saved_runs', JSON.stringify(savedRuns));
  }, [savedRuns]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('averis_user', JSON.stringify(user));
    }
  }, [user]);

  // Supabase Auth State Sync Listener
  useEffect(() => {
    if (!supabase) return;

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        const u = {
          id: session.user.id,
          email: session.user.email || '',
          name: session.user.user_metadata?.full_name || session.user.email?.split('@')[0] || 'User'
        };
        setUser(u);
        fetchSavedRunsFromCloud(session.user.id).then(cloudRuns => {
          if (cloudRuns && cloudRuns.length > 0) {
            setSavedRuns(cloudRuns);
          }
        });
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        const u = {
          id: session.user.id,
          email: session.user.email || '',
          name: session.user.user_metadata?.full_name || session.user.email?.split('@')[0] || 'User'
        };
        setUser(u);
        fetchSavedRunsFromCloud(session.user.id).then(cloudRuns => {
          if (cloudRuns && cloudRuns.length > 0) {
            setSavedRuns(cloudRuns);
          }
        });
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleSaveRun = async (newRun: SavedRun) => {
    setSavedRuns(prev => [newRun, ...prev]);

    if (user?.id) {
      const inserted = await saveRunToCloud(user.id, newRun);
      if (inserted) {
        newRun.id = inserted.id;
      }
    }
  };

  const handleClearRun = async (index: number) => {
    const targetRun = savedRuns[index];
    setSavedRuns(prev => prev.filter((_, i) => i !== index));

    if (targetRun?.id && user?.id) {
      await deleteRunFromCloud(targetRun.id);
    }
  };

  const handleOpenRun = (simulatorId: string, _payload: any) => {
    setActiveTab(simulatorId);
  };

  const renderActiveTabContent = () => {
    if (activeTab.startsWith('simulator-')) {
      return (
        <SimulatorDetailPage
          simulatorId={activeTab}
          setActiveTab={setActiveTab}
          onSaveRun={handleSaveRun}
        />
      );
    }

    switch (activeTab) {
      case 'hub':
        return <SimulatorHubPage setActiveTab={setActiveTab} />;
      case 'compare':
        return (
          <ComparePage
            savedRuns={savedRuns}
            setActiveTab={setActiveTab}
            onClearRun={handleClearRun}
          />
        );
      case 'articles':
        return <ArticlesPage setActiveTab={setActiveTab} />;
      case 'methodology':
        return <MethodologyPage />;
      case 'dashboard':
        return (
          <DashboardPage
            savedRuns={savedRuns}
            onOpenRun={handleOpenRun}
            onClearRun={handleClearRun}
            setActiveTab={setActiveTab}
            user={user}
            openAuthModal={() => setIsAuthModalOpen(true)}
          />
        );
      case 'home':
      default:
        return <HomePage setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        openAuthModal={() => setIsAuthModalOpen(true)}
        savedRunsCount={savedRuns.length}
      />

      <main className="container" style={{ flex: 1, paddingBottom: '3rem' }}>
        {renderActiveTabContent()}
      </main>

      <Footer setActiveTab={setActiveTab} />

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLoginSuccess={(loggedInUser) => setUser(loggedInUser)}
      />
    </div>
  );
}

export default App;
