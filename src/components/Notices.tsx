import React, { useState, useMemo, MouseEvent } from 'react';
import { NOTICES } from '../data';
import { Notice, NoticeCategory } from '../types';
import { Search, Volume2, Eye, Calendar, User, Bookmark, X, Share2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NoticesProps {
  initialSearchQuery?: string;
  selectedNoticeFromHome?: Notice | null;
  onClearSelectedNoticeFromHome?: () => void;
}

export default function Notices({ initialSearchQuery = '', selectedNoticeFromHome, onClearSelectedNoticeFromHome }: NoticesProps) {
  const [activeCategory, setActiveCategory] = useState<NoticeCategory>('전체');
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);
  const [selectedNotice, setSelectedNotice] = useState<Notice | null>(selectedNoticeFromHome || null);
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [onlyBookmarks, setOnlyBookmarks] = useState(false);

  // Sync notice selection from home if any
  useMemo(() => {
    if (selectedNoticeFromHome) {
      setSelectedNotice(selectedNoticeFromHome);
      if (onClearSelectedNoticeFromHome) {
        onClearSelectedNoticeFromHome();
      }
    }
  }, [selectedNoticeFromHome, onClearSelectedNoticeFromHome]);

  const categories: NoticeCategory[] = ['전체', '학사', '장학', '일반', '행사'];

  const getNoticeRefIdx = (id: string) => {
    const idx = NOTICES.findIndex((n) => n.id === id);
    return idx >= 0 ? `REF-${String(idx + 1).padStart(3, '0')}` : 'REF-999';
  };

  const handleToggleBookmark = (id: string, e?: MouseEvent) => {
    if (e) e.stopPropagation();
    setBookmarks((prev) => 
      prev.includes(id) ? prev.filter((bId) => bId !== id) : [...prev, id]
    );
  };

  const handleShareNotice = (notice: Notice, e: MouseEvent) => {
    e.stopPropagation();
    if (navigator.share) {
      navigator.share({
        title: `[CJU공지] ${notice.title}`,
        text: notice.content.substring(0, 50),
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(`[CJU공지 - ${notice.category}] ${notice.title}\n\n${notice.content}`);
      alert('공지사항 내용이 클립보드에 복사되었습니다.');
    }
  };

  // Filter notices
  const filteredNotices = useMemo(() => {
    return NOTICES.filter((notice) => {
      const matchesCategory = activeCategory === '전체' || notice.category === activeCategory;
      const cleanQuery = searchQuery.trim().toLowerCase();
      const matchesSearch = 
        cleanQuery === '' || 
        notice.title.toLowerCase().includes(cleanQuery) || 
        notice.content.toLowerCase().includes(cleanQuery) ||
        notice.author.toLowerCase().includes(cleanQuery);

      const matchesBookmark = !onlyBookmarks || bookmarks.includes(notice.id);
      return matchesCategory && matchesSearch && matchesBookmark;
    });
  }, [activeCategory, searchQuery, bookmarks, onlyBookmarks]);

  const sortedNotices = useMemo(() => {
    return [...filteredNotices].sort((a, b) => {
      if (a.important && !b.important) return -1;
      if (!a.important && b.important) return 1;
      return 0;
    });
  }, [filteredNotices]);

  return (
    <div className="px-6 py-10 pb-28 max-w-3xl mx-auto animate-fade-in bg-geom-bg text-geom-text">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4 border-b border-black/10 pb-6 mb-8">
        <div>
          <h2 className="text-[12px] uppercase tracking-[0.2em] font-mono font-bold text-[#FF4D00]">02 — NOTICE PLATFORM</h2>
          <h1 className="text-3xl font-light text-black tracking-tight leading-tight mt-1">
            청주대학교 <span className="font-bold italic">공지사항.</span>
          </h1>
        </div>
        
        {/* Toggle Bookmark button */}
        <button
          onClick={() => setOnlyBookmarks(!onlyBookmarks)}
          className={`flex items-center gap-1.5 px-4 py-1.5 border font-mono text-[10px] font-bold uppercase tracking-widest rounded-none transition-all cursor-pointer ${
            onlyBookmarks 
              ? 'bg-[#FF4D00] text-white border-transparent' 
              : 'bg-white hover:bg-[#F1F1F1] text-black border-black/15'
          }`}
        >
          <Bookmark className={`w-3 h-3 ${onlyBookmarks ? 'fill-current' : ''}`} />
          {onlyBookmarks ? 'BOOKMARKED / 저장됨' : 'WATCHLIST / 보관함'}
          {bookmarks.length > 0 && !onlyBookmarks && (
            <span className="ml-1 bg-black text-white text-[9px] px-1 font-mono">
              {bookmarks.length}
            </span>
          )}
        </button>
      </div>

      {/* Search Input Bar */}
      <div className="relative mb-6">
        <input
          type="text"
          placeholder="검색어를 입력하고 지식의 인덱스를 조회하십시오"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-4 py-3 pl-11 bg-white text-xs rounded-none border border-black/15 focus:outline-none focus:border-[#FF4D00] focus:ring-0 transition-all font-mono text-black"
        />
        <Search className="w-3.5 h-3.5 text-black/40 absolute left-4 top-1/2 -translate-y-1/2" />
        {searchQuery && (
          <button 
            type="button" 
            onClick={() => setSearchQuery('')}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-black/40 hover:text-black cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-1.5 mb-8">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => {
              setActiveCategory(category);
              setOnlyBookmarks(false);
            }}
            className={`px-4 py-2 text-[10px] font-mono font-bold uppercase tracking-widest border transition-all cursor-pointer rounded-none ${
              activeCategory === category && !onlyBookmarks
                ? 'bg-black text-white border-black'
                : 'bg-white text-black/60 border-black/10 hover:border-black/35 hover:text-black'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Main List */}
      <div className="space-y-4">
        {sortedNotices.length > 0 ? (
          sortedNotices.map((notice) => (
            <div
              key={notice.id}
              onClick={() => setSelectedNotice(notice)}
              className={`p-6 rounded-none bg-white border transition-all duration-100 cursor-pointer hover:border-[#FF4D00] flex flex-col justify-between ${
                notice.important 
                  ? 'border-l-4 border-l-[#FF4D00] border-black/10 bg-amber-50/5' 
                  : 'border-black/10'
              }`}
            >
              {/* Card Badge and top items */}
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-semibold font-mono uppercase tracking-widest border border-black/10 bg-[#F1F1F1] px-2 py-0.5 text-black">
                    {notice.category}
                  </span>
                  {notice.important && (
                    <span className="bg-[#FF4D00] text-white text-[9px] font-mono font-bold px-2 py-0.5 flex items-center gap-1">
                      <Volume2 className="w-2.5 h-2.5" /> IMPORTANT
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-black/30 mr-1">{getNoticeRefIdx(notice.id)}</span>
                  <button
                    onClick={(e) => handleToggleBookmark(notice.id, e)}
                    className="p-1 text-black/40 hover:text-[#FF4D00] transition-colors cursor-pointer"
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${bookmarks.includes(notice.id) ? 'text-[#FF4D00] fill-current' : ''}`} />
                  </button>
                  <button
                    onClick={(e) => handleShareNotice(notice, e)}
                    className="p-1 text-black/40 hover:text-black transition-colors cursor-pointer"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Title & snippet */}
              <h3 className="text-sm font-bold text-black tracking-tight leading-snug line-clamp-1 mb-2 hover:text-[#FF4D00] transition-colors">
                {notice.title}
              </h3>
              
              <p className="text-xs text-black/60 line-clamp-2 leading-relaxed mb-4 select-none">
                {notice.content}
              </p>

              {/* Metadata */}
              <div className="border-t border-black/5 pt-3 flex items-center justify-between text-[10px] font-mono text-black/40">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1">
                    <User className="w-3 h-3" /> {notice.author}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> {notice.date}
                  </span>
                </div>
                <span className="flex items-center gap-1">
                  <Eye className="w-3 h-3" /> {notice.views} VIEWS
                </span>
              </div>
            </div>
          ))
        ) : (
          <div className="bg-white rounded-none py-14 px-6 border border-dashed border-black/10 text-center">
            <Volume2 className="w-6 h-6 text-black/20 mx-auto mb-3" />
            <p className="text-xs font-mono text-black/50 leading-relaxed uppercase tracking-wider">
              {onlyBookmarks 
                ? 'NO RECORDING / 북마크가 비어 있습니다.\n관악 포털에서 주요 정보의 보관 상태를 모니터링하세요.'
                : 'NO VALUE FOUND / 알림 사항이 없습니다.\n카테고리 설정을 변경해 다른 색인을 조회하십시오.'}
            </p>
          </div>
        )}
      </div>

      {/* Notice Detail Overlay Modal */}
      <AnimatePresence>
        {selectedNotice && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedNotice(null)}
              className="fixed inset-0 bg-black z-50 cursor-pointer"
            />
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              className="fixed inset-x-4 top-[12%] bottom-[12%] max-w-2xl md:mx-auto bg-white rounded-none z-50 flex flex-col border border-black/20 shadow-2xl"
            >
              {/* Detail Header */}
              <div className="p-5 border-b border-black/10 flex justify-between items-center bg-black text-white">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold font-mono tracking-widest uppercase border border-white/20 bg-[#FF4D00] px-2.5 py-0.5 text-white">
                    {selectedNotice.category}
                  </span>
                  {selectedNotice.important && (
                    <span className="bg-black text-white border border-white/20 text-[10px] font-mono tracking-widest font-bold px-2 py-0.5 flex items-center gap-1">
                      IMPORTANT_ANNOUNCEMENT
                    </span>
                  )}
                </div>
                <button 
                  onClick={() => setSelectedNotice(null)}
                  className="p-1.5 hover:bg-white/10 text-white rounded-none border border-white/10 cursor-pointer transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Detail Content */}
              <div className="flex-1 overflow-y-auto p-6 space-y-5 bg-[#F7F7F7]">
                <div className="bg-white p-6 border border-black/10">
                  <h1 className="text-lg font-bold text-black tracking-tight leading-snug">
                    {selectedNotice.title}
                  </h1>

                  <div className="mt-4 pt-4 border-t border-black/5 flex flex-wrap gap-y-2 items-center justify-between text-[11px] font-mono text-black/50">
                    <div className="flex gap-4">
                      <span className="flex items-center gap-1"><User className="w-3.5 h-3.5 text-black/30" /> {selectedNotice.author}</span>
                      <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-black/30" /> {selectedNotice.date}</span>
                    </div>
                    <span className="bg-[#F1F1F1] border border-black/5 px-2.5 py-0.5 text-[#FF4D00] font-bold">VIEW COUNT / {selectedNotice.views}</span>
                  </div>
                </div>

                <div className="bg-white p-6 border border-black/10 leading-relaxed text-black text-xs font-sans space-y-4 whitespace-pre-wrap select-text">
                  {selectedNotice.content}
                </div>
              </div>

              {/* Detail Footer controls */}
              <div className="p-4 bg-white border-t border-black/10 flex gap-3">
                <button
                  onClick={() => handleToggleBookmark(selectedNotice.id)}
                  className={`flex-1 py-3 px-4 rounded-none text-xs font-bold font-mono uppercase tracking-widest border transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    bookmarks.includes(selectedNotice.id)
                      ? 'bg-[#FF4D00] text-white border-transparent'
                      : 'bg-white hover:bg-[#F1F1F1] text-black border-black/20'
                  }`}
                >
                  <Bookmark className={`w-3.5 h-3.5 ${bookmarks.includes(selectedNotice.id) ? 'fill-current' : ''}`} />
                  {bookmarks.includes(selectedNotice.id) ? 'REMOVE BOOKMARK' : 'SAVE TO CONSOLE'}
                </button>
                <button
                  onClick={(e) => handleShareNotice(selectedNotice, e)}
                  className="px-5 py-3 border border-black/10 bg-white hover:bg-[#F1F1F1] text-black rounded-none text-xs font-bold font-mono uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" /> SHARE link
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
