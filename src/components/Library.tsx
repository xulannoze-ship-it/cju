import React, { useState, useMemo, FormEvent } from 'react';
import { BOOKS, STUDY_ROOMS } from '../data';
import { Book, StudyRoom } from '../types';
import { Search, BookOpen, Clock, CheckCircle, AlertTriangle, X, QrCode, Monitor } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Library() {
  const [bookQuery, setBookQuery] = useState('');
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [isLibraryCardOpen, setIsLibraryCardOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState<StudyRoom | null>(null);
  const [bookingTime, setBookingTime] = useState<string>('');
  const [bookingUser, setBookingUser] = useState<string>('');

  // Local state for interactive reservations
  const [rooms, setRooms] = useState<StudyRoom[]>(STUDY_ROOMS);

  // Reading room seat data simulation
  const [readingRooms] = useState([
    { id: 'rr-1', name: '제1스마트열람실 (노트북 전용석)', total: 120, occupied: 84 },
    { id: 'rr-2', name: '제2스마트열람실 (일반 자유열람)', total: 180, occupied: 142 },
    { id: 'rr-3', name: '특별연속 기획열람실 (집중학습석)', total: 60, occupied: 22 },
  ]);

  // Book filtering
  const filteredBooks = useMemo(() => {
    const clean = bookQuery.trim().toLowerCase();
    if (!clean) return BOOKS.slice(0, 4); // show top books by default
    return BOOKS.filter(
      (b) =>
        b.title.toLowerCase().includes(clean) ||
        b.author.toLowerCase().includes(clean) ||
        b.publisher.toLowerCase().includes(clean) ||
        b.callNumber.toLowerCase().includes(clean)
    );
  }, [bookQuery]);

  // Submit Study Room Booking
  const handleMakeBooking = (e: FormEvent) => {
    e.preventDefault();
    if (!selectedRoom || !bookingTime || !bookingUser.trim()) {
      alert('예약 시간과 예약자 이름을 성실히 명시해 주세요.');
      return;
    }

    const isReserved = selectedRoom.reservedTimes.some((r) => r.time === bookingTime);
    if (isReserved) {
      alert('해당 시간은 이미 사전 마감되었습니다. 다른 시간대를 지정하세요.');
      return;
    }

    setRooms((prevRooms) =>
      prevRooms.map((room) => {
        if (room.id === selectedRoom.id) {
          return {
            ...room,
            reservedTimes: [...room.reservedTimes, { time: bookingTime, user: bookingUser }],
          };
        }
        return room;
      })
    );

    alert(`[예약 확정] ${selectedRoom.name}\n일정: ${bookingTime}\n예약자: ${bookingUser} 학우님`);
    setSelectedRoom(null);
    setBookingTime('');
    setBookingUser('');
  };

  const handleCancelBooking = (roomId: string, time: string) => {
    if (window.confirm(`${time} 예약을 정말 취소하시겠습니까?`)) {
      setRooms((prevRooms) =>
        prevRooms.map((room) => {
          if (room.id === roomId) {
            return {
              ...room,
              reservedTimes: room.reservedTimes.filter((res) => res.time !== time),
            };
          }
          return room;
        })
      );
    }
  };

  return (
    <div className="px-6 py-10 pb-28 max-w-3xl mx-auto animate-fade-in space-y-8 bg-geom-bg text-geom-text">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4 border-b border-black/10 pb-6 mb-4">
        <div>
          <h2 className="text-[12px] uppercase tracking-[0.2em] font-mono font-bold text-[#FF4D00]">03 — ACADEMIC CENTER</h2>
          <h1 className="text-3xl font-light text-black tracking-tight leading-tight mt-1">
            CJU 스마트 <span className="font-bold italic">학술기록관.</span>
          </h1>
        </div>

        {/* Digital Library Card Button */}
        <button
          onClick={() => setIsLibraryCardOpen(true)}
          className="flex items-center gap-1.5 px-4 py-2 bg-black hover:bg-[#FF4D00] text-white text-[10px] font-mono font-bold uppercase tracking-widest rounded-none border border-black cursor-pointer transition-colors"
        >
          <QrCode className="w-3.5 h-3.5 text-[#FF4D00]" />
          <span>LIBRARY CARD / 모바일 인증</span>
        </button>
      </div>

      {/* Book Search Module */}
      <div className="bg-white p-6 rounded-none border border-black/10 space-y-4">
        <h3 className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#FF4D00] flex items-center gap-2">
          <BookOpen className="w-3.5 h-3.5" /> 04.1 — INDEX SEARCH / 통합 도서 색인
        </h3>

        {/* Search Bar */}
        <div className="relative">
          <input
            type="text"
            placeholder="도서명, 보관 저자, 발행 학회를 검색하십시오"
            value={bookQuery}
            onChange={(e) => setBookQuery(e.target.value)}
            className="w-full px-4 py-3 pl-11 bg-[#F7F7F7] text-xs rounded-none border border-black/15 focus:outline-none focus:border-[#FF4D00] transition-all font-mono text-black"
          />
          <Search className="w-4 h-4 text-black/40 absolute left-4 top-1/2 -translate-y-1/2" />
          {bookQuery && (
            <button
              onClick={() => setBookQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-black/50 hover:text-black font-mono text-[10px] font-bold uppercase"
            >
              CLEAR
            </button>
          )}
        </div>

        {/* Book List result */}
        <div className="space-y-2">
          {filteredBooks.map((book) => (
            <div
              key={book.id}
              onClick={() => setSelectedBook(book)}
              className="p-4 rounded-none border border-black/10 hover:border-[#FF4D00] bg-white transition-all cursor-pointer flex justify-between items-center"
            >
              <div>
                <h4 className="text-xs font-bold text-black line-clamp-1">{book.title}</h4>
                <p className="text-[10px] font-mono text-black/50 mt-1">{book.author} · {book.publisher}</p>
                <p className="text-[9px] font-mono font-bold text-black bg-[#F1F1F1] border border-black/10 inline-block px-1.5 py-0.5 mt-1.5 uppercase">
                  {book.callNumber}
                </p>
              </div>

              <div>
                {book.available ? (
                  <span className="text-[9px] font-mono font-bold text-emerald-800 bg-emerald-50 border border-emerald-200/50 px-2.5 py-1 rounded-none flex items-center gap-1.5">
                    <CheckCircle className="w-3 h-3" /> AVAILABLE
                  </span>
                ) : (
                  <span className="text-[9px] font-mono font-bold text-red-700 bg-red-50 border border-red-200/50 px-2.5 py-1 rounded-none flex items-center gap-1.5">
                    <AlertTriangle className="w-3 h-3" /> OUT OF STOCK
                  </span>
                )}
              </div>
            </div>
          ))}

          {filteredBooks.length === 0 && (
            <p className="text-center text-[10px] font-mono text-black/40 py-6 bg-[#F7F7F7] border border-dashed border-black/10">
              NO RECORDS MATCHED / 일치하는 도서 목록이 존재하지 않습니다.
            </p>
          )}
        </div>
      </div>

      {/* Reading Room Seat Map Tracker */}
      <div className="bg-white p-6 rounded-none border border-black/10 space-y-4">
        <div className="flex justify-between items-end">
          <h3 className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#FF4D00] flex items-center gap-2">
            <Monitor className="w-3.5 h-3.5" /> 04.2 — TELEMETRY FEED / 열람실 혼잡지표
          </h3>
          <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-emerald-600 flex items-center gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse"></div> Live Feed
          </span>
        </div>

        <div className="space-y-4 pt-2">
          {readingRooms.map((room) => {
            const avail = room.total - room.occupied;
            const percent = Math.round((room.occupied / room.total) * 100);
            
            return (
              <div key={room.id} className="text-xs space-y-2 border-b border-black/5 pb-4 last:border-0 last:pb-0">
                <div className="flex justify-between font-bold text-black">
                  <span className="font-sans font-bold">{room.name}</span>
                  <span className="font-mono text-xs text-[#FF4D00]">{avail} / {room.total} SEATS</span>
                </div>
                {/* Geometrical flat border bar */}
                <div className="w-full bg-[#edeef0] h-3 rounded-none border border-black/5 overflow-hidden flex">
                  <div 
                    style={{ width: `${percent}%` }} 
                    className={`h-full transition-all duration-300 ${
                      percent > 85 ? 'bg-black' : percent > 50 ? 'bg-[#FF4D00]' : 'bg-[#1a1a1a]'
                    }`}
                  />
                </div>
                <div className="flex justify-between text-[10px] font-mono text-black/50">
                  <span>OCCUPANCY: {percent}%</span>
                  <span>{percent > 85 ? 'CONGESTION HIGH / 혼잡' : percent > 50 ? 'STABLE / 보통' : 'OPTIMAL / 여유'}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Study Room Schedulers */}
      <div className="bg-white p-6 rounded-none border border-black/10 space-y-5">
        <h3 className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#FF4D00] flex items-center gap-2">
          <Clock className="w-3.5 h-3.5" /> 04.3 — CONSOLE RESERVATION / 세미나 스터디룸
        </h3>

        <div className="grid grid-cols-1 gap-4">
          {rooms.map((room) => (
            <div key={room.id} className="p-5 rounded-none border border-black/10 space-y-4 bg-[#F7F7F7]">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-xs font-bold text-black">{room.name}</h4>
                  <p className="text-[10px] font-mono text-black/50 mt-1">CAPACITY / {room.capacity}인 기준</p>
                </div>
                <button
                  onClick={() => setSelectedRoom(room)}
                  className="bg-black hover:bg-[#FF4D00] text-white px-3 py-1.5 rounded-none text-[9px] font-mono font-bold uppercase tracking-widest cursor-pointer transition-colors"
                >
                  RESERVE ROOM
                </button>
              </div>

              {/* Reserved schedules */}
              <div>
                <p className="text-[9px] font-mono uppercase tracking-widest text-black/40 mb-2">TIMELINE STATUS</p>
                <div className="flex flex-wrap gap-1.5">
                  {room.availableTimes.map((time) => {
                    const reservation = room.reservedTimes.find((res) => res.time === time);
                    const isReserved = !!reservation;

                    return (
                      <span
                        key={time}
                        onClick={() => isReserved && handleCancelBooking(room.id, time)}
                        className={`text-[9px] font-mono font-bold px-2 py-1 border transition-all ${
                          isReserved
                            ? 'bg-red-50 text-red-800 border-red-300 cursor-pointer hover:bg-red-100'
                            : 'bg-white text-black/40 border-black/10 select-none'
                        }`}
                        title={isReserved ? '취소하려면 누르십시오' : undefined}
                      >
                        {time} {isReserved ? `[${reservation.user}]` : '[OPEN]'}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Overlays / Slide modals */}
      <AnimatePresence>
        {/* Book detail Modal */}
        {selectedBook && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedBook(null)}
              className="fixed inset-0 bg-black z-50 cursor-pointer"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              className="fixed inset-x-4 top-[20%] bottom-[20%] max-w-md md:mx-auto bg-white rounded-none z-50 flex flex-col border border-black/25 shadow-2xl"
            >
              <div className="p-4 bg-black text-white flex justify-between items-center border-b border-black/10">
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#FF4D00]">BOOK INVENTORIES DETAILED</span>
                <button onClick={() => setSelectedBook(null)} className="text-white hover:bg-white/10 p-1 border border-white/10 cursor-pointer">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 flex-1 overflow-y-auto space-y-4 bg-[#F7F7F7] text-xs font-mono">
                <div className="bg-white p-4 border border-black/10">
                  <h3 className="text-sm font-bold text-black font-sans">{selectedBook.title}</h3>
                  <p className="text-black/50 mt-1.5 font-sans">저자: {selectedBook.author} · 출판사: {selectedBook.publisher} ({selectedBook.year}년)</p>
                </div>

                <div className="bg-white p-4 border border-black/10 space-y-2.5">
                  <div className="flex justify-between border-b border-black/5 pb-2">
                    <span className="text-black/50">CALL NUMBER / 청구권</span>
                    <span className="font-bold text-black">{selectedBook.callNumber}</span>
                  </div>
                  <div className="flex justify-between border-b border-black/5 pb-2">
                    <span className="text-black/50">ARCHIVE / 보관</span>
                    <span className="font-bold text-black">{selectedBook.location}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-black/50">LENDING STATE / 대여</span>
                    {selectedBook.available ? (
                      <span className="text-emerald-800 font-bold bg-emerald-50 border border-emerald-100 px-2 py-0.5">LENDABLE/즉시 대출</span>
                    ) : (
                      <span className="text-red-700 font-bold bg-red-50 border border-red-100 px-2 py-0.5">OCCUPIED/대기 신청</span>
                    )}
                  </div>
                </div>
              </div>

              <div className="p-4 bg-white border-t border-black/10 flex gap-2">
                <button
                  onClick={() => {
                    alert(selectedBook.available ? '전자 자원 대출 대기 연계 예정을 완료하였습니다.' : '반납 시 예약 안내 통보가 완료처리 되었습니다.');
                    setSelectedBook(null);
                  }}
                  className="flex-1 bg-[#FF4D00] text-white py-3 rounded-none text-xs font-mono font-bold uppercase tracking-widest hover:bg-black transition-colors cursor-pointer"
                >
                  {selectedBook.available ? 'LEND DIGITAL QUEUE / 모바일 도서 대여 신청' : 'NOTIFY ON RETURN / 대여 예약 신청'}
                </button>
              </div>
            </motion.div>
          </>
        )}

        {/* Library student ID Code card Modal */}
        {isLibraryCardOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsLibraryCardOpen(false)}
              className="fixed inset-0 bg-black z-50 cursor-pointer"
            />
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              className="fixed inset-x-4 bottom-10 max-w-sm md:mx-auto bg-black rounded-none z-50 p-6 text-white text-center space-y-6 border border-white/20 shadow-2xl font-mono"
            >
              <div className="flex justify-between items-center border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <div className="p-1 px-2 bg-[#FF4D00] rounded-none text-[9px] font-bold text-white">PORTAL LIVE</div>
                  <span className="text-xs font-bold uppercase tracking-widest">CJU MOBILE ENTRANCE</span>
                </div>
                <button onClick={() => setIsLibraryCardOpen(false)} className="hover:bg-white/10 p-1 rounded-none border border-white/10 text-white cursor-pointer transition-colors">
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Barcode representation */}
              <div className="space-y-1 bg-white text-black p-5 rounded-none flex flex-col items-center">
                <div className="h-14 flex items-center justify-center gap-0.5 w-full bg-white px-2">
                  {[1, 3, 1, 2, 4, 1, 3, 2, 1, 4, 2, 1, 3, 1, 2, 4, 1, 3, 1, 2].map((width, i) => (
                    <div 
                      key={i} 
                      style={{ width: `${width * 1.5}px` }} 
                      className={`h-full ${i % 2 === 0 ? 'bg-black' : 'bg-transparent'}`} 
                    />
                  ))}
                </div>
                <p className="font-mono text-center text-[11px] tracking-widest mt-3 font-bold text-black/50">20261048492021</p>
              </div>

              {/* Name description */}
              <div className="space-y-1 my-1 text-left">
                <p className="text-[10px] text-white/50 tracking-widest uppercase mb-1">MEMBER IDENTITY</p>
                <h4 className="text-base font-bold text-[#FF4D00] font-sans">김철수 <span className="font-mono text-xs text-white">(KIM CHULSOO)</span></h4>
                <p className="text-xs text-white/70 font-sans">공과대학 소프트웨어융합학부 재학생</p>
                <div className="flex justify-between items-center pt-3 text-[10px] text-white/40 border-t border-white/5 mt-3">
                  <div>TICKET: <strong className="text-white">REGULAR AC</strong></div>
                  <div>LENDED: <strong className="text-[#FF4D00]">2 / 5 VOLS</strong></div>
                </div>
              </div>

              <p className="text-[9px] text-[#FF4D00]/60 pr-1 text-left leading-normal">
                ※ 스마트 도서관 기구 입구 단석 또는 무인 도서 자동대여기에 모바일 바코드를 인식하여 주십시오.
              </p>
            </motion.div>
          </>
        )}

        {/* Study room reservation dialogue scheduler */}
        {selectedRoom && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedRoom(null)}
              className="fixed inset-0 bg-black z-50 cursor-pointer"
            />
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              className="fixed inset-x-4 top-[20%] max-w-md md:mx-auto bg-white rounded-none z-50 flex flex-col border border-black/25 shadow-2xl"
            >
              <div className="p-4 bg-black text-white flex justify-between items-center border-b border-black/10">
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#FF4D00]">{selectedRoom.name} RESERVATION</span>
                <button onClick={() => setSelectedRoom(null)} className="text-white hover:bg-white/10 p-1 border border-white/10 cursor-pointer">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleMakeBooking} className="p-6 space-y-4 text-xs font-mono bg-[#F7F7F7]">
                <div className="space-y-1">
                  <label className="text-black/60 font-bold">1. BOOKER NAME / 신청인 학과 이름</label>
                  <input
                    type="text"
                    required
                    placeholder="예 : 김철수 (소프트웨어융합 / 2026104)"
                    value={bookingUser}
                    onChange={(e) => setBookingUser(e.target.value)}
                    className="w-full p-2.5 bg-white border border-black/15 focus:border-[#FF4D00] focus:outline-none rounded-none text-xs text-black"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-black/60 font-bold">2. CHOOSE TIMELINE / 대여 타임 슬롯</label>
                  <select
                    required
                    value={bookingTime}
                    onChange={(e) => setBookingTime(e.target.value)}
                    className="w-full p-2.5 bg-white border border-black/15 focus:border-[#FF4D00] focus:outline-none rounded-none text-xs text-black font-mono cursor-pointer"
                  >
                    <option value="">-- 예약 시간 세션 선택 --</option>
                    {selectedRoom.availableTimes.map((time) => {
                      const isReserved = selectedRoom.reservedTimes.some((r) => r.time === time);
                      return (
                        <option key={time} value={time} disabled={isReserved}>
                          {time} {isReserved ? '[CLOSED / 예약불가]' : '[OPEN / 선택가능]'}
                        </option>
                      );
                    })}
                  </select>
                </div>

                <div className="bg-white p-4 border border-black/10 space-y-1 text-black/60 text-[10px] font-sans">
                  <p className="font-bold text-black font-semibold">🚨 안전 및 노쇼 공고:</p>
                  <p>• 스터디룸 내부 기자재 파손 시 재학생 보상 및 사용 권한 회수가 따릅니다.</p>
                  <p>• 예약 시작 후 15분 이내 미입실 완료 시 임의 노쇼 취소 및 경고가 누적 조정됩니다.</p>
                </div>

                <div className="pt-2 flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 bg-[#FF4D00] hover:bg-black text-white font-bold py-2.5 uppercase tracking-wider text-xs rounded-none cursor-pointer transition-colors"
                  >
                    CONFIRM RESERVE / 예약 동의 확정
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedRoom(null)}
                    className="px-4 py-2.5 border border-black/10 bg-white text-black/60 hover:bg-[#F1F1F1] rounded-none text-xs cursor-pointer transition-colors"
                  >
                    CANCEL
                  </button>
                </div>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
