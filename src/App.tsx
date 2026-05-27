import { useState } from 'react';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import Home from './components/Home';
import Notices from './components/Notices';
import Library from './components/Library';
import CampusMap from './components/Map';
import { Notice } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'notices' | 'library' | 'map'>('home');
  const [globalSearchQuery, setGlobalSearchQuery] = useState('');
  const [selectedNotice, setSelectedNotice] = useState<Notice | null>(null);

  const handleSelectNoticeFromHome = (notice: Notice) => {
    setSelectedNotice(notice);
    setActiveTab('notices');
  };

  const handleGlobalSearch = (query: string) => {
    setGlobalSearchQuery(query);
    setActiveTab('notices');
  };

  const handleClearSelectedNotice = () => {
    setSelectedNotice(null);
  };

  const handleTabChange = (tab: 'home' | 'notices' | 'library' | 'map') => {
    setActiveTab(tab);
    // Reset query and deep links when manually switching tabs
    if (tab !== 'notices') {
      setGlobalSearchQuery('');
      setSelectedNotice(null);
    }
  };

  const renderActiveScreen = () => {
    switch (activeTab) {
      case 'home':
        return (
          <Home 
            onNavigateTab={handleTabChange} 
            onSelectNotice={handleSelectNoticeFromHome} 
          />
        );
      case 'notices':
        return (
          <Notices 
            initialSearchQuery={globalSearchQuery}
            selectedNoticeFromHome={selectedNotice}
            onClearSelectedNoticeFromHome={handleClearSelectedNotice}
          />
        );
      case 'library':
        return <Library />;
      case 'map':
        return <CampusMap />;
      default:
        return <Home onNavigateTab={handleTabChange} onSelectNotice={handleSelectNoticeFromHome} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#1A1A1A] font-sans antialiased flex flex-col selection:bg-[#FF4D00] selection:text-white">
      {/* Universal Top Bar */}
      <Header 
        onNavigate={handleTabChange} 
        activeTab={activeTab} 
        onSearchQuery={handleGlobalSearch}
      />

      {/* Main Responsive Content Stage */}
      <main className="flex-1 pt-16 pb-20 overflow-y-auto">
        {renderActiveScreen()}
      </main>

      {/* Sticky Bottom Nav Bar */}
      <BottomNav 
        activeTab={activeTab} 
        onChangeTab={handleTabChange} 
      />
    </div>
  );
}
