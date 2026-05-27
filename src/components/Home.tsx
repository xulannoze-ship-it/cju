import { useState } from 'react';
import { NOTICES, COLLEGES, GLOBAL_PROGRAMS } from '../data';
import { College, Notice, GlobalProgram } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Briefcase, Cpu, Palette, ChevronRight, X, Phone, Compass, Bookmark, Share2, Calendar, MapPin, Award } from 'lucide-react';

interface HomeProps {
  onNavigateTab: (tab: 'home' | 'notices' | 'library' | 'map') => void;
  onSelectNotice: (notice: Notice) => void;
}

export default function Home({ onNavigateTab, onSelectNotice }: HomeProps) {
  const [selectedCollege, setSelectedCollege] = useState<College | null>(null);
  const [selectedProgram, setSelectedProgram] = useState<GlobalProgram | null>(null);
  const [isAdmissionsModalOpen, setIsAdmissionsModalOpen] = useState(false);

  // Top 3 notices from data
  const topNotices = NOTICES.slice(0, 3);

  // Icon mapper for Bento grid
  const getCollegeIcon = (id: string) => {
    switch (id) {
      case 'humanities':
        return <BookOpen className="w-6 h-6 text-[#002b6b]" />;
      case 'business':
        return <Briefcase className="w-6 h-6 text-[#7b5800]" />;
      case 'engineering':
        return <Cpu className="w-6 h-6 text-[#004098]" />;
      case 'arts':
        return <Palette className="w-6 h-6 text-[#132d5c]" />;
      default:
        return <BookOpen className="w-6 h-6 text-[#002b6b]" />;
    }
  };

  // Border and badge styling mapper
  const getCategoryTheme = (category: string) => {
    switch (category) {
      case '학사':
        return { bg: 'bg-[#d9e2ff]', text: 'text-[#001945]' };
      case '장학':
        return { bg: 'bg-[#ffdea5]', text: 'text-[#271900]' };
      case '일반':
        return { bg: 'bg-[#e7e8ea]', text: 'text-[#434652]' };
      case '행사':
        return { bg: 'bg-[#ffdad6]', text: 'text-[#93000a]' };
      default:
        return { bg: 'bg-[#edeef0]', text: 'text-[#191c1e]' };
    }
  };

  return (
    <div className="animate-fade-in bg-geom-bg text-geom-text">
      {/* Hero Section */}
      <section className="relative w-full h-[460px] overflow-hidden border-b border-black/10">
        <img 
          alt="CJU Campus" 
          className="w-full h-full object-cover grayscale opacity-90 transition-all duration-75 hover:grayscale-0" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0bEqqM_ofe3aie2vslFyyKSIAPswNEE3xMTCE5eV_ArYziIZoGYsokzvqV4B_0yArg8McFiu6S96J78TIISFglGZE1oThRLTOnOhWsrOdMinCeOISsJ-ODCxvuL63FSPoaBzYpiG_Pp4rLWoc6XzblMHGoxpZU91aF7XgZOtfD1JlvYeNi44ukcZH_1P-4HmlkxKwPLjd4f6_HVzLyr2QnwCDEfLwbFXJamR9-ehabVGsKJ7L68I-U3_AYiN0EnXABjyJNoy9FOZI"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-8 pb-14">
          <p className="text-[#FF4D00] text-[10px] font-mono tracking-[0.3em] font-bold mb-2">SINCE 1947 / ESTABLISHED</p>
          <h2 className="text-4xl sm:text-5xl font-light text-white leading-tight tracking-tight mb-4 select-none">
            진리, 정의, 봉사를<br />
            <span className="font-bold italic text-white">실천하는 청주대학교.</span>
          </h2>
          
          <div className="mt-4 flex items-center space-x-4">
            <button 
              onClick={() => setIsAdmissionsModalOpen(true)}
              className="px-6 py-2.5 bg-[#FF4D00] text-white text-[10px] uppercase tracking-widest font-bold hover:bg-white hover:text-black transition-all rounded-none cursor-pointer border border-transparent hover:border-black/20"
            >
              Explore Admissions
            </button>
            <div className="h-[1px] w-12 bg-white/40 hidden sm:block"></div>
            <button 
              onClick={() => onNavigateTab('map')}
              className="px-6 py-2.5 border border-white text-white text-[10px] uppercase tracking-widest font-bold hover:bg-white hover:text-black transition-all rounded-none cursor-pointer"
            >
              Campus Map
            </button>
          </div>
        </div>
      </section>

      {/* Vision Introduction */}
      <section className="px-6 py-14 bg-white border-b border-black/10">
        <div className="max-w-2xl flex flex-col gap-4">
          <h3 className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#FF4D00]">01 — 건학 이념</h3>
          <h4 className="text-3xl font-light leading-tight tracking-tight text-black">
            79년 동안 축적된 학문적 깊이,<br />
            <span className="font-bold italic">미래 산업을 구국하는 지성.</span>
          </h4>
          <p className="text-xs leading-relaxed text-[#555] font-sans mt-2">
            청주대학교는 건학이념인 &apos;교육구국&apos;의 정신을 바탕으로 지역사회의 발전을 선도하고 창의적인 글로벌 인재를 양성하고 있습니다. 4차 산업혁명 시대를 이끄는 혁신 교육 시스템으로 여러분의 당찬 도전과 학문적 도약을 지원합니다.
          </p>
        </div>
      </section>

      {/* News & Notice */}
      <section className="px-6 py-14 bg-[#F7F7F7] border-b border-black/10">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h4 className="text-[12px] uppercase tracking-[0.2em] font-mono font-bold text-[#FF4D00]">02 — RECENT ANNOUNCEMENTS</h4>
            <p className="text-lg font-light text-black tracking-tight mt-1">CJU 공지사항 대표 소식</p>
          </div>
          <button 
            onClick={() => onNavigateTab('notices')}
            className="px-4 py-1.5 border border-black/15 text-[10px] font-mono font-bold uppercase tracking-widest hover:bg-black hover:text-white hover:border-black transition-all rounded-none cursor-pointer"
          >
            VIEW ALL
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {topNotices.map((notice, idx) => {
            return (
              <div 
                key={notice.id}
                onClick={() => onSelectNotice(notice)}
                className="bg-white p-6 rounded-none border border-black/10 flex flex-col justify-between hover:border-[#FF4D00] cursor-pointer transition-all hover:bg-white group"
              >
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-[9px] font-mono uppercase tracking-widest border border-black/10 bg-[#F1F1F1] px-2 py-0.5 rounded-none font-bold text-black group-hover:bg-[#FF4D00] group-hover:text-white transition-all">
                      {notice.category}
                    </span>
                    <span className="text-[10px] font-mono text-black/30">REF_0{idx + 1}</span>
                  </div>
                  <h5 className="text-[13px] font-bold text-black tracking-tight leading-snug line-clamp-2 mb-4 group-hover:text-[#FF4D00] transition-all">
                    {notice.title}
                  </h5>
                </div>
                <div className="flex justify-between items-center border-t border-black/5 pt-3 mt-4 text-[10px] text-black/50 font-mono">
                  <span>{notice.date}</span>
                  <ChevronRight className="w-4 h-4 text-black/30 group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Academics Bento Grid */}
      <section className="px-6 py-14 bg-white border-b border-black/10">
        <h4 className="text-[12px] uppercase tracking-[0.2em] font-mono font-bold text-[#FF4D00] mb-8">03 — SYSTEMATIC DISCOVERY GRID</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {COLLEGES.map((college) => (
            <div 
              key={college.id}
              onClick={() => setSelectedCollege(college)}
              className="bg-[#F1F1F1] hover:bg-white p-6 rounded-none border border-black/10 flex flex-col justify-between h-48 cursor-pointer transition-all hover:border-[#FF4D00] group"
            >
              <div className="flex justify-between items-start">
                <span className="text-[9px] font-mono text-black/40 uppercase tracking-widest">COLLEGE_REF</span>
                <div className="w-8 h-8 rounded-none border border-black/10 flex items-center justify-center bg-white group-hover:bg-[#FF4D00]/10 text-black group-hover:text-[#FF4D00] transition-colors">
                  {getCollegeIcon(college.id)}
                </div>
              </div>
              <div className="mt-6">
                <p className="text-[14px] font-bold text-black tracking-tight leading-tight">{college.name}</p>
                <p className="text-[9px] font-mono text-black/50 uppercase tracking-wider mt-1">{college.engName}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* International Programs */}
      <section className="py-14 overflow-hidden bg-white border-b border-black/10">
        <div className="px-6 mb-8 flex justify-between items-end">
          <div>
            <h4 className="text-[12px] uppercase tracking-[0.2em] font-mono font-bold text-[#FF4D00]">04 — GLOBAL OUTREACH</h4>
            <p className="text-lg font-light text-black tracking-tight mt-1">세계를 호흡하는 글로벌 교육 인프라</p>
          </div>
        </div>
        <div className="flex overflow-x-auto gap-4 px-6 scrollbar-hide">
          {GLOBAL_PROGRAMS.map((program) => (
            <div 
              key={program.id}
              onClick={() => setSelectedProgram(program)}
              className="flex-none w-72 h-80 relative rounded-none border border-black/10 overflow-hidden group cursor-pointer"
            >
              <img 
                alt={program.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100" 
                src={program.imageUrl}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent p-6 flex flex-col justify-end">
                <h6 className="text-[#FF4D00] text-[10px] uppercase font-mono tracking-widest font-bold mb-1.5">GLOBAL INITIATIVE</h6>
                <h6 className="text-white text-base font-bold mb-1">{program.title}</h6>
                <p className="text-white/70 text-xs line-clamp-2 leading-relaxed">{program.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Image Info Overlay Modals */}
      <AnimatePresence>
        {/* Admissions Guidelines Modal */}
        {isAdmissionsModalOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAdmissionsModalOpen(false)}
              className="fixed inset-0 bg-black z-50 cursor-pointer"
            />
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              className="fixed inset-x-4 top-[10%] bottom-[10%] max-w-lg md:mx-auto bg-white rounded-none z-50 flex flex-col border border-black/20"
            >
              <div className="p-5 bg-black text-white flex justify-between items-center border-b border-black/10">
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-[#FF4D00]" />
                  <span className="font-mono text-xs font-bold uppercase tracking-widest">Admissions / 모집요강</span>
                </div>
                <button 
                  onClick={() => setIsAdmissionsModalOpen(false)}
                  className="text-white hover:bg-white/10 p-1 rounded-none border border-white/10 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-6 overflow-y-auto space-y-6 text-sm bg-[#F7F7F7] flex-1">
                <div className="bg-white p-4 border border-black/10 rounded-none">
                  <p className="font-bold text-black text-sm">청주대학교에서 미래의 꿈을 펼쳐보세요!</p>
                  <p className="text-xs text-black/60 mt-1">79년의 학문적 지성과 교육 혁신이 여러분과 함께합니다.</p>
                </div>
                
                <div className="space-y-3 bg-white p-4 border border-black/10">
                  <h5 className="font-bold text-[#FF4D00] border-b border-black/10 pb-2 text-[11px] font-mono tracking-wider uppercase">수시모집 일정</h5>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
                    <span className="text-black/50">원서접수</span>
                    <span className="font-bold text-black font-mono">2024.09.09 ~ 09.13</span>
                    <span className="text-black/50">서류제출</span>
                    <span className="font-bold text-black font-mono">2024.09.18 18:00까지</span>
                    <span className="text-black/50">면접/실기고사</span>
                    <span className="font-bold text-black font-mono">2024.10.12 ~ 10.20</span>
                    <span className="text-black/50">합격자발표</span>
                    <span className="font-bold text-[#FF4D00] font-mono">2024.11.08 (금)</span>
                  </div>
                </div>

                <div className="space-y-3 bg-white p-4 border border-black/10">
                  <h5 className="font-bold text-black border-b border-black/10 pb-2 text-[11px] font-mono tracking-wider uppercase">정시모집 일정</h5>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
                    <span className="text-black/50">원서접수</span>
                    <span className="font-bold text-black font-mono">2024.12.31 ~ 2025.01.03</span>
                    <span className="text-black/50">실기고사</span>
                    <span className="font-bold text-black font-mono">2025.01.09 ~ 01.17</span>
                    <span className="text-black/50">합격자발표</span>
                    <span className="font-bold text-[#FF4D00] font-mono">2025.02.05 (수)</span>
                  </div>
                </div>

                <div className="space-y-2 bg-[#F1F1F1] p-4 border border-black/10 rounded-none text-xs text-black/70">
                  <p className="font-bold text-black">💡 중요 지원자 팁:</p>
                  <p>• 입학 성적 우수자에게는 장학 혜택, 기숙사 입사 우대 혜택 및 특별 글로벌 교환 기회가 전폭적으로 제공됩니다.</p>
                  <p>• 자세한 실기 고사 채점 기준 및 서류 양식은 입학처 포털에서 다운로드 가능합니다.</p>
                </div>
              </div>
              <div className="p-4 bg-white border-t border-black/10 flex gap-3">
                <button 
                  onClick={() => {
                    setIsAdmissionsModalOpen(false);
                    alert('입학처 모집요강 PDF 다운로드를 시뮬레이션합니다.');
                  }}
                  className="flex-1 bg-[#FF4D00] text-white py-2.5 rounded-none text-xs font-bold uppercase tracking-wider font-mono hover:bg-black transition-colors"
                >
                  DOWNLOAD PDF
                </button>
                <button 
                  onClick={() => setIsAdmissionsModalOpen(false)}
                  className="px-4 py-2.5 border border-black/10 text-xs font-bold uppercase tracking-wider font-mono hover:bg-[#F1F1F1] transition-colors rounded-none"
                >
                  CLOSE
                </button>
              </div>
            </motion.div>
          </>
        )}

        {/* Bento College Details Modal */}
        {selectedCollege && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCollege(null)}
              className="fixed inset-0 bg-black z-50 cursor-pointer"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              className="fixed inset-x-4 top-[15%] bottom-[15%] max-w-lg md:mx-auto bg-white rounded-none z-50 flex flex-col border border-black/20"
            >
              <div className="p-5 bg-black text-white flex justify-between items-center border-b border-black/10">
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider font-mono text-[#FF4D00]">{selectedCollege.name}</h3>
                  <p className="text-[10px] text-white/50 uppercase tracking-widest font-mono mt-0.5">{selectedCollege.engName}</p>
                </div>
                <button 
                  onClick={() => setSelectedCollege(null)}
                  className="text-white hover:bg-white/15 p-1 rounded-none border border-white/10"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              
              <div className="p-6 overflow-y-auto space-y-6 text-sm bg-[#F7F7F7] flex-1">
                <p className="text-black/70 leading-relaxed font-sans border-l-2 border-[#FF4D00] pl-4 italic bg-white p-4 border border-black/5">
                  &quot;{selectedCollege.description}&quot;
                </p>

                <div className="bg-white p-4 border border-black/10">
                  <h5 className="font-mono text-[10px] uppercase tracking-widest text-[#FF4D00] font-bold mb-3 border-b border-black/5 pb-2">MAJORS / 구성 학과</h5>
                  <div className="grid grid-cols-2 gap-1.5">
                    {selectedCollege.majors.map((major) => (
                      <div key={major} className="p-2.5 bg-[#F1F1F1] text-xs font-bold text-black rounded-none text-center border border-black/5 hover:border-[#FF4D00] transition-all">
                        {major}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white p-4 border border-black/10 space-y-2 text-xs font-mono">
                  <div className="flex justify-between items-center border-b border-black/5 pb-1.5">
                    <span className="text-black/50 font-medium">소속 교사 (BUILDING)</span>
                    <span className="font-bold text-black">{selectedCollege.buildingNo}</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-black/5 pb-1.5">
                    <span className="text-black/50 font-medium">행정실 위치 (OFFICE)</span>
                    <span className="font-bold text-black">{selectedCollege.location}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-black/50 font-medium">문의 전화 (CONTACT)</span>
                    <a href={`tel:${selectedCollege.phone}`} className="font-bold text-[#FF4D00] hover:underline flex items-center gap-1">
                      <Phone className="w-3 h-3" /> {selectedCollege.phone}
                    </a>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-white border-t border-black/10 flex gap-3">
                <button 
                  onClick={() => {
                    setSelectedCollege(null);
                    onNavigateTab('map');
                  }}
                  className="flex-1 bg-black text-white py-2.5 rounded-none text-xs font-bold uppercase tracking-wider font-mono hover:bg-[#FF4D00] flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5" /> MAP POSITION
                </button>
                <button 
                  onClick={() => setSelectedCollege(null)}
                  className="px-4 py-2.5 border border-black/10 text-xs font-bold uppercase tracking-wider font-mono hover:bg-[#F1F1F1] transition-colors rounded-none"
                >
                  CLOSE
                </button>
              </div>
            </motion.div>
          </>
        )}

        {/* Global Program Details Modal */}
        {selectedProgram && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProgram(null)}
              className="fixed inset-0 bg-black z-50 cursor-pointer"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              className="fixed inset-x-4 top-[15%] bottom-[15%] max-w-lg md:mx-auto bg-white rounded-none z-50 flex flex-col border border-black/20"
            >
              <div className="relative h-44 bg-gray-200">
                <img 
                  src={selectedProgram.imageUrl} 
                  alt={selectedProgram.title} 
                  className="w-full h-full object-cover grayscale opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent flex flex-col justify-end p-5">
                  <span className="text-[#FF4D00] text-[9px] font-mono tracking-widest uppercase font-bold">INTERNATIONAL PROGRAM</span>
                  <h3 className="text-lg font-bold text-white mt-1">{selectedProgram.title}</h3>
                </div>
                <button 
                  onClick={() => setSelectedProgram(null)}
                  className="absolute top-4 right-4 bg-black/50 text-white hover:bg-black/85 p-1 rounded-none border border-white/20 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto space-y-5 text-sm bg-[#F7F7F7] flex-1">
                <div className="bg-white p-4 border border-black/10">
                  <h5 className="font-bold text-black border-b border-black/10 pb-1 text-[11px] font-mono uppercase tracking-wider mb-2">DESCRIPTION / 프로그램 소개</h5>
                  <p className="text-xs text-black/70 leading-relaxed">{selectedProgram.details}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white p-4 border border-black/10 rounded-none">
                    <h6 className="text-[10px] font-mono uppercase tracking-wider font-bold text-[#FF4D00] mb-1">파견시기 (PERIOD)</h6>
                    <p className="text-xs text-black leading-relaxed font-bold font-sans">{selectedProgram.period}</p>
                  </div>
                  <div className="bg-white p-4 border border-black/10 rounded-none">
                    <h6 className="text-[10px] font-mono uppercase tracking-wider font-bold text-black mb-1">모집인원 (TARGET)</h6>
                    <p className="text-xs text-black leading-relaxed font-bold font-sans">{selectedProgram.target}</p>
                  </div>
                </div>

                <div className="bg-white p-4 border border-[#FF4D00]/20 rounded-none text-xs">
                  <p className="font-bold text-black font-semibold">✈️ 글로벌 파견 혜택 및 국제 장학금:</p>
                  <ul className="list-disc pl-4 mt-2 space-y-1 text-black/70">
                    <li>파견 대학 협정 기준 학비 전액 또는 감액 감면 혜택</li>
                    <li>청주대 본교 특별 국제화 장학금 지급 (성적 충족 시)</li>
                    <li>귀국 시 소속 전공 학점 즉시 연계 승인 제도</li>
                  </ul>
                </div>
              </div>

              <div className="p-4 bg-white border-t border-black/10 flex gap-3">
                <button 
                  onClick={() => {
                    setSelectedProgram(null);
                    alert('글로벌 상담 신청 정식으로 완료하였습니다. 담당 부서에서 메일로 추가 사항을 1~2일 내에 송신합니다.');
                  }}
                  className="flex-1 bg-[#FF4D00] hover:bg-black text-white py-2.5 rounded-none text-xs font-bold uppercase tracking-wider font-mono cursor-pointer transition-colors"
                >
                  APPLY CONSULTATION
                </button>
                <button 
                  onClick={() => setSelectedProgram(null)}
                  className="px-4 py-2.5 border border-black/10 text-xs font-bold uppercase tracking-wider font-mono hover:bg-[#F1F1F1] transition-colors rounded-none"
                >
                  CLOSE
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Footer / Balanced Statistical Rail */}
      <footer className="w-full bg-black text-white px-6 py-10 flex flex-col gap-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-white border-b border-white/10 pb-10">
          <div className="flex flex-col justify-center">
            <p className="text-[9px] uppercase tracking-[0.2em] text-white/50 mb-1.5 font-mono font-bold">01 — CAMPUS AREA</p>
            <p className="text-xl font-light font-mono text-[#FF4D00]">650,400 <span className="text-xs text-white/40 font-normal">M2</span></p>
          </div>
          <div className="flex flex-col justify-center border-l md:border-l border-white/10 pl-6">
            <p className="text-[9px] uppercase tracking-[0.2em] text-white/50 mb-1.5 font-mono font-bold">02 — ESTABLISHED</p>
            <p className="text-xl font-light font-sans font-bold">SINCE 1947</p>
          </div>
          <div className="flex flex-col justify-center border-l border-white/10 pl-6">
            <p className="text-[9px] uppercase tracking-[0.2em] text-white/50 mb-1.5 font-mono font-bold">03 — INSTITUTION CODE</p>
            <p className="text-xl font-light font-mono text-white/70">CJU-W01</p>
          </div>
          <div className="flex flex-col justify-center border-l border-white/10 pl-6">
            <p className="text-[9px] uppercase tracking-[0.2em] text-white/50 mb-1.5 font-mono font-bold">04 — SYSTEM STATUS</p>
            <div className="flex items-center space-x-2 mt-1">
              <div className="w-2 h-2 rounded-full bg-[#FF4D00] animate-pulse"></div>
              <p className="text-[11px] uppercase tracking-[0.15em] font-bold font-mono text-white/90">PORTAL ACTIVE</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-6">
          <div className="space-y-1">
            <span className="text-white text-lg font-black tracking-tighter uppercase">CJU<span className="text-[#FF4D00]">.</span></span>
            <p className="text-white/60 text-[11px] leading-relaxed">충청북도 청주시 청원구 대성로 298 / 대표전화: 043-229-8114</p>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-[11px] uppercase font-mono tracking-widest text-white/60">
            <a className="hover:text-[#FF4D00] transition-colors" href="#privacy" onClick={(e) => { e.preventDefault(); alert('개인정보처리방침 규정을 확인합니다.'); }}>Privacy Policy</a>
            <a className="hover:text-[#FF4D00] transition-colors" href="#contact" onClick={(e) => { e.preventDefault(); alert('대표전화: 043-229-8114\n언제든 연락해 주십시오.'); }}>Contact Us</a>
            <a className="hover:text-[#FF4D00] transition-colors" href="#directions" onClick={(e) => { e.preventDefault(); onNavigateTab('map'); }}>Directions</a>
          </div>
        </div>

        <p className="text-white/30 text-[9px] font-mono tracking-widest uppercase">
          © 2026 CHEONGJU UNIVERSITY. ALL RIGHTS RESERVED. EXECUTED THROUGH GEOMETRIC BALANCE STRUCTURAL FRAMEWORK.
        </p>
      </footer>
    </div>
  );
}
