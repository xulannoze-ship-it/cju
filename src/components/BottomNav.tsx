import { Home, FileText, BookOpen, Map } from 'lucide-react';

interface BottomNavProps {
  activeTab: 'home' | 'notices' | 'library' | 'map';
  onChangeTab: (tab: 'home' | 'notices' | 'library' | 'map') => void;
}

export default function BottomNav({ activeTab, onChangeTab }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white py-2.5 border-t border-black/10 flex justify-around items-center">
      <button 
        onClick={() => onChangeTab('home')}
        className={`flex flex-col items-center justify-center py-1 flex-1 transition-all duration-150 cursor-pointer relative ${
          activeTab === 'home' 
            ? 'text-[#FF4D00] font-bold' 
            : 'text-[#1A1A1A]/60 hover:text-black'
        }`}
        id="nav-home"
      >
        {activeTab === 'home' && (
          <span className="absolute top-[-10px] left-1/4 right-1/4 h-[2px] bg-[#FF4D00]" />
        )}
        <Home className="w-4.5 h-4.5" />
        <span className="text-[9px] font-mono uppercase tracking-[0.15em] mt-1.5 font-bold">HOME</span>
      </button>

      <button 
        onClick={() => onChangeTab('notices')}
        className={`flex flex-col items-center justify-center py-1 flex-1 transition-all duration-150 cursor-pointer relative ${
          activeTab === 'notices' 
            ? 'text-[#FF4D00] font-bold' 
            : 'text-[#1A1A1A]/60 hover:text-black'
        }`}
        id="nav-notices"
      >
        {activeTab === 'notices' && (
          <span className="absolute top-[-10px] left-1/4 right-1/4 h-[2px] bg-[#FF4D00]" />
        )}
        <FileText className="w-4.5 h-4.5" />
        <span className="text-[9px] font-mono uppercase tracking-[0.15em] mt-1.5 font-bold">NOTICE</span>
      </button>

      <button 
        onClick={() => onChangeTab('library')}
        className={`flex flex-col items-center justify-center py-1 flex-1 transition-all duration-150 cursor-pointer relative ${
          activeTab === 'library' 
            ? 'text-[#FF4D00] font-bold' 
            : 'text-[#1A1A1A]/60 hover:text-black'
        }`}
        id="nav-library"
      >
        {activeTab === 'library' && (
          <span className="absolute top-[-10px] left-1/4 right-1/4 h-[2px] bg-[#FF4D00]" />
        )}
        <BookOpen className="w-4.5 h-4.5" />
        <span className="text-[9px] font-mono uppercase tracking-[0.15em] mt-1.5 font-bold">LIBRARY</span>
      </button>

      <button 
        onClick={() => onChangeTab('map')}
        className={`flex flex-col items-center justify-center py-1 flex-1 transition-all duration-150 cursor-pointer relative ${
          activeTab === 'map' 
            ? 'text-[#FF4D00] font-bold' 
            : 'text-[#1A1A1A]/60 hover:text-black'
        }`}
        id="nav-map"
      >
        {activeTab === 'map' && (
          <span className="absolute top-[-10px] left-1/4 right-1/4 h-[2px] bg-[#FF4D00]" />
        )}
        <Map className="w-4.5 h-4.5" />
        <span className="text-[9px] font-mono uppercase tracking-[0.15em] mt-1.5 font-bold">MAP</span>
      </button>
    </nav>
  );
}
