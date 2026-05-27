import React, { useState } from 'react';
import { Menu, Search, X, BookOpen, MapPin, Notebook, GraduationCap, Globe, Mail, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  onNavigate: (tab: 'home' | 'notices' | 'library' | 'map') => void;
  activeTab: 'home' | 'notices' | 'library' | 'map';
  onSearchQuery?: (query: string) => void;
}

export default function Header({ onNavigate, activeTab, onSearchQuery }: HeaderProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const quickLinks = [
    { name: '종합정보시스템', icon: Notebook, url: 'https://종합정보.cju.ac.kr' },
    { name: '포털시스템 (e-Portal)', icon: Globe, url: 'https://portal.cju.ac.kr' },
    { name: '사이버강의실 (LMS)', icon: GraduationCap, url: 'https://lms.cju.ac.kr' },
    { name: '전자출결 시스템', icon: BookOpen, url: 'https://attendance.cju.ac.kr' },
    { name: '중앙도서관 바로가기', icon: BookOpen, url: 'https://library.cju.ac.kr' },
    { name: '교내 웹메일', icon: Mail, url: 'https://webmail.cju.ac.kr' },
  ];

  const cjuContacts = [
    { title: '대표번호', value: '043-229-8114' },
    { title: '입학상담', value: '043-229-8030' },
    { title: '일반행정 및 학사지원', value: '043-229-8014' },
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearchQuery && searchQuery.trim()) {
      onSearchQuery(searchQuery);
      setIsSearchOpen(false);
    }
  };

  return (
    <>
      {/* TopAppBar */}
      <header className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 h-16 bg-white border-b border-black/10 transition-colors duration-200">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 hover:bg-[#F1F1F1] transition-colors duration-200 active:opacity-70 rounded-none cursor-pointer border border-transparent hover:border-black/10"
            id="sidebar-toggle"
          >
            <Menu className="w-5 h-5 text-[#1A1A1A]" />
          </button>
          <div 
            onClick={() => onNavigate('home')} 
            className="flex items-center gap-3 cursor-pointer active:opacity-85"
          >
            <h1 className="font-sans text-xl font-black tracking-tighter uppercase text-[#1A1A1A]">
              CJU<span className="text-[#FF4D00]">.</span>
            </h1>
            <span className="hidden sm:inline-block text-[10px] font-bold uppercase tracking-widest font-mono border border-black/10 px-2 py-0.5 bg-[#F1F1F1] text-[#1A1A1A] rounded-none">
              SMART PORTAL | 청주대학교
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={() => setIsSearchOpen(true)}
            className="p-2 hover:bg-[#F1F1F1] transition-colors duration-200 active:opacity-70 rounded-none cursor-pointer border border-transparent hover:border-black/10"
            id="search-toggle"
          >
            <Search className="w-5 h-5 text-[#1A1A1A]" />
          </button>
        </div>
      </header>

      {/* Global Sidebar Modal */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-black z-50 cursor-pointer"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3, ease: 'easeOut' }}
              className="fixed top-0 left-0 bottom-0 w-80 bg-white z-50 flex flex-col overflow-hidden text-[#1A1A1A] border-r border-black/10"
            >
              {/* Sidebar Header */}
              <div className="p-6 bg-black text-white flex justify-between items-center">
                <div>
                  <h3 className="text-sm font-bold tracking-[0.2em] uppercase font-mono">CJU SMART PORTAL</h3>
                  <p className="text-[10px] font-mono text-[#FF4D00] uppercase tracking-widest mt-1">VOL. 04 / SYSTEM ACTIVE</p>
                </div>
                <button 
                  onClick={() => setIsSidebarOpen(false)}
                  className="p-1.5 border border-white/20 hover:border-white transition-colors rounded-none"
                >
                  <X className="w-4 h-4 text-white" />
                </button>
              </div>

              {/* Sidebar Content */}
              <div className="flex-1 overflow-y-auto p-6 space-y-8 bg-[#F7F7F7]">
                <div>
                  <h4 className="text-[10px] font-mono font-bold text-black/40 uppercase tracking-[0.2em] mb-4">01 — QUICK MENU</h4>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => {
                        onNavigate('home');
                        setIsSidebarOpen(false);
                      }}
                      className={`p-3 rounded-none flex items-center justify-center border text-center transition-all font-mono text-[11px] uppercase tracking-wider font-bold ${
                        activeTab === 'home'
                          ? 'border-black bg-[#FF4D00] text-white'
                          : 'border-black/10 bg-white hover:bg-[#F1F1F1] text-[#1a1a1a]'
                      }`}
                    >
                      <span>HOME</span>
                    </button>
                    <button
                      onClick={() => {
                        onNavigate('notices');
                        setIsSidebarOpen(false);
                      }}
                      className={`p-3 rounded-none flex items-center justify-center border text-center transition-all font-mono text-[11px] uppercase tracking-wider font-bold ${
                        activeTab === 'notices'
                          ? 'border-black bg-[#FF4D00] text-white'
                          : 'border-black/10 bg-white hover:bg-[#F1F1F1] text-[#1a1a1a]'
                      }`}
                    >
                      <span>NOTICE</span>
                    </button>
                    <button
                      onClick={() => {
                        onNavigate('library');
                        setIsSidebarOpen(false);
                      }}
                      className={`p-3 rounded-none flex items-center justify-center border text-center transition-all font-mono text-[11px] uppercase tracking-wider font-bold ${
                        activeTab === 'library'
                          ? 'border-black bg-[#FF4D00] text-white'
                          : 'border-black/10 bg-white hover:bg-[#F1F1F1] text-[#1a1a1a]'
                      }`}
                    >
                      <span>LIBRARY</span>
                    </button>
                    <button
                      onClick={() => {
                        onNavigate('map');
                        setIsSidebarOpen(false);
                      }}
                      className={`p-3 rounded-none flex items-center justify-center border text-center transition-all font-mono text-[11px] uppercase tracking-wider font-bold ${
                        activeTab === 'map'
                          ? 'border-black bg-[#FF4D00] text-white'
                          : 'border-black/10 bg-white hover:bg-[#F1F1F1] text-[#1a1a1a]'
                      }`}
                    >
                      <span>CAMPUS MAP</span>
                    </button>
                  </div>
                </div>

                <div>
                  <h4 className="text-[10px] font-mono font-bold text-black/40 uppercase tracking-[0.2em] mb-4">02 — EXTERNAL LINKS</h4>
                  <div className="space-y-2">
                    {quickLinks.map((link) => {
                      const IconComp = link.icon;
                      return (
                        <a
                          key={link.name}
                          href="#link-redirect-simulation"
                          onClick={(e) => {
                            e.preventDefault();
                            alert(`[안내] '${link.name}' 사이트 연동 페이지로 이동을 시뮬레이션합니다.\n연결 주소: ${link.url}`);
                          }}
                          className="flex items-center gap-3 p-3 rounded-none border border-black/10 bg-white hover:bg-[#F1F1F1] transition-all group"
                        >
                          <div className="p-2 bg-[#F1F1F1] group-hover:bg-[#FF4D00]/10 text-black group-hover:text-[#FF4D00] transition-colors rounded-none">
                            <IconComp className="w-3.5 h-3.5" />
                          </div>
                          <span className="text-xs font-bold text-[#1A1A1A] tracking-wide">{link.name}</span>
                        </a>
                      );
                    })}
                  </div>
                </div>

                <div className="border-t border-black/10 pt-6">
                  <h4 className="text-[10px] font-mono font-bold text-black/40 uppercase tracking-[0.2em] mb-4">03 — CONTACT SUPPORT</h4>
                  <div className="bg-[#F1F1F1] p-4 rounded-none space-y-3 border border-black/5">
                    {cjuContacts.map((contact) => (
                      <div key={contact.title} className="flex justify-between items-center text-[11px]">
                        <span className="text-black/60 font-medium">{contact.title}</span>
                        <a href={`tel:${contact.value}`} className="text-black font-bold font-mono hover:text-[#FF4D00] transition-colors flex items-center gap-1">
                          <Phone className="w-3 h-3" /> {contact.value}
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sidebar Footer */}
              <div className="bg-white p-5 text-center border-t border-black/10">
                <p className="text-[9px] font-mono text-black/50 tracking-widest uppercase">© CHEONGJU UNIVERSITY.</p>
                <div className="flex justify-center items-center gap-1.5 mt-1">
                  <span className="w-1.5 h-1.5 bg-[#FF4D00] rounded-full inline-block"></span>
                  <span className="text-[8px] font-mono text-[#FF4D00] tracking-widest uppercase">SYSTEM ONLINE</span>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Global Search Dialog overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-[100] p-6 flex flex-col justify-start pt-24"
          >
            <div className="w-full max-w-lg mx-auto flex flex-col gap-8">
              <div className="flex justify-between items-center border-b border-white/10 pb-4">
                <span className="text-white text-xs font-mono font-bold tracking-[0.2em] uppercase">INTEGRATED PORTAL SEARCH</span>
                <button 
                  onClick={() => setIsSearchOpen(false)}
                  className="p-1.5 border border-white/20 hover:border-white text-white rounded-none transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSearchSubmit} className="relative">
                <input
                  type="text"
                  placeholder="공지사항, 단과대학, 또는 도서명을 입력하세요"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-5 py-4 pl-12 bg-white text-[#1A1A1A] rounded-none font-sans text-sm focus:outline-none border border-transparent focus:border-[#FF4D00]"
                  autoFocus
                />
                <Search className="w-4 h-4 text-black/40 absolute left-4 top-1/2 -translate-y-1/2" />
                <button
                  type="submit"
                  className="absolute right-3 top-1/2 -translate-y-1/2 bg-black text-white px-4 py-1.5 rounded-none text-xs font-bold uppercase tracking-wider font-mono cursor-pointer hover:bg-[#FF4D00] transition-colors"
                >
                  SEARCH
                </button>
              </form>

              <div className="text-white/75 text-xs">
                <p className="font-mono text-[10px] tracking-widest uppercase text-white/50 mb-3">🔥 TRADING KEYWORDS</p>
                <div className="flex flex-wrap gap-1.5">
                  {['수강신청', '국가장학금', '도서관 대출', '축제 라인업', '캠퍼스 투어', '컴퓨터공학과'].map((keyword) => (
                    <button
                      key={keyword}
                      type="button"
                      onClick={() => {
                        setSearchQuery(keyword);
                        if (onSearchQuery) {
                          onSearchQuery(keyword);
                          setIsSearchOpen(false);
                        }
                      }}
                      className="px-3 py-1.5 border border-white/10 hover:border-white/40 bg-white/5 hover:bg-white/10 transition-all text-white text-xs rounded-none cursor-pointer"
                    >
                      {keyword}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
