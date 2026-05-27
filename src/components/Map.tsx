import React, { useState, useMemo, FormEvent } from 'react';
import { BUILDINGS } from '../data';
import { CampusBuilding } from '../types';
import { Search, MapPin, Compass, Navigation, X, Layers, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function CampusMap() {
  const [mapQuery, setMapQuery] = useState('');
  const [selectedBuilding, setSelectedBuilding] = useState<CampusBuilding | null>(BUILDINGS[0]);
  
  // Navigation Router states
  const [routeFrom, setRouteFrom] = useState<string>('');
  const [routeTo, setRouteTo] = useState<string>('');
  const [showRoutePreview, setShowRoutePreview] = useState(false);

  // Search filter for buildings OR facilities inside building floors
  const filteredBuildings = useMemo(() => {
    const clean = mapQuery.trim().toLowerCase();
    if (!clean) return BUILDINGS;
    return BUILDINGS.filter((building) => {
      // Matches building name or number
      if (building.name.toLowerCase().includes(clean) || building.number.includes(clean)) {
        return true;
      }
      // Matches any facility inside the building floors
      return building.floors.some((f) =>
        f.facilities.some((fac) => fac.toLowerCase().includes(clean))
      );
    });
  }, [mapQuery]);

  // Handle click on marker
  const handleMarkerClick = (building: CampusBuilding) => {
    setSelectedBuilding(building);
    setMapQuery('');
  };

  // Find Route simulation
  const handleFindRoute = (e: FormEvent) => {
    e.preventDefault();
    if (!routeFrom || !routeTo) {
      alert('출발지와 도착지 건물을 지정하십시오.');
      return;
    }
    if (routeFrom === routeTo) {
      alert('출발지와 도착지 건물이 동일합니다.');
      return;
    }
    setShowRoutePreview(true);
  };

  const currentRouteDetails = useMemo(() => {
    if (!showRoutePreview) return null;
    const bFrom = BUILDINGS.find((b) => b.id === routeFrom);
    const bTo = BUILDINGS.find((b) => b.id === routeTo);
    if (!bFrom || !bTo) return null;

    const dx = bTo.coordinateX - bFrom.coordinateX;
    const dy = bTo.coordinateY - bFrom.coordinateY;
    const dist = Math.round(Math.sqrt(dx * dx + dy * dy) * 8); 
    const mins = Math.max(1, Math.round(dist / 80)); 

    return {
      fromName: bFrom.name,
      toName: bTo.name,
      distance: dist,
      duration: mins,
    };
  }, [showRoutePreview, routeFrom, routeTo]);

  return (
    <div className="px-6 py-10 pb-28 max-w-3xl mx-auto animate-fade-in space-y-8 bg-geom-bg text-geom-text">
      {/* Title */}
      <div className="border-b border-black/10 pb-6 mb-4">
        <h2 className="text-[12px] uppercase tracking-[0.2em] font-mono font-bold text-[#FF4D00]">05 — GEOMETRIC POSITIONING</h2>
        <h1 className="text-3xl font-light text-black tracking-tight leading-tight mt-1">
          CJU 스마트 <span className="font-bold italic">캠퍼스 가이드.</span>
        </h1>
      </div>

      {/* Interactive SVG Campus Map */}
      <div className="bg-[#F1F1F1] rounded-none p-5 border border-black/10 relative overflow-hidden">
        <h3 className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#FF4D00] mb-4 flex items-center gap-2">
          <Compass className="w-4 h-4" /> 05.1 — VECTOR DIAGRAM / 대학 교정 모식도
        </h3>

        {/* The Map Stage */}
        <div className="relative w-full aspect-[4/3] bg-white rounded-none border border-black/15 overflow-hidden shadow-inner">
          {/* Custom Vector Lines simulating academic pathways/lakes */}
          <svg className="absolute inset-0 w-full h-full text-black/10 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
            <path d="M 50 10 Q 75 30 50 75 T 10 90" fill="none" stroke="currentColor" strokeWidth="4" strokeDasharray="4 4" />
            <path d="M 20 40 C 40 40 50 60 80 50" fill="none" stroke="currentColor" strokeWidth="3" />
            <circle cx="50" cy="50" r="25" fill="none" stroke="currentColor" strokeWidth="1" />
            
            {/* Campus Central Lawn pond or landmark */}
            <rect x="42" y="24" width="16" height="8" fill="#F1F1F1" stroke="currentColor" strokeWidth="1" />
            <text x="50" y="29.5" fontSize="5" fill="currentColor" textAnchor="middle" fontFamily="monospace" fontWeight="bold">LAWN_CENTER</text>
            
            {/* Interactive route path if active */}
            {showRoutePreview && currentRouteDetails && (
              (() => {
                const bFrom = BUILDINGS.find((b) => b.id === routeFrom);
                const bTo = BUILDINGS.find((b) => b.id === routeTo);
                if (bFrom && bTo) {
                  return (
                    <line 
                      x1={`${bFrom.coordinateX}%`} 
                      y1={`${bFrom.coordinateY}%`} 
                      x2={`${bTo.coordinateX}%`} 
                      y2={`${bTo.coordinateY}%`} 
                      stroke="#FF4D00" 
                      strokeWidth="3" 
                      strokeLinecap="square"
                      strokeDasharray="4 4"
                    />
                  );
                }
                return null;
              })()
            )}
          </svg>

          {/* Building Marker Plotters */}
          {BUILDINGS.map((building) => {
            const isSelected = selectedBuilding?.id === building.id;
            const isRouteNode = showRoutePreview && (routeFrom === building.id || routeTo === building.id);
            
            return (
              <button
                key={building.id}
                onClick={() => handleMarkerClick(building)}
                style={{
                  left: `${building.coordinateX}%`,
                  top: `${building.coordinateY}%`
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group cursor-pointer"
              >
                {/* Marker Pin */}
                <div 
                  className={`p-1 border transition-all ${
                    isSelected 
                      ? 'bg-[#FF4D00] border-black scale-110 text-white shadow-md' 
                      : isRouteNode
                      ? 'bg-black text-white border-white scale-105'
                      : 'bg-white border-black/30 text-black hover:bg-[#FF4D00] hover:text-white'
                  }`}
                  title={building.name}
                >
                  <MapPin className="w-3 h-3" />
                </div>

                {/* Building Badge number */}
                <span className={`px-1 py-0.5 rounded-none text-[8px] font-mono font-bold mt-1 text-center shadow-sm border whitespace-nowrap block select-none ${
                  isSelected 
                    ? 'bg-[#FF4D00] text-white border-black' 
                    : 'bg-white text-black border-black/10 group-hover:border-black/30'
                }`}>
                  {building.number}·{building.name.split('(')[0]}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-2 text-[9px] font-mono text-black/40 text-right uppercase tracking-widest">
          ※ TAP THE MARKERS ABOVE TO INITIALIZE BUILDING INDICES AND FLOORS STATUS CHANNELS.
        </div>
      </div>

      {/* Search and Route Manager Tabs */}
      <div className="bg-white p-6 rounded-none border border-black/10 space-y-5">
        <h3 className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#FF4D00] border-b border-black/5 pb-3">
          05.2 — INTERACTIVE ROUTING & SERVICE INDEX
        </h3>

        {/* Building/Facility Search */}
        <div className="space-y-2">
          <label className="text-[10px] font-mono font-bold uppercase text-black/50">SEARCH UTILITIES / 건물 및 기능 색인</label>
          <div className="relative">
            <input
              type="text"
              placeholder="시설명 또는 학과(예: 반도체, 서점, 행정실, 식당)를 입력하십시오"
              value={mapQuery}
              onChange={(e) => {
                setMapQuery(e.target.value);
                setShowRoutePreview(false); 
              }}
              className="w-full px-4 py-3 pl-11 bg-[#F7F7F7] text-xs rounded-none border border-black/15 focus:outline-none focus:border-[#FF4D00] transition-all font-mono text-black"
            />
            <Search className="w-3.5 h-3.5 text-black/40 absolute left-4 top-1/2 -translate-y-1/2" />
          </div>

          {/* Quick List Result */}
          {mapQuery && (
            <div className="space-y-1 max-h-48 overflow-y-auto border border-black/15 p-2 bg-[#F7F7F7] rounded-none font-mono text-xs">
              {filteredBuildings.map((b) => (
                <button
                  key={b.id}
                  onClick={() => {
                    setSelectedBuilding(b);
                    setMapQuery('');
                  }}
                  className="w-full text-left px-3 py-2 hover:bg-black hover:text-white rounded-none text-black flex justify-between items-center transition-all cursor-pointer border border-transparent hover:border-black/5"
                >
                  <span className="font-bold">{b.number}관. {b.name}</span>
                  <span className="text-[9px] opacity-60 font-normal">{b.description.substring(0, 24)}...</span>
                </button>
              ))}
              {filteredBuildings.length === 0 && (
                <p className="text-center text-[10px] text-black/50 py-4 uppercase">NO VALUE MATCHED / 색인 오류</p>
              )}
            </div>
          )}
        </div>

        {/* Route Router form */}
        <div className="bg-[#F7F7F7] p-5 rounded-none border border-black/10 space-y-4">
          <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest text-black flex items-center gap-1.5 border-b border-black/5 pb-2">
            <Navigation className="w-3.5 h-3.5 text-[#FF4D00]" /> 05.3 — ROUTING CONSOLE / 최적 도보 길찾기
          </h4>

          <form onSubmit={handleFindRoute} className="grid grid-cols-2 gap-4 text-xs font-mono">
            <div className="space-y-1">
              <label className="text-black/50 font-bold">출발 교사 (FROM)</label>
              <select
                value={routeFrom}
                onChange={(e) => {
                  setRouteFrom(e.target.value);
                  setShowRoutePreview(false);
                }}
                className="w-full p-2.5 bg-white border border-black/15 focus:outline-none focus:border-[#FF4D00] rounded-none cursor-pointer text-xs"
              >
                <option value="">-- CHOOSE BASE --</option>
                {BUILDINGS.map((b) => (
                  <option key={b.id} value={b.id}>{b.number}관. {b.name.split('(')[0]}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-black/50 font-bold">도착 교사 (TARGET / TO)</label>
              <select
                value={routeTo}
                onChange={(e) => {
                  setRouteTo(e.target.value);
                  setShowRoutePreview(false);
                }}
                className="w-full p-2.5 bg-white border border-black/15 focus:outline-none focus:border-[#FF4D00] rounded-none cursor-pointer text-xs"
              >
                <option value="">-- CHOOSE DESTINATION --</option>
                {BUILDINGS.map((b) => (
                  <option key={b.id} value={b.id}>{b.number}관. {b.name.split('(')[0]}</option>
                ))}
              </select>
            </div>

            <div className="col-span-2 pt-1">
              <button
                type="submit"
                className="w-full py-2.5 bg-black hover:bg-[#FF4D00] text-white font-bold rounded-none text-center font-mono text-[10px] uppercase tracking-widest cursor-pointer transition-colors"
              >
                COMPUTATE PATH / 경로 산출
              </button>
            </div>
          </form>

          {/* Route details drawer if computed */}
          <AnimatePresence>
            {showRoutePreview && currentRouteDetails && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-white border border-black/10 p-4 rounded-none space-y-2 mt-2"
              >
                <div className="flex justify-between items-center text-[10px] font-mono font-bold text-[#FF4D00] uppercase tracking-wider">
                  <span>ROUTING RESULT</span>
                  <button 
                    onClick={() => {
                      setShowRoutePreview(false);
                      setRouteFrom('');
                      setRouteTo('');
                    }}
                    className="p-1 hover:bg-[#F1F1F1] rounded-none border border-black/5"
                  >
                    <X className="w-3.5 h-3.5 text-black" />
                  </button>
                </div>
                <div className="flex items-center gap-2 text-black text-xs font-bold py-1">
                  <span>{currentRouteDetails.fromName.split('(')[0]}</span>
                  <ArrowRight className="w-4 h-4 text-[#FF4D00]" />
                  <span>{currentRouteDetails.toName.split('(')[0]}</span>
                </div>
                <div className="flex gap-6 text-[10px] font-mono text-black/50 border-t border-black/5 pt-2">
                  <span>DISTANCE: <strong className="text-black font-sans font-bold text-xs">{currentRouteDetails.distance}m</strong></span>
                  <span>ESTIMATED TIME: <strong className="text-[#FF4D00] font-sans font-bold text-xs">{currentRouteDetails.duration} MINS</strong></span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Dynamic Building Directory Details Panel */}
      <AnimatePresence>
        {selectedBuilding && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            className="bg-white p-6 rounded-none border border-black/10 space-y-5"
          >
            {/* Header info */}
            <div className="flex justify-between items-start border-b border-black/10 pb-4">
              <div>
                <span className="bg-black text-white text-[9px] font-mono font-bold uppercase tracking-widest px-2 py-0.5 rounded-none">
                  BUILDING REF NO. 0{selectedBuilding.number}
                </span>
                <h3 className="text-lg font-bold text-black mt-2 font-sans">{selectedBuilding.name}</h3>
              </div>
              <button
                onClick={() => setSelectedBuilding(null)}
                className="p-1 hover:bg-[#F1F1F1] rounded-none border border-black/10 text-black cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-black/70 leading-relaxed font-sans italic pr-1">
              &quot;{selectedBuilding.description}&quot;
            </p>

            {/* Folder Tab-like floor directory details */}
            <div className="space-y-4">
              <h4 className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#FF4D00] flex items-center gap-2">
                <Layers className="w-3.5 h-3.5" /> 05.4 — POSITION LAYOUTS / 층별 학부시설 정보
              </h4>

              <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                {selectedBuilding.floors.map((fl) => (
                  <div key={fl.floor} className="p-3.5 bg-[#F1F1F1] rounded-none border border-black/5 flex items-start gap-4 text-xs font-mono">
                    <span className="w-12 text-white font-bold bg-black text-center py-1 text-[10px] select-none block shrink-0">
                      {fl.floor}
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {fl.facilities.map((fac) => (
                        <span key={fac} className="bg-white px-2 py-0.5 border border-black/5 text-black text-[10px] font-bold font-sans">
                          {fac}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick action buttons within Building detail panel */}
            <div className="pt-4 border-t border-black/10 flex justify-end gap-2 font-mono text-[9px] tracking-widest">
              <button
                onClick={() => {
                  setRouteFrom(selectedBuilding.id);
                  alert(`'${selectedBuilding.name.split('(')[0]}'을 길찾기 출발지로 앙코르 지정하셨습니다.`);
                }}
                className="px-4 py-2 hover:bg-[#F1F1F1] border border-black/10 rounded-none font-bold text-black cursor-pointer uppercase transition-colors"
              >
                SET FROM / 출발
              </button>
              <button
                onClick={() => {
                  setRouteTo(selectedBuilding.id);
                  alert(`'${selectedBuilding.name.split('(')[0]}'을 길찾기 도착지로 앙코르 지정하셨습니다.`);
                }}
                className="px-4 py-2 hover:bg-[#F1F1F1] border border-black/10 rounded-none font-bold text-black cursor-pointer uppercase transition-colors"
              >
                SET TO / 도착
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
