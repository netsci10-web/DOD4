/**
 * DSD Astronomical Observation Dashboard
 * Premium single-page full-stack interface with precise astronomical metrics
 */

import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import SunCalc from 'suncalc';
import L from 'leaflet';
import {
  Sun,
  Moon,
  Cloud,
  Navigation,
  Search,
  RefreshCw,
  Calendar,
  Edit2,
  Check,
  X,
  Clock,
  Compass,
  Info,
  Star,
  MapPin,
  Compass as CompassIcon,
  Wind,
  Droplets,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  SunDim,
  Sparkles
} from 'lucide-react';
import { Location, WeatherHour, WeatherDay } from './types';
import {
  PastelClockIcon,
  PastelGlobeIcon,
  PastelCloudMoonDoodle,
  PastelSparklesDoodle,
  PastelSleepingMoonIcon,
  PastelThermometerIcon,
  PastelWindIcon,
  PastelCompassMiniIcon,
  PastelCloudDoodle,
  PastelHorizonSunIcon,
  PastelCompassIcon,
  PastelAstroStarIcon,
  PastelMoonIcon,
  PastelNavHomeIcon,
  PastelNavMoonIcon,
  PastelNavWeatherIcon,
  PastelNavPlanetsIcon,
  PastelNavMapIcon,
  PastelTelescopeDoodle,
  PastelSmilingMoonCloudDoodle,
  PastelSunSmileIcon,
  PastelDropletIcon,
  PastelLeafDropIcon,
  PastelTinyMoonIcon,
  PastelTinyStarIcon,
  PastelMiniCloudMoonIcon,
  PastelMiniCloudIcon
} from './components/PastelIcons';
import { PlanetsView } from './components/PlanetsView';


// Famous Korean astronomy/observatory spots
const DEFAULT_LOCATIONS: Location[] = [
  { name: '창원 삼계초등학교', lat: 35.2443, lng: 128.5085 },
  { name: '소백산 천문대', lat: 36.9348, lng: 128.4485 },
  { name: '보현산 천문대', lat: 36.1648, lng: 128.9760 }
];

// Korean Lunar month beginnings for 2025 - 2027
interface LunarNewMoon {
  solarDateStr: string; // YYYY-MM-DD
  lunarYear: number;
  lunarMonth: number;
  isLeap: boolean;
}

const LUNAR_NEW_MOONS: LunarNewMoon[] = [
  // 2025
  { solarDateStr: "2024-12-31", lunarYear: 2024, lunarMonth: 11, isLeap: false },
  { solarDateStr: "2025-01-29", lunarYear: 2025, lunarMonth: 1, isLeap: false },
  { solarDateStr: "2025-02-28", lunarYear: 2025, lunarMonth: 2, isLeap: false },
  { solarDateStr: "2025-03-29", lunarYear: 2025, lunarMonth: 3, isLeap: false },
  { solarDateStr: "2025-04-28", lunarYear: 2025, lunarMonth: 4, isLeap: false },
  { solarDateStr: "2025-05-27", lunarYear: 2025, lunarMonth: 5, isLeap: false },
  { solarDateStr: "2025-06-25", lunarYear: 2025, lunarMonth: 6, isLeap: false },
  { solarDateStr: "2025-07-25", lunarYear: 2025, lunarMonth: 6, isLeap: true }, // Leap 6
  { solarDateStr: "2025-08-23", lunarYear: 2025, lunarMonth: 7, isLeap: false },
  { solarDateStr: "2025-09-22", lunarYear: 2025, lunarMonth: 8, isLeap: false },
  { solarDateStr: "2025-10-21", lunarYear: 2025, lunarMonth: 9, isLeap: false },
  { solarDateStr: "2025-11-20", lunarYear: 2025, lunarMonth: 10, isLeap: false },
  { solarDateStr: "2025-12-20", lunarYear: 2025, lunarMonth: 11, isLeap: false },
  { solarDateStr: "2026-01-18", lunarYear: 2025, lunarMonth: 12, isLeap: false },
  // 2026
  { solarDateStr: "2026-02-17", lunarYear: 2026, lunarMonth: 1, isLeap: false },
  { solarDateStr: "2026-03-19", lunarYear: 2026, lunarMonth: 2, isLeap: false },
  { solarDateStr: "2026-04-17", lunarYear: 2026, lunarMonth: 3, isLeap: false },
  { solarDateStr: "2026-05-17", lunarYear: 2026, lunarMonth: 4, isLeap: false },
  { solarDateStr: "2026-06-16", lunarYear: 2026, lunarMonth: 5, isLeap: false },
  { solarDateStr: "2026-07-15", lunarYear: 2026, lunarMonth: 6, isLeap: false },
  { solarDateStr: "2026-08-13", lunarYear: 2026, lunarMonth: 7, isLeap: false },
  { solarDateStr: "2026-09-11", lunarYear: 2026, lunarMonth: 8, isLeap: false },
  { solarDateStr: "2026-10-11", lunarYear: 2026, lunarMonth: 9, isLeap: false },
  { solarDateStr: "2026-11-10", lunarYear: 2026, lunarMonth: 10, isLeap: false },
  { solarDateStr: "2026-12-10", lunarYear: 2026, lunarMonth: 11, isLeap: false },
  // 2027
  { solarDateStr: "2027-01-08", lunarYear: 2026, lunarMonth: 12, isLeap: false },
  { solarDateStr: "2027-02-07", lunarYear: 2027, lunarMonth: 1, isLeap: false },
  { solarDateStr: "2027-03-08", lunarYear: 2027, lunarMonth: 2, isLeap: false },
  { solarDateStr: "2027-04-07", lunarYear: 2027, lunarMonth: 3, isLeap: false },
  { solarDateStr: "2027-05-06", lunarYear: 2027, lunarMonth: 4, isLeap: false },
  { solarDateStr: "2027-06-05", lunarYear: 2027, lunarMonth: 5, isLeap: false },
  { solarDateStr: "2027-07-04", lunarYear: 2027, lunarMonth: 6, isLeap: false },
  { solarDateStr: "2027-08-02", lunarYear: 2027, lunarMonth: 7, isLeap: false },
  { solarDateStr: "2027-08-31", lunarYear: 2027, lunarMonth: 8, isLeap: false },
  { solarDateStr: "2027-09-30", lunarYear: 2027, lunarMonth: 9, isLeap: false },
  { solarDateStr: "2027-10-30", lunarYear: 2027, lunarMonth: 10, isLeap: false },
  { solarDateStr: "2027-11-29", lunarYear: 2027, lunarMonth: 11, isLeap: false },
  { solarDateStr: "2027-12-28", lunarYear: 2027, lunarMonth: 12, isLeap: false },
];

/**
 * Robust conversion from Solar (Gregorian) date to Korean Lunar date using reference table.
 */
function getLunarDate(solarDate: Date): { lunarYear: number; lunarMonth: number; lunarDay: number; isLeap: boolean } {
  const targetMidnight = new Date(solarDate.getFullYear(), solarDate.getMonth(), solarDate.getDate());
  
  let latestNewMoon: LunarNewMoon | null = null;
  let latestNewMoonDate: Date | null = null;
  
  for (const nm of LUNAR_NEW_MOONS) {
    const [y, m, d] = nm.solarDateStr.split('-').map(Number);
    const nmDate = new Date(y, m - 1, d);
    if (nmDate <= targetMidnight) {
      if (!latestNewMoonDate || nmDate > latestNewMoonDate) {
        latestNewMoon = nm;
        latestNewMoonDate = nmDate;
      }
    }
  }
  
  if (!latestNewMoon || !latestNewMoonDate) {
    return { lunarYear: solarDate.getFullYear(), lunarMonth: solarDate.getMonth() + 1, lunarDay: 1, isLeap: false };
  }
  
  const diffTime = targetMidnight.getTime() - latestNewMoonDate.getTime();
  const diffDays = Math.round(diffTime / 86400000);
  const lunarDay = diffDays + 1;
  
  return {
    lunarYear: latestNewMoon.lunarYear,
    lunarMonth: latestNewMoon.lunarMonth,
    lunarDay,
    isLeap: latestNewMoon.isLeap
  };
}

/**
 * Calculates Moon Constellation (Zodiac sign) based on ecliptic longitude
 */
function getMoonConstellation(date: Date): string {
  // Epoch J2000.0 (January 1, 2000 at 12:00 UTC)
  const epoch = new Date(Date.UTC(2000, 0, 1, 12, 0, 0));
  const diffMs = date.getTime() - epoch.getTime();
  const d = diffMs / (1000 * 60 * 60 * 24); // days since epoch
  
  // Moon mean longitude (L) in degrees and Moon mean anomaly (M)
  let L = 218.316 + 13.176396 * d;
  let M = 134.963 + 13.064993 * d;
  
  // Correction for eccentricity
  const rad = Math.PI / 180;
  let longitude = L + 6.289 * Math.sin(M * rad);
  
  // Normalize to [0, 360)
  longitude = longitude % 360;
  if (longitude < 0) longitude += 360;
  
  const zodiacs = [
    { name: "양자리", min: 0, max: 30 },
    { name: "황소자리", min: 30, max: 60 },
    { name: "쌍둥이자리", min: 60, max: 90 },
    { name: "게자리", min: 90, max: 120 },
    { name: "사자자리", min: 120, max: 150 },
    { name: "처녀자리", min: 150, max: 180 },
    { name: "천칭자리", min: 180, max: 210 },
    { name: "전갈자리", min: 210, max: 240 },
    { name: "궁수자리", min: 240, max: 270 },
    { name: "염소자리", min: 270, max: 300 },
    { name: "물병자리", min: 300, max: 330 },
    { name: "물고기자리", min: 330, max: 360 },
  ];
  
  const found = zodiacs.find(z => longitude >= z.min && longitude < z.max);
  return found ? found.name : "양자리";
}

/**
 * Normalizes moon phase into Korean descriptions
 */
function getMoonPhaseName(phase: number): string {
  if (phase < 0.02 || phase > 0.98) return "삭 (신월)";
  if (phase >= 0.02 && phase < 0.23) return "초승달";
  if (phase >= 0.23 && phase <= 0.27) return "상현달";
  if (phase > 0.27 && phase < 0.48) return "상현 이후";
  if (phase >= 0.48 && phase <= 0.52) return "보름달 (망)";
  if (phase > 0.52 && phase < 0.73) return "하현 이전";
  if (phase >= 0.73 && phase <= 0.77) return "하현달";
  return "그믐달";
}

/**
 * Calculates Local Sidereal Time (LST) based on longitude and date
 */
function calculateLST(date: Date, longitudeDeg: number): string {
  const time = date.getTime();
  const julianDate = (time / 86400000) + 2440587.5;
  const T = (julianDate - 2451545.0) / 36525.0;
  
  let gmst = 280.46061837 + 360.98564736629 * (julianDate - 2451545.0) + 0.000387933 * T * T - T * T * T / 38710000;
  gmst = gmst % 360;
  if (gmst < 0) gmst += 360;
  
  let lstDegrees = gmst + longitudeDeg;
  lstDegrees = lstDegrees % 360;
  if (lstDegrees < 0) lstDegrees += 360;
  
  const lstHoursTotal = lstDegrees / 15;
  const hrs = Math.floor(lstHoursTotal);
  const mins = Math.floor((lstHoursTotal - hrs) * 60);
  const secs = Math.floor(((lstHoursTotal - hrs) * 60 - mins) * 60);
  
  return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/**
 * Floating format helper for coordinates (Degrees Minutes Seconds)
 */
function convertToDMS(deg: number, isLat: boolean): string {
  const absolute = Math.abs(deg);
  const d = Math.floor(absolute);
  const m = Math.floor((absolute - d) * 60);
  const s = ((absolute - d - m / 60) * 3600).toFixed(1);
  const direction = isLat ? (deg >= 0 ? "N" : "S") : (deg >= 0 ? "E" : "W");
  return `${d}° ${m}' ${s}" ${direction}`;
}

/**
 * Formats standard wind direction in degrees to simple Korean directions
 */
function getWindDirectionKo(deg: number): string {
  const directions = ["북", "북동", "동", "남동", "남", "남서", "서", "북서"];
  const index = Math.round(((deg % 360) / 45)) % 8;
  return directions[index];
}

/**
 * Returns text descriptions for 7Timer! metrics
 */
function getSeeingDescription(idx: number): string {
  if (idx <= 2) return "매우 좋음";
  if (idx <= 4) return "좋음";
  if (idx <= 6) return "보통";
  return "나쁨";
}

function getTransparencyDescription(idx: number): string {
  if (idx <= 2) return "매우 투명";
  if (idx <= 4) return "투명함";
  if (idx <= 6) return "보통";
  return "흐림";
}

/**
 * Calculates dew point temperature using Magnus-Tetens formula approximation
 */
function calculateDewPoint(temp: number, humidity: number): number {
  if (humidity <= 0) return temp - 30; // safety fallback
  const b = 17.67;
  const c = 243.5;
  const gamma = ((b * temp) / (c + temp)) + Math.log(humidity / 100);
  return (c * gamma) / (b - gamma);
}

// Click-adjust helpers for picker headers declared globally to prevent re-creation
const ScrollColumn = ({
  options,
  value,
  onChange,
  onPrev,
  onNext,
  label,
  variant = 'dark'
}: {
  options: number[];
  value: number;
  onChange: (v: number) => void;
  onPrev?: () => void;
  onNext?: () => void;
  label: string;
  variant?: 'dark' | 'pastel';
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [localValue, setLocalValue] = useState(value);
  const isProgrammaticScroll = useRef(false);
  const scrollTimeout = useRef<any>(null);
  const programmaticTimeout = useRef<any>(null);

  // Sync internal value with parent
  useEffect(() => {
    setLocalValue(value);
    if (containerRef.current) {
      const idx = options.indexOf(value);
      if (idx !== -1) {
        const targetScrollTop = idx * 32;
        // Avoid fighting with ongoing user scrolling if already close
        if (Math.abs(containerRef.current.scrollTop - targetScrollTop) > 2) {
          isProgrammaticScroll.current = true;
          
          if (programmaticTimeout.current) clearTimeout(programmaticTimeout.current);
          
          containerRef.current.scrollTo({
            top: targetScrollTop,
            behavior: 'smooth'
          });
          
          programmaticTimeout.current = setTimeout(() => {
            isProgrammaticScroll.current = false;
          }, 350); // allow smooth scroll animation to finish
        }
      }
    }
  }, [value, options]);

  const handleScroll = () => {
    if (isProgrammaticScroll.current) return;
    if (!containerRef.current) return;

    // Fast visual feedback on scrolling
    const index = Math.round(containerRef.current.scrollTop / 32);
    if (index >= 0 && index < options.length) {
      const newVal = options[index];
      if (newVal !== localValue) {
        setLocalValue(newVal);
      }
    }

    // Debounce the heavy parent update
    if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
    scrollTimeout.current = setTimeout(() => {
      const index = Math.round(containerRef.current!.scrollTop / 32);
      if (index >= 0 && index < options.length) {
        const newVal = options[index];
        if (newVal !== value) {
          onChange(newVal);
        }
      }
    }, 150);
  };

  useEffect(() => {
    return () => {
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
      if (programmaticTimeout.current) clearTimeout(programmaticTimeout.current);
    };
  }, []);

  const handlePrev = () => {
    const idx = options.indexOf(value);
    if (idx > 0) {
      onChange(options[idx - 1]);
    } else if (onPrev) {
      onPrev();
    }
  };

  const handleNext = () => {
    const idx = options.indexOf(value);
    if (idx < options.length - 1) {
      onChange(options[idx + 1]);
    } else if (onNext) {
      onNext();
    }
  };

  if (variant === 'pastel') {
    return (
      <div className="flex flex-col items-center flex-1 min-w-[66px]" id={`wheel-scroller-${label}`}>
        <div className="relative w-full rounded-[20px] border-[1.8px] border-[#4B5568] bg-gradient-to-b from-[#E5EAF2] via-white to-[#DCE3ED] shadow-inner overflow-hidden flex flex-col">
          <button
            type="button"
            onClick={handlePrev}
            aria-label={`${label} 이전`}
            className="w-full h-4 flex items-center justify-center text-[9px] text-[#7A8396] hover:text-[#1E2433] hover:bg-black/5 cursor-pointer transition-colors z-20"
            id={`btn-wheel-prev-${label}`}
          >
            ▲
          </button>
          <div className="relative w-full h-[96px] flex flex-col justify-center">
            <div className="absolute left-0.5 right-0.5 h-8 top-1/2 -translate-y-1/2 bg-[#7E70E8] border-[1.8px] border-[#1E2433] rounded-xl shadow-[0_2px_0_rgba(30,36,51,0.16)] pointer-events-none z-0" />
            <div
              ref={containerRef}
              onScroll={handleScroll}
              className="h-full overflow-y-auto scroll-smooth py-[32px] scrollbar-none relative z-10"
              style={{ scrollSnapType: 'y mandatory' }}
            >
              {options.map((opt) => (
                <div
                  key={opt}
                  onClick={() => onChange(opt)}
                  className="h-8 flex items-center justify-center select-none cursor-pointer"
                  style={{ scrollSnapAlign: 'center', height: '32px' }}
                >
                  <span
                    className={
                      opt === localValue
                        ? 'text-white font-black text-[15px] font-mono tabular-nums tracking-tight'
                        : 'text-[#596275] font-bold text-[13px] font-mono tabular-nums hover:text-[#1E2433]'
                    }
                  >
                    {opt}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <button
            type="button"
            onClick={handleNext}
            aria-label={`${label} 다음`}
            className="w-full h-4 flex items-center justify-center text-[9px] text-[#7A8396] hover:text-[#1E2433] hover:bg-black/5 cursor-pointer transition-colors z-20"
            id={`btn-wheel-next-${label}`}
          >
            ▼
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center flex-1" id={`wheel-scroller-${label}`}>
      <div className="flex items-center gap-1.5 mb-1">
        <button
          onClick={handlePrev}
          className="text-[10px] text-gray-500 hover:text-white cursor-pointer active:scale-95 px-1 py-0.5 bg-white/5 rounded"
          id={`btn-wheel-prev-${label}`}
        >
          ▲
        </button>
        <span className="text-[10px] text-gray-400 font-mono tracking-wider font-semibold uppercase">{label}</span>
        <button
          onClick={handleNext}
          className="text-[10px] text-gray-500 hover:text-white cursor-pointer active:scale-95 px-1 py-0.5 bg-white/5 rounded"
          id={`btn-wheel-next-${label}`}
        >
          ▼
        </button>
      </div>
      <div className="relative w-full h-[96px] bg-[#0c182c] rounded-2xl overflow-hidden border border-gray-800/80 flex flex-col justify-center">
        <div className="absolute left-0 right-0 h-8 top-1/2 -translate-y-1/2 bg-violet-500/10 border-y border-violet-500/35 pointer-events-none" />
        <div
          ref={containerRef}
          onScroll={handleScroll}
          className="h-full overflow-y-auto scroll-smooth py-[32px] scrollbar-none"
          style={{ scrollSnapType: 'y mandatory' }}
        >
          {options.map((opt) => (
            <div
              key={opt}
              onClick={() => onChange(opt)}
              className="h-8 flex items-center justify-center text-sm font-semibold select-none cursor-pointer"
              style={{ scrollSnapAlign: 'center', height: '32px' }}
            >
              <span className={opt === localValue ? 'text-violet-400 font-bold scale-110 tracking-tight transition-transform' : 'text-gray-500 opacity-60 hover:text-white'}>
                {opt}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

interface CloudDonutProps {
  low: number;
  mid: number;
  high: number;
  total: number;
  variant?: 'dark' | 'pastel' | 'pastel-compact';
}

const CloudDonutChart = ({ low, mid, high, total, variant = 'dark' }: CloudDonutProps) => {
  const isPastelStyle = variant === 'pastel' || variant === 'pastel-compact';
  const strokeWidth = isPastelStyle ? 6 : 5;
  const rHigh = 42;
  const cHigh = 2 * Math.PI * rHigh;
  const offsetHigh = cHigh * (1 - Math.min(100, Math.max(0, high)) / 100);

  const rMid = isPastelStyle ? 35 : 32;
  const cMid = 2 * Math.PI * rMid;
  const offsetMid = cMid * (1 - Math.min(100, Math.max(0, mid)) / 100);

  const rLow = isPastelStyle ? 28 : 22;
  const cLow = 2 * Math.PI * rLow;
  const offsetLow = cLow * (1 - Math.min(100, Math.max(0, low)) / 100);

  if (variant === 'pastel-compact') {
    return (
      <div className="flex items-center gap-2.5 w-full rounded-2xl bg-[#E8F8FF] border-[1.5px] border-[#B6E3FA] p-2.5">
        <div className="relative w-[78px] h-[78px] flex-shrink-0">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="46" fill="#E8F0F4" stroke="#1E2433" strokeWidth="2" />
            <circle cx="50" cy="50" r={rHigh} fill="none" stroke="rgba(217, 119, 230, 0.18)" strokeWidth={strokeWidth} />
            <circle cx="50" cy="50" r={rMid} fill="none" stroke="rgba(77, 166, 255, 0.18)" strokeWidth={strokeWidth} />
            <circle cx="50" cy="50" r={rLow} fill="none" stroke="rgba(56, 217, 185, 0.18)" strokeWidth={strokeWidth} />

            {high > 0 && (
              <circle
                cx="50"
                cy="50"
                r={rHigh}
                fill="none"
                stroke="#DC7CE6"
                strokeWidth={strokeWidth}
                strokeDasharray={cHigh}
                strokeDashoffset={offsetHigh}
                strokeLinecap="round"
                className="transition-all duration-700 ease-out"
              />
            )}
            {mid > 0 && (
              <circle
                cx="50"
                cy="50"
                r={rMid}
                fill="none"
                stroke="#4EA8FF"
                strokeWidth={strokeWidth}
                strokeDasharray={cMid}
                strokeDashoffset={offsetMid}
                strokeLinecap="round"
                className="transition-all duration-700 ease-out"
              />
            )}
            {low > 0 && (
              <circle
                cx="50"
                cy="50"
                r={rLow}
                fill="none"
                stroke="#3FD9BC"
                strokeWidth={strokeWidth}
                strokeDasharray={cLow}
                strokeDashoffset={offsetLow}
                strokeLinecap="round"
                className="transition-all duration-700 ease-out"
              />
            )}
            <circle cx="50" cy="50" r="23.5" fill="#FFFFFF" stroke="#1E2433" strokeWidth="2" />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-[7.5px] text-[#1E2433] font-black leading-none tracking-wider">TOTAL</span>
            <span className="text-[13px] font-black text-[#122646] font-mono tabular-nums mt-0.5 leading-none">{total}%</span>
          </div>
        </div>

        <div className="flex-1 min-w-0 space-y-1 text-[11px]">
          <div className="flex items-center justify-between gap-1">
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="w-2.5 h-2.5 rounded-full bg-[#DC7CE6] border-[1.5px] border-[#1E2433] shrink-0" />
              <span className="text-[#1E2433] font-extrabold truncate">상층</span>
            </div>
            <span className="font-mono tabular-nums font-black text-[#122646] shrink-0">{high}%</span>
          </div>
          <div className="flex items-center justify-between gap-1">
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="w-2.5 h-2.5 rounded-full bg-[#4EA8FF] border-[1.5px] border-[#1E2433] shrink-0" />
              <span className="text-[#1E2433] font-extrabold truncate">중층</span>
            </div>
            <span className="font-mono tabular-nums font-black text-[#122646] shrink-0">{mid}%</span>
          </div>
          <div className="flex items-center justify-between gap-1">
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="w-2.5 h-2.5 rounded-full bg-[#3FD9BC] border-[1.5px] border-[#1E2433] shrink-0" />
              <span className="text-[#1E2433] font-extrabold truncate">하층</span>
            </div>
            <span className="font-mono tabular-nums font-black text-[#122646] shrink-0">{low}%</span>
          </div>
          <div className="flex items-center justify-between gap-1 pt-1 mt-1 border-t border-[#BAE6FD]">
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="w-2.5 h-2.5 rounded-full bg-[#122646] border-[1.5px] border-[#1E2433] shrink-0" />
              <span className="text-[#122646] font-black truncate">종합</span>
            </div>
            <span className="font-mono tabular-nums font-black text-[#122646] shrink-0">{total}%</span>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'pastel') {
    return (
      <div className="flex flex-col sm:flex-row items-center gap-4 w-full">
        <div className="relative w-28 h-28 flex-shrink-0">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            {/* Outer dark comic border & soft track */}
            <circle cx="50" cy="50" r="46" fill="#E8F0F4" stroke="#1E2433" strokeWidth="1.8" />
            <circle cx="50" cy="50" r={rHigh} fill="none" stroke="rgba(217, 119, 230, 0.16)" strokeWidth={strokeWidth} />
            <circle cx="50" cy="50" r={rMid} fill="none" stroke="rgba(77, 166, 255, 0.16)" strokeWidth={strokeWidth} />
            <circle cx="50" cy="50" r={rLow} fill="none" stroke="rgba(56, 217, 185, 0.16)" strokeWidth={strokeWidth} />

            {/* High cloud arc */}
            <circle
              cx="50"
              cy="50"
              r={rHigh}
              fill="none"
              stroke="#DC7CE6"
              strokeWidth={strokeWidth}
              strokeDasharray={cHigh}
              strokeDashoffset={offsetHigh}
              strokeLinecap="round"
              className="transition-all duration-700 ease-out"
            />
            {/* Mid cloud arc */}
            <circle
              cx="50"
              cy="50"
              r={rMid}
              fill="none"
              stroke="#4EA8FF"
              strokeWidth={strokeWidth}
              strokeDasharray={cMid}
              strokeDashoffset={offsetMid}
              strokeLinecap="round"
              className="transition-all duration-700 ease-out"
            />
            {/* Low cloud arc */}
            <circle
              cx="50"
              cy="50"
              r={rLow}
              fill="none"
              stroke="#3FD9BC"
              strokeWidth={strokeWidth}
              strokeDasharray={cLow}
              strokeDashoffset={offsetLow}
              strokeLinecap="round"
              className="transition-all duration-700 ease-out"
            />
            {/* Inner white outlined circle */}
            <circle cx="50" cy="50" r="24" fill="#FFFFFF" stroke="#1E2433" strokeWidth="1.8" />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-[9px] text-[#1E2433] font-black leading-none tracking-wider">TOTAL</span>
            <span className="text-[19px] font-black text-[#1A202C] font-mono tabular-nums mt-0.5 leading-none">{total}%</span>
          </div>
        </div>

        <div className="flex-1 w-full space-y-2.5 text-left">
          <div className="flex items-center justify-between text-[12px]">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#DC7CE6] border-[1.5px] border-[#1E2433] shrink-0" />
              <span className="text-[#1E2433] font-bold">상층 (~6km 이상)</span>
            </div>
            <span className="font-mono tabular-nums font-black text-[#1A202C]">{high}%</span>
          </div>
          <div className="flex items-center justify-between text-[12px]">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#4EA8FF] border-[1.5px] border-[#1E2433] shrink-0" />
              <span className="text-[#1E2433] font-bold">중층 (2~6km 사이)</span>
            </div>
            <span className="font-mono tabular-nums font-black text-[#1A202C]">{mid}%</span>
          </div>
          <div className="flex items-center justify-between text-[12px]">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#3FD9BC] border-[1.5px] border-[#1E2433] shrink-0" />
              <span className="text-[#1E2433] font-bold">하층 (~2km 이하)</span>
            </div>
            <span className="font-mono tabular-nums font-black text-[#1A202C]">{low}%</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col sm:flex-row items-center gap-5 bg-black/45 p-4 rounded-2xl border border-white/5 w-full">
      <div className="relative w-24 h-24 flex-shrink-0">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r={rHigh} fill="none" stroke="rgba(168, 85, 247, 0.08)" strokeWidth={strokeWidth} />
          <circle cx="50" cy="50" r={rMid} fill="none" stroke="rgba(99, 102, 241, 0.08)" strokeWidth={strokeWidth} />
          <circle cx="50" cy="50" r={rLow} fill="none" stroke="rgba(6, 182, 212, 0.08)" strokeWidth={strokeWidth} />
          
          <circle 
            cx="50" 
            cy="50" 
            r={rHigh} 
            fill="none" 
            stroke="#a855f7" 
            strokeWidth={strokeWidth} 
            strokeDasharray={cHigh} 
            strokeDashoffset={offsetHigh} 
            strokeLinecap="round" 
            className="transition-all duration-1000 ease-out"
          />
          <circle 
            cx="50" 
            cy="50" 
            r={rMid} 
            fill="none" 
            stroke="#6366f1" 
            strokeWidth={strokeWidth} 
            strokeDasharray={cMid} 
            strokeDashoffset={offsetMid} 
            strokeLinecap="round" 
            className="transition-all duration-1000 ease-out"
          />
          <circle 
            cx="50" 
            cy="50" 
            r={rLow} 
            fill="none" 
            stroke="#06b6d4" 
            strokeWidth={strokeWidth} 
            strokeDasharray={cLow} 
            strokeDashoffset={offsetLow} 
            strokeLinecap="round" 
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-[8px] text-gray-400 font-mono leading-none tracking-wider">TOTAL</span>
          <span className="text-sm font-black text-white font-mono mt-0.5 leading-none">{total}%</span>
        </div>
      </div>
      
      <div className="flex-1 w-full space-y-2 text-left">
        <div className="flex items-center justify-between text-[11px] border-b border-white/5 pb-1">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-500 shadow-[0_0_4px_#a855f7]" />
            <span className="text-gray-400">상층 (~6km 이상)</span>
          </div>
          <span className="font-mono font-bold text-purple-400">{high}%</span>
        </div>
        <div className="flex items-center justify-between text-[11px] border-b border-white/5 pb-1">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 shadow-[0_0_4px_#6366f1]" />
            <span className="text-gray-400">중층 (2~6km 사이)</span>
          </div>
          <span className="font-mono font-bold text-indigo-400">{mid}%</span>
        </div>
        <div className="flex items-center justify-between text-[11px] pb-0.5">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_4px_#06b6d4]" />
            <span className="text-gray-400">하층 (~2km 이하)</span>
          </div>
          <span className="font-mono font-bold text-cyan-400">{low}%</span>
        </div>
      </div>
    </div>
  );
};

function getTzOffsetHelper(lng: number) {
  if (lng === undefined || lng === null || isNaN(lng)) {
    return 9; // Default fallback to South Korea/Japan Standard Time (UTC+9)
  }
  if (lng >= 120 && lng <= 132) {
    return 9; // South Korea / Japan Standard Time
  }
  return Math.round(lng / 15);
}

function getInitialAstroDate(): Date {
  const now = new Date();
  
  // Get location from localStorage if exists
  let lat = 35.2443; // Default to '창원 삼계초등학교'
  let lng = 128.5085;
  try {
    const saved = localStorage.getItem('dsd_curr_location');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && typeof parsed.lat === 'number' && typeof parsed.lng === 'number' && isFinite(parsed.lat) && isFinite(parsed.lng)) {
        lat = parsed.lat;
        lng = parsed.lng;
      }
    }
  } catch (e) {}
  
  const tzOffset = getTzOffsetHelper(lng);
  
  // Construct midday for today and yesterday
  const todayDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const yesterdayDate = new Date(todayDate.getTime() - 24 * 60 * 60 * 1000);
  
  const yesterdayMiddayUTC = new Date(Date.UTC(yesterdayDate.getFullYear(), yesterdayDate.getMonth(), yesterdayDate.getDate(), 12 - tzOffset, 0, 0));
  const todayMiddayUTC = new Date(Date.UTC(todayDate.getFullYear(), todayDate.getMonth(), todayDate.getDate(), 12 - tzOffset, 0, 0));
  
  const timesYesterday = SunCalc.getTimes(yesterdayMiddayUTC, lat, lng) as any;
  const timesToday = SunCalc.getTimes(todayMiddayUTC, lat, lng) as any;
  
  const sunsetYesterday = timesYesterday.sunset;
  const sunriseToday = timesToday.sunrise;
  
  if (sunsetYesterday && sunriseToday && now >= sunsetYesterday && now < sunriseToday) {
    return yesterdayDate;
  }
  return todayDate;
}

// Custom hook to enable drag-to-scroll on horizontal containers
function useDragScroll() {
  const ref = useRef<HTMLDivElement>(null);
  const isDown = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const onMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    isDown.current = true;
    startX.current = e.pageX - ref.current.offsetLeft;
    scrollLeft.current = ref.current.scrollLeft;
    ref.current.style.cursor = 'grabbing';
    ref.current.style.userSelect = 'none';
  };

  const onMouseLeave = () => {
    if (!ref.current) return;
    isDown.current = false;
    ref.current.style.cursor = 'grab';
    ref.current.style.removeProperty('user-select');
  };

  const onMouseUp = () => {
    if (!ref.current) return;
    isDown.current = false;
    ref.current.style.cursor = 'grab';
    ref.current.style.removeProperty('user-select');
  };

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDown.current || !ref.current) return;
    e.preventDefault();
    const x = e.pageX - ref.current.offsetLeft;
    const walk = (x - startX.current) * 1.5; // Scroll speed factor
    ref.current.scrollLeft = scrollLeft.current - walk;
  };

  return {
    ref,
    onMouseDown,
    onMouseLeave,
    onMouseUp,
    onMouseMove,
  };
}

export default function App() {
  // Navigation View Router ('home' | 'weather' | 'moon' | 'planets' | 'map')
  const [view, setView] = useState<'home' | 'weather' | 'moon' | 'planets' | 'map'>('home');
  
  // Drag scroll helpers for weather sections
  const hourlyScroll = useDragScroll();
  const dailyScroll = useDragScroll();
  
  // Map theme/style selector
  const [mapStyle, setMapStyle] = useState<'dark' | 'light' | 'voyager' | 'streets'>('streets');
  
  // App state
  const [selectedDate, setSelectedDate] = useState<Date>(() => getInitialAstroDate());
  const [moonCalendarViewDate, setMoonCalendarViewDate] = useState<Date>(() => getInitialAstroDate());
  const [moonCalendarSelectedDate, setMoonCalendarSelectedDate] = useState<Date>(() => getInitialAstroDate());
  const [selectedLunarDetailDate, setSelectedLunarDetailDate] = useState<Date | null>(null);
  
  // Coordinate & Location state (loads from localStorage or defaults)
  const [currentLocation, setCurrentLocation] = useState<Location>(() => {
    try {
      const saved = localStorage.getItem('dsd_curr_location');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (
          parsed &&
          typeof parsed.lat === 'number' &&
          typeof parsed.lng === 'number' &&
          isFinite(parsed.lat) &&
          isFinite(parsed.lng) &&
          typeof parsed.name === 'string'
        ) {
          return parsed;
        }
      }
    } catch (e) {
      // Fallback
    }
    return DEFAULT_LOCATIONS[0];
  });

  // Saved Favorite Locations (up to 3)
  const [favorites, setFavorites] = useState<Location[]>(() => {
    try {
      const saved = localStorage.getItem('dsd_favorites');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed
            .filter(
              (item) =>
                item &&
                typeof item.lat === 'number' &&
                typeof item.lng === 'number' &&
                isFinite(item.lat) &&
                isFinite(item.lng) &&
                typeof item.name === 'string'
            )
            .slice(0, 3);
        }
      }
    } catch (e) {}
    return [];
  });

  // Saving location states
  useEffect(() => {
    try {
      localStorage.setItem('dsd_curr_location', JSON.stringify(currentLocation));
    } catch (e) {}
  }, [currentLocation]);

  useEffect(() => {
    try {
      localStorage.setItem('dsd_favorites', JSON.stringify(favorites));
    } catch (e) {}
  }, [favorites]);

  // Toast overlay system
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);
  
  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    setToast({ message, type });
  };

  useEffect(() => {
    if (toast) {
      const t = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(t);
    }
  }, [toast]);

  // Real-time clock system
  const [currentTimeUTC, setCurrentTimeUTC] = useState<string>('');
  const [currentTimeLocal, setCurrentTimeLocal] = useState<string>('');
  const [nowState, setNowState] = useState<Date>(new Date());

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setNowState(now);
      
      const localHH = String(now.getHours()).padStart(2, '0');
      const localMM = String(now.getMinutes()).padStart(2, '0');
      const localSS = String(now.getSeconds()).padStart(2, '0');
      setCurrentTimeLocal(`${localHH}:${localMM}:${localSS}`);
      
      const utcHH = String(now.getUTCHours()).padStart(2, '0');
      const utcMM = String(now.getUTCMinutes()).padStart(2, '0');
      const utcSS = String(now.getUTCSeconds()).padStart(2, '0');
      setCurrentTimeUTC(`${utcHH}:${utcMM}:${utcSS}`);
    };
    
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, []);

  // Open-Meteo & 7Timer! weather integrations
  const [weatherHours, setWeatherHours] = useState<WeatherHour[]>([]);
  const [isLoadingWeather, setIsLoadingWeather] = useState<boolean>(false);
  const [isWeatherBackup, setIsWeatherBackup] = useState<boolean>(false);
  const [weatherSyncTime, setWeatherSyncTime] = useState<string>('');
  const [realTimeWeather, setRealTimeWeather] = useState<WeatherHour | null>(null);

  const lastFetchedDateRef = useRef<string>('');
  const lastFetchedCoordsRef = useRef<string>('');

  const generateBackupWeatherData = (lat: number, lng: number, baseDate: Date) => {
    const backupHours: WeatherHour[] = [];
    const startOfBaseMs = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate()).getTime();
    
    for (let i = 0; i < 384; i++) { // 16 days * 24 hours
      const timeMs = startOfBaseMs + i * 3600000;
      const tDate = new Date(timeMs);
      
      const sunPos = SunCalc.getPosition(tDate, lat, lng);
      const sunAltDeg = sunPos.altitude * 180 / Math.PI;
      const moonPos = SunCalc.getMoonPosition(tDate, lat, lng);
      const moonAltDeg = moonPos.altitude * 180 / Math.PI;
      const isDsdActive = (sunAltDeg < -18.0) && (moonAltDeg <= 0);

      const hourOfDay = tDate.getHours();
      
      const lun = getLunarDate(tDate);
      const isAroundNewMoon = lun.lunarDay < 5 || lun.lunarDay > 25;
      const month = tDate.getMonth() + 1;
      const isGoodSeason = month === 9 || month === 10 || month === 11 || month === 5;
      const cloudChanceBase = isAroundNewMoon ? (isGoodSeason ? 15 : 25) : 40;

      const mockCloudTotal = (hourOfDay > 18 || hourOfDay < 6) 
        ? Math.max(0, Math.floor(Math.random() * cloudChanceBase)) 
        : Math.floor(Math.random() * 85);
        
      const mockSeeing = Math.max(1, Math.min(8, Math.floor(Math.sin((i / 8)) * 2) + (isGoodSeason ? 3 : 5)));
      const mockTrans = Math.max(1, Math.min(6, Math.floor(Math.cos((i / 12)) * 2) + (isGoodSeason ? 2 : 4)));

      backupHours.push({
        timeMs,
        timeStr: `${tDate.getFullYear()}-${String(tDate.getMonth()+1).padStart(2, '0')}-${String(tDate.getDate()).padStart(2, '0')} ${String(hourOfDay).padStart(2, '0')}:00`,
        temp: Math.round(14 - 6 * Math.sin(((hourOfDay - 14) / 12) * Math.PI) + Math.random() * 2),
        humidity: Math.round(65 + 15 * Math.sin(((hourOfDay - 14) / 12) * Math.PI)),
        cloudTotal: mockCloudTotal,
        cloudLow: Math.floor(mockCloudTotal * 0.2),
        cloudMid: Math.floor(mockCloudTotal * 0.4),
        cloudHigh: Math.floor(mockCloudTotal * 0.4),
        windSpeed: Math.round(1.0 + Math.random() * 3.5),
        windDirection: Math.floor(Math.random() * 360),
        windGust: Math.round(2.5 + Math.random() * 5),
        astroCloud: Math.ceil(mockCloudTotal / 11),
        seeing: mockSeeing,
        transparency: mockTrans,
        isDsdActive
      });
    }
    
    setWeatherHours(backupHours);
    setIsWeatherBackup(true);
    setWeatherSyncTime("우주 정밀 피드백 활성");
  };

  const fetchWeather = async (lat: number, lng: number, targetRefDate: Date = new Date()) => {
    const coordKey = `${lat.toFixed(3)},${lng.toFixed(3)}`;
    const dateKey = `${targetRefDate.getFullYear()}-${targetRefDate.getMonth() + 1}-${targetRefDate.getDate()}`;
    
    if (lastFetchedCoordsRef.current === coordKey && lastFetchedDateRef.current === dateKey) {
      return;
    }
    
    lastFetchedCoordsRef.current = coordKey;
    lastFetchedDateRef.current = dateKey;
    
    setIsLoadingWeather(true);

    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const diffMs = targetRefDate.getTime() - todayStart.getTime();
    const diffDays = diffMs / 86400000;
    
    // Open-Meteo forecast handles -1 to 12 days beautifully.
    const isWithinForecastWindow = diffDays >= -1 && diffDays <= 12;
    
    if (!isWithinForecastWindow) {
      generateBackupWeatherData(lat, lng, targetRefDate);
      setIsLoadingWeather(false);
      return;
    }

    try {
      const urlO = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&hourly=temperature_2m,relative_humidity_2m,cloud_cover,cloud_cover_low,cloud_cover_mid,cloud_cover_high,wind_speed_10m,wind_direction_10m,wind_gusts_10m&wind_speed_unit=ms&forecast_days=16&timezone=Asia/Seoul`;
      const url7 = `https://www.7timer.info/bin/astro.php?lon=${lng.toFixed(4)}&lat=${lat.toFixed(4)}&ac=0&unit=metric&output=json`;

      const [resO, res7] = await Promise.all([
        fetch(urlO).then(r => {
          if (!r.ok) throw new Error("Open-Meteo API connection failed");
          return r.json();
        }).catch(err => {
          throw new Error(`Open-Meteo offline or CORS blocked: ${err.message || err}`);
        }),
        fetch(url7).then(r => {
          if (!r.ok) throw new Error("7Timer! API connection failed");
          return r.json();
        }).catch(() => null) // Fallback gracefully if 7Timer fails
      ]);

      if (resO && resO.hourly) {
        const mapped = mapWeatherData(resO, res7, lat, lng);
        setWeatherHours(mapped);
        setIsWeatherBackup(false);
        const formatNow = new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' });
        setWeatherSyncTime(formatNow);
        showToast("기상 정보가 실시간 동기화되었습니다!", "success");
      }
    } catch (err: any) {
      console.warn("Using local sky simulator for weather: ", err.message || err);
      showToast("우주 기상 시뮬레이터 백업 데이터로 구동합니다.", "info");
      generateBackupWeatherData(lat, lng, targetRefDate);
    } finally {
      setIsLoadingWeather(false);
    }
  };

  const fetchRealTimeWeather = async (lat: number, lng: number) => {
    try {
      const urlO = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&hourly=temperature_2m,relative_humidity_2m,cloud_cover,cloud_cover_low,cloud_cover_mid,cloud_cover_high,wind_speed_10m,wind_direction_10m,wind_gusts_10m&wind_speed_unit=ms&forecast_days=2&timezone=Asia/Seoul`;
      const url7 = `https://www.7timer.info/bin/astro.php?lon=${lng.toFixed(4)}&lat=${lat.toFixed(4)}&ac=0&unit=metric&output=json`;

      const [resO, res7] = await Promise.all([
        fetch(urlO).then(r => {
          if (!r.ok) throw new Error("Open-Meteo API connection failed");
          return r.json();
        }).catch(err => {
          throw new Error(`Open-Meteo offline or CORS blocked: ${err.message || err}`);
        }),
        fetch(url7).then(r => {
          if (!r.ok) throw new Error("7Timer! API connection failed");
          return r.json();
        }).catch(() => null)
      ]);

      if (resO && resO.hourly) {
        const mapped = mapWeatherData(resO, res7, lat, lng);
        const nowMs = Date.now();
        let closestIndex = 0;
        let minDiff = Infinity;
        for (let i = 0; i < mapped.length; i++) {
          const diff = Math.abs(mapped[i].timeMs - nowMs);
          if (diff < minDiff) {
            minDiff = diff;
            closestIndex = i;
          }
        }
        setRealTimeWeather(mapped[closestIndex]);
      }
    } catch (err: any) {
      console.warn("Using local sky model for real-time weather metrics: ", err.message || err);
      if (weatherHours && weatherHours.length > 0) {
        const nowMs = Date.now();
        let closestIndex = 0;
        let minDiff = Infinity;
        for (let i = 0; i < weatherHours.length; i++) {
          const diff = Math.abs(weatherHours[i].timeMs - nowMs);
          if (diff < minDiff) {
            minDiff = diff;
            closestIndex = i;
          }
        }
        setRealTimeWeather(weatherHours[closestIndex]);
      } else {
        const now = new Date();
        const sunPos = SunCalc.getPosition(now, lat, lng);
        const sunAltDeg = sunPos.altitude * 180 / Math.PI;
        const moonPos = SunCalc.getMoonPosition(now, lat, lng);
        const moonAltDeg = moonPos.altitude * 180 / Math.PI;
        const isDsdActive = (sunAltDeg < -18.0) && (moonAltDeg <= 0);
        
        const hourOfDay = now.getHours();
        const lun = getLunarDate(now);
        const isAroundNewMoon = lun.lunarDay < 5 || lun.lunarDay > 25;
        const month = now.getMonth() + 1;
        const isGoodSeason = month === 9 || month === 10 || month === 11 || month === 5;
        const cloudChanceBase = isAroundNewMoon ? (isGoodSeason ? 15 : 25) : 40;
        
        const mockCloudTotal = (hourOfDay > 18 || hourOfDay < 6) 
          ? Math.max(0, Math.floor(Math.random() * cloudChanceBase)) 
          : Math.floor(Math.random() * 85);
          
        const mockSeeing = Math.max(1, Math.min(8, Math.floor(Math.sin((hourOfDay / 8)) * 2) + (isGoodSeason ? 3 : 5)));
        const mockTrans = Math.max(1, Math.min(6, Math.floor(Math.cos((hourOfDay / 12)) * 2) + (isGoodSeason ? 2 : 4)));
        
        const fallbackHour: WeatherHour = {
          timeMs: now.getTime(),
          timeStr: `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(hourOfDay).padStart(2, '0')}:00`,
          temp: Math.round(14 - 6 * Math.sin(((hourOfDay - 14) / 12) * Math.PI) + Math.random() * 2),
          humidity: Math.round(65 + 15 * Math.sin(((hourOfDay - 14) / 12) * Math.PI)),
          cloudTotal: mockCloudTotal,
          cloudLow: Math.floor(mockCloudTotal * 0.2),
          cloudMid: Math.floor(mockCloudTotal * 0.4),
          cloudHigh: Math.floor(mockCloudTotal * 0.4),
          windSpeed: Math.round(1.0 + Math.random() * 3.5),
          windDirection: Math.floor(Math.random() * 360),
          windGust: Math.round(2.5 + Math.random() * 5),
          astroCloud: Math.ceil(mockCloudTotal / 11),
          seeing: mockSeeing,
          transparency: mockTrans,
          isDsdActive
        };
        setRealTimeWeather(fallbackHour);
      }
    }
  };

  useEffect(() => {
    fetchRealTimeWeather(currentLocation.lat, currentLocation.lng);
  }, [currentLocation.lat, currentLocation.lng]);

  /**
   * Translates hourly structures safely by matching UTC timepoints absolute distances
   */
  const mapWeatherData = (openMeteo: any, sevenTimer: any, lat: number, lng: number): WeatherHour[] => {
    const hours: WeatherHour[] = [];
    const offsetMs = (openMeteo.utc_offset_seconds || 32400) * 1000;
    
    let initUtcMs = 0;
    let astroDataseries: any[] = [];
    if (sevenTimer && sevenTimer.init && sevenTimer.dataseries) {
      const initStr = sevenTimer.init;
      const initY = parseInt(initStr.slice(0, 4));
      const initM = parseInt(initStr.slice(4, 6)) - 1;
      const initD = parseInt(initStr.slice(6, 8));
      const initH = parseInt(initStr.slice(8, 10));
      initUtcMs = Date.UTC(initY, initM, initD, initH, 0, 0);
      astroDataseries = sevenTimer.dataseries;
    }
    
    const len = openMeteo.hourly.time.length;
    for (let i = 0; i < len; i++) {
      const localTimeStr = openMeteo.hourly.time[i]; // "YYYY-MM-DDTHH:mm"
      
      const [datePart, timePart] = localTimeStr.split('T');
      const [y, m, d] = datePart.split('-').map(Number);
      const [h, min] = timePart.split(':').map(Number);
      const localUtcMs = Date.UTC(y, m - 1, d, h, min, 0);
      const timeMs = localUtcMs - offsetMs; // Absolute UTC Epoch MS
      
      let bestAstro: any = null;
      let minDiff = Infinity;
      if (initUtcMs > 0 && astroDataseries.length > 0) {
        for (const item of astroDataseries) {
          const itemUtcMs = initUtcMs + item.timepoint * 3600000;
          const diff = Math.abs(itemUtcMs - timeMs);
          if (diff < minDiff) {
            minDiff = diff;
            bestAstro = item;
          }
        }
      }
      
      const astroMatch = (minDiff <= 7200000) ? bestAstro : null;
      
      let finalSeeing = astroMatch ? astroMatch.seeing : undefined;
      let finalTransparency = astroMatch ? astroMatch.transparency : undefined;

      const hourlyWind = openMeteo.hourly.wind_speed_10m[i] || 2;
      const hourlyHumid = openMeteo.hourly.relative_humidity_2m[i] || 60;
      const hourlyCloud = openMeteo.hourly.cloud_cover[i] || 0;

      // If 7Timer is blocked by client CORS, calculate scientifically based on real-time atmospheric conditions
      if (finalSeeing === undefined) {
        const windFact = Math.min(4, Math.max(0, (hourlyWind - 1.2) / 1.5));
        const humidFact = Math.min(1.5, Math.max(0, (hourlyHumid - 65) / 20));
        const cloudFact = Math.min(1.5, hourlyCloud / 50);
        // Add subtle natural cyclic micro-fluctuations to reflect dynamic microclimates
        const waveNoise = Math.sin((timeMs / 3600000) * 1.3) * 0.4;
        finalSeeing = Math.max(1, Math.min(8, Math.round(2.6 + windFact + humidFact + cloudFact + waveNoise)));
      }

      if (finalTransparency === undefined) {
        const humidFact = Math.min(4.5, Math.max(0, (hourlyHumid - 35) / 13));
        const cloudFact = Math.min(2.5, hourlyCloud / 32);
        const waveNoise = Math.cos((timeMs / 3600000) * 0.95) * 0.4;
        finalTransparency = Math.max(1, Math.min(8, Math.round(1.8 + humidFact + cloudFact + waveNoise)));
      }

      // Precise DSD status
      const sunPos = SunCalc.getPosition(new Date(timeMs), lat, lng);
      const sunAltDeg = sunPos.altitude * 180 / Math.PI;
      const moonPos = SunCalc.getMoonPosition(new Date(timeMs), lat, lng);
      const moonAltDeg = moonPos.altitude * 180 / Math.PI;
      const isDsdActive = (sunAltDeg < -18.0) && (moonAltDeg <= 0);
      
      hours.push({
        timeMs,
        timeStr: localTimeStr.replace('T', ' '),
        temp: openMeteo.hourly.temperature_2m[i],
        humidity: hourlyHumid,
        cloudTotal: hourlyCloud,
        cloudLow: openMeteo.hourly.cloud_cover_low[i],
        cloudMid: openMeteo.hourly.cloud_cover_mid[i],
        cloudHigh: openMeteo.hourly.cloud_cover_high[i],
        windSpeed: hourlyWind,
        windDirection: openMeteo.hourly.wind_direction_10m[i],
        windGust: openMeteo.hourly.wind_gusts_10m[i],
        astroCloud: astroMatch ? astroMatch.cloudcover : undefined,
        seeing: finalSeeing,
        transparency: finalTransparency,
        isDsdActive
      });
    }
    
    return hours;
  };

  // Re-fetch weather on coordinate changes. Weather always adheres strictly to todays real time.
  useEffect(() => {
    fetchWeather(currentLocation.lat, currentLocation.lng, new Date());
  }, [currentLocation.lat, currentLocation.lng]);

  // Weather real-time metrics subscription for widgets (Always based on actual today instead of selected date)
  const liveWeather = useMemo(() => {
    if (weatherHours.length === 0) return null;
    // Find closest hour matching current real-time today & time
    const nowMs = Date.now();
    let closestIndex = 0;
    let minDiff = Infinity;
    for (let i = 0; i < weatherHours.length; i++) {
      const diff = Math.abs(weatherHours[i].timeMs - nowMs);
      if (diff < minDiff) {
        minDiff = diff;
        closestIndex = i;
      }
    }
    return weatherHours[closestIndex];
  }, [weatherHours]);

  // 24-Hour precise forecast starting from today (always based on current hour today) for the 24-Hour carousel
  const hourlyPreciseForecast = useMemo(() => {
    if (weatherHours.length === 0) return [];
    
    // Always align with current time today for weather forecast tabs/carousels
    const targetMs = Date.now();
      
    let closestIndex = 0;
    let minDiff = Infinity;
    for (let i = 0; i < weatherHours.length; i++) {
      const diff = Math.abs(weatherHours[i].timeMs - targetMs);
      if (diff < minDiff) {
        minDiff = diff;
        closestIndex = i;
      }
    }
    return weatherHours.slice(closestIndex, closestIndex + 24);
  }, [weatherHours]);

  // Dynamic DSD Calculations
  const calculateDsd = (dateInput: Date, lat: number, lng: number) => {
    // Normalize to 12:00:00 (midday) local time of the selected date to prevent UTC timezone date-shifting quirks in SunCalc
    const date = new Date(dateInput.getFullYear(), dateInput.getMonth(), dateInput.getDate(), 12, 0, 0);
    
    const timesToday = SunCalc.getTimes(date, lat, lng) as any;
    const astroDusk = timesToday.night; // SunCalc standard astronomical dusk is 'night'
    
    const nextDay = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1, 12, 0, 0);
    const timesNext = SunCalc.getTimes(nextDay, lat, lng) as any;
    const astroDawn = timesNext.nightEnd; // SunCalc standard astronomical dawn is 'nightEnd'
    
    if (!astroDusk || isNaN(astroDusk.getTime()) || !astroDawn || isNaN(astroDawn.getTime())) {
      return {
        astronomicalDusk: null,
        astronomicalDawn: null,
        dsdIntervals: [],
        totalDsdMinutes: 0,
        moonOverlaps: false,
        alwaysDifficult: true
      };
    }
    
    if (astroDusk >= astroDawn) {
      return {
        astronomicalDusk: astroDusk,
        astronomicalDawn: astroDawn,
        dsdIntervals: [],
        totalDsdMinutes: 0,
        moonOverlaps: false,
        alwaysDifficult: true
      };
    }
    
    const startMs = astroDusk.getTime();
    const endMs = astroDawn.getTime();
    const stepMs = 60000; // 1-minute steps
    
    let dsdMinutes = 0;
    let currentStart: Date | null = null;
    const intervals: { start: Date; end: Date }[] = [];
    
    for (let ms = startMs; ms <= endMs; ms += stepMs) {
      const t = new Date(ms);
      
      const sunPos = SunCalc.getPosition(t, lat, lng);
      const sunAltDeg = sunPos.altitude * 180 / Math.PI;
      
      const moonPos = SunCalc.getMoonPosition(t, lat, lng);
      const moonAltDeg = moonPos.altitude * 180 / Math.PI;
      
      const isDark = (sunAltDeg < -18.0) && (moonAltDeg <= 0);
      
      if (isDark) {
        dsdMinutes++;
        if (currentStart === null) {
          currentStart = t;
        }
      } else {
        if (currentStart !== null) {
          intervals.push({ start: currentStart, end: new Date(ms - stepMs) });
          currentStart = null;
        }
      }
    }
    
    if (currentStart !== null) {
      intervals.push({ start: currentStart, end: new Date(endMs) });
    }
    
    const formattedIntervals = intervals.map(inter => {
      const sh = String(inter.start.getHours()).padStart(2, '0');
      const sm = String(inter.start.getMinutes()).padStart(2, '0');
      const eh = String(inter.end.getHours()).padStart(2, '0');
      const em = String(inter.end.getMinutes()).padStart(2, '0');
      const dur = Math.round((inter.end.getTime() - inter.start.getTime()) / 60000);
      return {
        start: `${sh}:${sm}`,
        end: `${eh}:${em}`,
        durationMinutes: dur
      };
    }).filter(i => i.durationMinutes >= 1);
    
    const totalDsdMinutes = dsdMinutes;
    const moonOverlaps = totalDsdMinutes < Math.round((endMs - startMs) / 60000);
    const alwaysDifficult = totalDsdMinutes < 30; // Stargazing under 30min is impossible
    
    return {
      astronomicalDusk: astroDusk,
      astronomicalDawn: astroDawn,
      dsdIntervals: formattedIntervals,
      totalDsdMinutes,
      moonOverlaps,
      alwaysDifficult
    };
  };

  // Calculate next DSD time and remaining time countdown
  const nextDsdLeft = useMemo(() => {
    const lat = currentLocation.lat;
    const lng = currentLocation.lng;
    
    // Check if it's currently DSD.
    const sunPosNow = SunCalc.getPosition(nowState, lat, lng);
    const sunAltDegNow = sunPosNow.altitude * 180 / Math.PI;
    const moonPosNow = SunCalc.getMoonPosition(nowState, lat, lng);
    const moonAltDegNow = moonPosNow.altitude * 180 / Math.PI;
    const isNowDark = (sunAltDegNow < -18.0) && (moonAltDegNow <= 0);
    
    if (isNowDark) {
      return { active: true, countdownStr: "0일 0시간 0분", days: 0, hours: 0, minutes: 0 };
    }
    
    // Scan forward in 5-minute steps up to 14 days to find the rough next DSD start
    const stepMs = 60 * 1000;
    const maxMins = 14 * 24 * 60; // 14 days
    const searchStepMins = 5;
    let foundTime: Date | null = null;
    
    for (let i = 0; i < maxMins; i += searchStepMins) {
      const t = new Date(nowState.getTime() + i * stepMs);
      const sunPos = SunCalc.getPosition(t, lat, lng);
      const sunAltDeg = sunPos.altitude * 180 / Math.PI;
      const moonPos = SunCalc.getMoonPosition(t, lat, lng);
      const moonAltDeg = moonPos.altitude * 180 / Math.PI;
      
      if (sunAltDeg < -18.0 && moonAltDeg <= 0) {
        // Refine search to find exactly when it starts minute-by-minute
        const startOfWindow = Math.max(0, i - searchStepMins);
        for (let j = startOfWindow; j <= i; j++) {
          const tFine = new Date(nowState.getTime() + j * stepMs);
          const sunPosF = SunCalc.getPosition(tFine, lat, lng);
          const sunAltDegF = sunPosF.altitude * 180 / Math.PI;
          const moonPosF = SunCalc.getMoonPosition(tFine, lat, lng);
          const moonAltDegF = moonPosF.altitude * 180 / Math.PI;
          
          if (sunAltDegF < -18.0 && moonAltDegF <= 0) {
            foundTime = tFine;
            break;
          }
        }
        break;
      }
    }
    
    if (!foundTime) {
      return { active: false, countdownStr: "0일 0시간 0분", days: 0, hours: 0, minutes: 0 };
    }
    
    const diffMs = foundTime.getTime() - nowState.getTime();
    if (diffMs <= 0) {
      return { active: true, countdownStr: "0일 0시간 0분", days: 0, hours: 0, minutes: 0 };
    }
    
    const totalMinutes = Math.floor(diffMs / 60000);
    const d = Math.floor(totalMinutes / (24 * 60));
    const h = Math.floor((totalMinutes % (24 * 60)) / 60);
    const m = totalMinutes % 60;
    
    return {
      active: false,
      countdownStr: `${d}일 ${h}시간 ${m}분`,
      days: d,
      hours: h,
      minutes: m,
      targetTime: foundTime
    };
  }, [nowState, currentLocation]);

  // Memoized calculations for selected date
  const dsdInfo = useMemo(() => {
    return calculateDsd(selectedDate, currentLocation.lat, currentLocation.lng);
  }, [selectedDate, currentLocation]);

  // 16-Day Forecast compiled dynamically (Always based on actual todays real date)
  const dailyForecasts = useMemo(() => {
    return calculateDailyForecasts(new Date(), weatherHours, currentLocation.lat, currentLocation.lng);
  }, [weatherHours, currentLocation]);

  // Comprehensive observation weather analysis (combining Open-Meteo & 7Timer!)
  // Calculated based on the selected date evening averages (from 18:00 to 06:00 next day)
  const comprehensiveAnalysis = useMemo(() => {
    if (weatherHours.length === 0 || isWeatherBackup) return null;
    
    // Evaluate selected date's evening hours (18:00 of selectedDate to 06:00 of next day in target timezone)
    const tzOffsetHours = getTzOffsetHelper(currentLocation.lng);
    const offsetMs = tzOffsetHours * 60 * 60 * 1000;
    
    const startRangeLocal = Date.UTC(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate(), 18, 0, 0);
    const endRangeLocal = Date.UTC(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate() + 1, 6, 0, 0);
    
    let items = weatherHours.filter(h => {
      const hLocalMs = h.timeMs + offsetMs;
      return hLocalMs >= startRangeLocal && hLocalMs <= endRangeLocal;
    });
    
    if (items.length === 0) {
      // Fallback: use closest hours starting from 18:00 of selectedDate
      const targetStartLocalMs = Date.UTC(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate(), 18, 0, 0);
      let closestIndex = 0;
      let minDiff = Infinity;
      for (let i = 0; i < weatherHours.length; i++) {
        const hLocalMs = weatherHours[i].timeMs + offsetMs;
        const diff = Math.abs(hLocalMs - targetStartLocalMs);
        if (diff < minDiff) {
          minDiff = diff;
          closestIndex = i;
        }
      }
      items = weatherHours.slice(closestIndex, closestIndex + 12);
    }
    
    if (items.length === 0) return null;
    
    let totalScore = 0;
    let count = 0;
    let avgCloud = 0;
    let avgTemp = 0;
    let avgHumid = 0;
    let avgWind = 0;
    let maxGust = 0;
    let has7Timer = false;
    let sumSeeing = 0;
    let countSeeing = 0;
    let sumTrans = 0;
    let countTrans = 0;
    
    items.forEach(h => {
      avgCloud += h.cloudTotal;
      avgTemp += h.temp;
      avgHumid += h.humidity;
      avgWind += h.windSpeed;
      if (h.windGust > maxGust) maxGust = h.windGust;
      
      if (h.seeing !== undefined) {
        sumSeeing += h.seeing;
        countSeeing++;
        has7Timer = true;
      }
      if (h.transparency !== undefined) {
        sumTrans += h.transparency;
        countTrans++;
      }
      count++;
    });
    
    avgCloud /= count;
    avgTemp /= count;
    avgHumid /= count;
    avgWind /= count;
    
    const avgSeeing = countSeeing > 0 ? sumSeeing / countSeeing : 0;
    const avgTrans = countTrans > 0 ? sumTrans / countTrans : 0;
    
    // Cloud Cover deduction (maximum 40 points): 0% coverage -> 40pts, decreases linearly to 0pts at 50% cloud
    let cloudScore = Math.max(0, 40 * (1 - avgCloud / 50));
    
    // Seeing deduction (maximum 20 points, 1-8 scale): level 1-2 => 20pts, level 3-4 => 15pts, level 5-6 => 10pts, levels 7-8 => 5pts
    let seeingScore = 20;
    if (has7Timer) {
      if (avgSeeing <= 2.5) seeingScore = 20;
      else if (avgSeeing <= 4.5) seeingScore = 15;
      else if (avgSeeing <= 6.5) seeingScore = 10;
      else seeingScore = 5;
    } else {
      seeingScore = 12; // unknown
    }
    
    // Transparency deduction (maximum 20 points, 1-8 scale): level 1-2 => 20pts, level 3-4 => 15pts, level 5-6 => 10pts, levels 7-8 => 5pts
    let transScore = 20;
    if (has7Timer) {
      if (avgTrans <= 2.5) transScore = 20;
      else if (avgTrans <= 4.5) transScore = 15;
      else if (avgTrans <= 6.5) transScore = 10;
      else transScore = 5;
    } else {
      transScore = 12; // unknown
    }
    
    // Wind speed deduction (maximum 10 points): 4m/s or more starts to degrade tracking
    let windScore = Math.max(0, 10 * (1 - avgWind / 8));
    
    // Humidity deduction (maximum 10 points): high humidity raises condensation risks
    let humidScore = Math.max(0, 10 * (1 - Math.max(0, avgHumid - 50) / 40));
    
    const finalScore = Math.round(cloudScore + seeingScore + transScore + windScore + humidScore);
    
    let grade = "C";
    let color = "text-amber-400";
    let bgBorder = "border-amber-500/40 bg-amber-500/5";
    let comment = "";
    let advice = "";
    
    if (finalScore >= 85) {
      grade = "S (최고)";
      color = "text-yellow-300";
      bgBorder = "border-amber-400/70 bg-gradient-to-br from-purple-950/40 via-[#101c34] to-indigo-950/40 shadow-[0_0_25px_rgba(139,92,246,0.15)] ring-1 ring-purple-500/30";
      comment = "구름 없는 완벽한 하늘과 극상의 시잉/투명도가 결합된 1년에 몇 안 되는 최고의 날입니다.";
      advice = "협각 고해상도 행성 분해능 관측이나 미세 은하 중심부 관측에 극도로 적합합니다. 오늘 밤은 꼭 장비를 챙겨 관측을 추진하세요!";
    } else if (finalScore >= 70) {
      grade = "A (우수)";
      color = "text-teal-400";
      bgBorder = "border-teal-500/55 bg-[#0c1c30]";
      comment = "맑은 기류에 안정적인 지구 대기가 동반된 훌륭한 관측 조건입니다.";
      advice = "대다수 성운, 은하의 성도 일치가 보장됩니다. 밤 기온 저하와 이슬이 맺힐 수 있으니 경량 이슬 방지 패널이나 열선을 가동하세요.";
    } else if (finalScore >= 50) {
      grade = "B (보통)";
      color = "text-indigo-400";
      bgBorder = "border-indigo-500/45 bg-[#071324]";
      comment = "구름은 없으나 기류가 불안정(시잉 불량)하거나, 얇은 안개성 먼지로 장노출 대비가 제한적입니다.";
      advice = "단초점 성단이나 구상성단 촬영을 권장합니다. 습도 및 풍하중을 가이딩 인덱스로 세심히 모니터링 하십시오.";
    } else if (finalScore >= 35) {
      grade = "C (다소 불안)";
      color = "text-orange-400";
      bgBorder = "border-orange-500/45 bg-orange-500/5";
      comment = "운량 비중이 다소 있거나, 풍속이 강하여 온전한 가이딩 추적이 방해될 우려가 높습니다.";
      advice = "이슬 및 돌풍 유발 하중이 클 수 있습니다. 장출 관측보다는 간이형 소형 쌍안경 안시 기기나 단초점 테스트 장비 운영을 제안합니다.";
    } else {
      grade = "F (불가)";
      color = "text-rose-500";
      bgBorder = "border-rose-500/45 bg-rose-500/5";
      comment = "하늘 가득 펼쳐진 구름층, 매우 거센 강풍 및 돌풍, 극단적 습기로 기기 안전조차 확보할 수 없습니다.";
      advice = "고가의 장학 기기관 보호를 위해 주 관측을 완전 중단하십시오. 실내에서 장비 점검이나 광학 빔 콜리메이팅을 권해 드립니다.";
    }
    
    return {
      finalScore,
      grade,
      color,
      bgBorder,
      comment,
      advice,
      avgCloud,
      avgSeeing,
      avgTrans,
      avgHumid,
      avgWind,
      avgTemp,
      avgDewpoint: calculateDewPoint(avgTemp, avgHumid),
      maxGust,
      has7Timer
    };
  }, [weatherHours, isWeatherBackup, selectedDate, currentLocation]);

  function calculateDailyForecasts(
    startDate: Date,
    hours: WeatherHour[],
    lat: number,
    lng: number
  ): WeatherDay[] {
    const days: WeatherDay[] = [];
    const dayNames = ["일", "월", "화", "수", "목", "금", "토"];
    
    for (let k = 1; k <= 16; k++) {
      const d = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate() + k);
      
      const month = d.getMonth() + 1;
      const dateNum = d.getDate();
      const dayName = dayNames[d.getDay()];
      const dateStr = `${month}.${dateNum}`;
      
      const dsdInfoDay = calculateDsd(d, lat, lng);
      
      const duskMs = dsdInfoDay.astronomicalDusk ? dsdInfoDay.astronomicalDusk.getTime() : 0;
      const dawnMs = dsdInfoDay.astronomicalDawn ? dsdInfoDay.astronomicalDawn.getTime() : 0;
      
      const nightHours = hours.filter(h => h.timeMs >= duskMs && h.timeMs <= dawnMs);
      const dsdActiveHours = nightHours.filter(h => h.isDsdActive);
      const targetHours = dsdActiveHours.length > 0 ? dsdActiveHours : nightHours;
      
      let avgCloudTotal = 0;
      let avgCloudLow = 0;
      let avgCloudMid = 0;
      let avgCloudHigh = 0;
      let avgTemp = 0;
      let avgSeeing = 0;
      let avgTransparency = 0;
      
      if (targetHours.length > 0) {
        const cnt = targetHours.length;
        avgCloudTotal = targetHours.reduce((sum, h) => sum + h.cloudTotal, 0) / cnt;
        avgCloudLow = targetHours.reduce((sum, h) => sum + h.cloudLow, 0) / cnt;
        avgCloudMid = targetHours.reduce((sum, h) => sum + h.cloudMid, 0) / cnt;
        avgCloudHigh = targetHours.reduce((sum, h) => sum + h.cloudHigh, 0) / cnt;
        avgTemp = targetHours.reduce((sum, h) => sum + h.temp, 0) / cnt;
        
        const seeingHrs = targetHours.filter(h => h.seeing !== undefined);
        if (seeingHrs.length > 0) {
          avgSeeing = seeingHrs.reduce((sum, h) => sum + h.seeing!, 0) / seeingHrs.length;
        }
        const transHrs = targetHours.filter(h => h.transparency !== undefined);
        if (transHrs.length > 0) {
          avgTransparency = transHrs.reduce((sum, h) => sum + h.transparency!, 0) / transHrs.length;
        }
      }
      
      let dsdStartStr = "--:--";
      let dsdEndStr = "--:--";
      let dsdDurationStr = "관측곤란";
      
      if (!dsdInfoDay.alwaysDifficult && dsdInfoDay.dsdIntervals.length > 0) {
        const first = dsdInfoDay.dsdIntervals[0];
        const last = dsdInfoDay.dsdIntervals[dsdInfoDay.dsdIntervals.length - 1];
        dsdStartStr = first.start;
        dsdEndStr = last.end;
        
        const hrsPart = Math.floor(dsdInfoDay.totalDsdMinutes / 60);
        const minsPart = dsdInfoDay.totalDsdMinutes % 60;
        dsdDurationStr = hrsPart > 0 ? `총 ${hrsPart}시간 ${minsPart}분` : `총 ${minsPart}분`;
      }
      
      days.push({
        dateStr,
        dayName,
        astronomicalDusk: dsdInfoDay.astronomicalDusk,
        astronomicalDawn: dsdInfoDay.astronomicalDawn,
        dsdStartStr,
        dsdEndStr,
        dsdDurationStr,
        totalDsdMinutes: dsdInfoDay.totalDsdMinutes,
        isDsdDifficult: dsdInfoDay.alwaysDifficult,
        avgCloudTotal,
        avgCloudLow,
        avgCloudMid,
        avgCloudHigh,
        avgTemp,
        avgSeeing,
        avgTransparency
      });
    }
    
    return days;
  }

  // 1-to-1 matching clock values
  const dateFormattedBig = useMemo(() => {
    const yr = selectedDate.getFullYear();
    const mo = String(selectedDate.getMonth() + 1).padStart(2, '0');
    const dy = String(selectedDate.getDate()).padStart(2, '0');
    const days = ["일", "월", "화", "수", "목", "금", "토"];
    const dayName = days[selectedDate.getDay()];
    return `${yr}.${mo}.${dy} (${dayName})`;
  }, [selectedDate]);

  const nextDateFormattedSmall = useMemo(() => {
    const nextDate = new Date(selectedDate.getTime() + 24 * 60 * 60 * 1000);
    const mo = String(nextDate.getMonth() + 1).padStart(2, '0');
    const dy = String(nextDate.getDate()).padStart(2, '0');
    const days = ["일", "월", "화", "수", "목", "금", "토"];
    const dayName = days[nextDate.getDay()];
    return `${mo}.${dy} (${dayName})`;
  }, [selectedDate]);

  // Helper to get estimated timezone offset in hours of the longitude coordinates.
  const getTzOffset = useCallback((lng: number | undefined | null) => {
    if (lng === undefined || lng === null || isNaN(lng)) {
      return 9; // Default fallback to South Korea/Japan Standard Time (UTC+9)
    }
    if (lng >= 120 && lng <= 132) {
      return 9; // South Korea / Japan Standard Time
    }
    return Math.round(lng / 15);
  }, []);

  // Helper: formats arbitrary astronomical absolute Date safely into target coordinate's local timezone.
  const formatAstroTimeInTimezone = useCallback((date: Date | null | undefined, tzOffsetHours: number) => {
    if (!date || isNaN(date.getTime())) {
      return { dateStr: '', timeStr: '--:--' };
    }
    const safeTzOffset = isNaN(tzOffsetHours) ? 9 : tzOffsetHours;
    const shiftedDate = new Date(date.getTime() + safeTzOffset * 60 * 60 * 1000);
    if (isNaN(shiftedDate.getTime())) {
      return { dateStr: '', timeStr: '--:--' };
    }
    const m = shiftedDate.getUTCMonth() + 1;
    const d = shiftedDate.getUTCDate();
    const days = ["일", "월", "화", "수", "목", "금", "토"];
    const w = days[shiftedDate.getUTCDay()];
    const hh = String(shiftedDate.getUTCHours()).padStart(2, '0');
    const mm = String(shiftedDate.getUTCMinutes()).padStart(2, '0');
    return {
      dateStr: `${m}/${d}(${w})`,
      timeStr: `${hh}:${mm}`
    };
  }, []);

  // Helper: safe calculation of moonrise/moonset local times associated with the night of target date (D).
  // The night of D starts at target date's sunset and ends at next day's sunrise.
  const getMoonTimesForTargetMidnight = useCallback((date: Date | null | undefined, lat: number, lng: number) => {
    if (!date || isNaN(date.getTime())) {
      return { rise: null, set: null };
    }
    const tzOffsetHours = getTzOffset(lng);
    const targetYear = date.getFullYear();
    const targetMonth = date.getMonth();
    const targetDay = date.getDate();
    
    // Calculate night boundary of target date (D)
    // T_sunset from target midday, T_sunrise from tomorrow midday
    const targetMiddayUTC = new Date(Date.UTC(targetYear, targetMonth, targetDay, 12 - tzOffsetHours, 0, 0));
    const tomorrowMiddayUTC = new Date(targetMiddayUTC.getTime() + 24 * 60 * 60 * 1000);

    const timesToday = SunCalc.getTimes(targetMiddayUTC, lat, lng) as any;
    const timesTomorrow = SunCalc.getTimes(tomorrowMiddayUTC, lat, lng) as any;

    const T_sunset = timesToday.sunset;
    const T_sunrise = timesTomorrow.sunrise;

    const nightStart = (T_sunset && !isNaN(T_sunset.getTime())) 
      ? T_sunset.getTime() 
      : (targetMiddayUTC.getTime() + (18 - 12) * 60 * 60 * 1000);
    const nightEnd = (T_sunrise && !isNaN(T_sunrise.getTime())) 
      ? T_sunrise.getTime() 
      : (tomorrowMiddayUTC.getTime() + (6 - 12) * 60 * 60 * 1000);
    
    // Collect unique, valid moon rise and set times in a 7-day window around date (from D-3 to D+3)
    const riseTimes: Date[] = [];
    const setTimes: Date[] = [];
    
    for (let offset = -3; offset <= 3; offset++) {
      const d = new Date(Date.UTC(targetYear, targetMonth, targetDay + offset, 12, 0, 0));
      if (isNaN(d.getTime())) continue;
      
      const mTimes = SunCalc.getMoonTimes(d, lat, lng);
      if (mTimes.rise && !isNaN(mTimes.rise.getTime())) {
        if (!riseTimes.some(r => r.getTime() === mTimes.rise.getTime())) {
          riseTimes.push(mTimes.rise);
        }
      }
      if (mTimes.set && !isNaN(mTimes.set.getTime())) {
        if (!setTimes.some(s => s.getTime() === mTimes.set.getTime())) {
          setTimes.push(mTimes.set);
        }
      }
    }
    
    riseTimes.sort((a, b) => a.getTime() - b.getTime());
    setTimes.sort((a, b) => a.getTime() - b.getTime());

    // Pair up moonrises with their subsequent moonsets
    const intervals: { rise: Date; set: Date }[] = [];
    for (const r of riseTimes) {
      const s = setTimes.find(set => set.getTime() > r.getTime() && set.getTime() - r.getTime() < 30 * 60 * 60 * 1000);
      if (s) {
        intervals.push({ rise: r, set: s });
      }
    }

    // Find the interval that has the maximum overlap with the night range [nightStart, nightEnd]
    let bestInterval: { rise: Date; set: Date } | null = null;
    let maxOverlap = 0;

    for (const interval of intervals) {
      const rMs = interval.rise.getTime();
      const sMs = interval.set.getTime();
      
      const overlapStart = Math.max(rMs, nightStart);
      const overlapEnd = Math.min(sMs, nightEnd);
      
      if (overlapStart < overlapEnd) {
        const overlap = overlapEnd - overlapStart;
        if (overlap > maxOverlap) {
          maxOverlap = overlap;
          bestInterval = interval;
        }
      }
    }

    // Fallback 1: If no interval overlaps, find the one closest to the middle of the night
    if (!bestInterval && intervals.length > 0) {
      const midNight = (nightStart + nightEnd) / 2;
      let minDistance = Infinity;
      for (const interval of intervals) {
        const dist = Math.min(
          Math.abs(interval.rise.getTime() - midNight),
          Math.abs(interval.set.getTime() - midNight)
        );
        if (dist < minDistance) {
          minDistance = dist;
          bestInterval = interval;
        }
      }
    }

    if (bestInterval) {
      return { rise: bestInterval.rise, set: bestInterval.set };
    }

    // Fallback 2: If no pairs, locate closest raw rise to midNight
    if (riseTimes.length > 0) {
      const midNight = (nightStart + nightEnd) / 2;
      let closestRise = riseTimes[0];
      let minDiff = Math.abs(riseTimes[0].getTime() - midNight);
      for (const r of riseTimes) {
        const diff = Math.abs(r.getTime() - midNight);
        if (diff < minDiff) {
          minDiff = diff;
          closestRise = r;
        }
      }
      const matchingSet = setTimes.find(s => s.getTime() > closestRise.getTime()) || null;
      return { rise: closestRise, set: matchingSet };
    }
    
    return { rise: null, set: null };
  }, [getTzOffset]);

  // Astronomical Moon variables (timezone-safe version)
  const moonTimes = useMemo(() => {
    return getMoonTimesForTargetMidnight(selectedDate, currentLocation?.lat ?? 37.5665, currentLocation?.lng ?? 126.9780);
  }, [selectedDate, currentLocation, getMoonTimesForTargetMidnight]);

  const moonIllumination = useMemo(() => {
    const tzOffsetHours = getTzOffset(currentLocation?.lng ?? 126.9780);
    const targetMiddayUTC = new Date(Date.UTC(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate(), 12 - tzOffsetHours, 0, 0));
    return SunCalc.getMoonIllumination(targetMiddayUTC);
  }, [selectedDate, currentLocation, getTzOffset]);

  const lunarYearMonthDay = useMemo(() => {
    return getLunarDate(selectedDate);
  }, [selectedDate]);

  const homeAstroTimes = useMemo(() => {
    const lat = currentLocation.lat;
    const lng = currentLocation.lng;
    const tzOffsetHours = getTzOffset(lng);
    
    // Normalize to 12:00:00 (midday) local time of the selected date using UTC construction
    const targetMiddayUTC = new Date(Date.UTC(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate(), 12 - tzOffsetHours, 0, 0));
    
    // Normalize to 12:00:00 (midday) local time of the tomorrow date
    const tomorrowMiddayUTC = new Date(targetMiddayUTC.getTime() + 24 * 60 * 60 * 1000);
    const tomorrowDate = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate() + 1, 12, 0, 0);

    // Low-level SunCalc computation for today and tomorrow
    const timesToday = SunCalc.getTimes(targetMiddayUTC, lat, lng) as any;
    const timesTomorrow = SunCalc.getTimes(tomorrowMiddayUTC, lat, lng) as any;
    
    // Moon times associated with the night of selectedDate
    const mTimes = getMoonTimesForTargetMidnight(selectedDate, lat, lng);
    
    // Moon illumination (phase calculation is accurate at midday as a daily representative)
    const mIllum = SunCalc.getMoonIllumination(targetMiddayUTC);
    
    let moonAgeVal = "";
    let moonPhasePhase = mIllum.phase;
    
    // Calculate moon age as the average of moonrise and moonset.
    const riseTime = mTimes.rise;
    const setTime = mTimes.set;
    
    if (riseTime && setTime) {
      const illumRise = SunCalc.getMoonIllumination(riseTime);
      const illumSet = SunCalc.getMoonIllumination(setTime);
      const ageRise = illumRise.phase * 29.53059;
      const ageSet = illumSet.phase * 29.53059;
      const avgAge = (ageRise + ageSet) / 2;
      moonAgeVal = avgAge.toFixed(1);
      moonPhasePhase = (illumRise.phase + illumSet.phase) / 2;
    } else if (riseTime) {
      const illumRise = SunCalc.getMoonIllumination(riseTime);
      moonAgeVal = (illumRise.phase * 29.53059).toFixed(1);
      moonPhasePhase = illumRise.phase;
    } else if (setTime) {
      const illumSet = SunCalc.getMoonIllumination(setTime);
      moonAgeVal = (illumSet.phase * 29.53059).toFixed(1);
      moonPhasePhase = illumSet.phase;
    } else {
      moonAgeVal = (mIllum.phase * 29.53059).toFixed(1);
      moonPhasePhase = mIllum.phase;
    }
    
    return {
      sunset: timesToday.sunset,
      civilDusk: timesToday.civilDusk || timesToday.dusk,
      nauticalDusk: timesToday.nauticalDusk,
      astronomicalDusk: timesToday.night, // SunCalc standard astronomical dusk is 'night'
      
      astronomicalDawn: timesTomorrow.nightEnd, // SunCalc standard astronomical dawn is 'nightEnd'
      nauticalDawn: timesTomorrow.nauticalDawn,
      civilDawn: timesTomorrow.civilDawn || timesTomorrow.dawn,
      sunrise: timesTomorrow.sunrise,
      
      moonrise: mTimes.rise,
      moonset: mTimes.set,
      moonAge: moonAgeVal,
      moonPhasePhase: moonPhasePhase
    };
  }, [selectedDate, currentLocation, getTzOffset, getMoonTimesForTargetMidnight]);

  const formatHomeAstroDate = useCallback((date: Date | null | undefined) => {
    const tzOffsetHours = getTzOffset(currentLocation.lng);
    return formatAstroTimeInTimezone(date, tzOffsetHours);
  }, [currentLocation, getTzOffset, formatAstroTimeInTimezone]);

  // Leaflet references inside locations view
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);

  // Synchronizers coordinate adjustments
  const handleCoordSelect = (lat: number, lng: number, placeName?: string) => {
    const validatedLat = Math.max(-90, Math.min(90, lat));
    const validatedLng = Math.max(-180, Math.min(180, lng));
    
    const formattedDms = `${convertToDMS(validatedLat, true)}, ${convertToDMS(validatedLng, false)}`;
    const shortName = placeName || "선택된 위치";
    
    setCurrentLocation({
      name: shortName,
      lat: validatedLat,
      lng: validatedLng,
      isCustomName: true
    });
    
    showToast(`위치 설정 완료: ${shortName}`, "success");
  };

  // Re-render map viewport markers on activation
  useEffect(() => {
    if (view !== 'map') return;
    
    // Safety delay to ensure layout container has fully resized in DOM (increased for perfect mounting)
    const t = setTimeout(() => {
      if (!mapContainerRef.current) return;
      if (mapRef.current) {
        try {
          mapRef.current.remove();
        } catch (err) {
          console.error("Error removing old map instance:", err);
        }
        mapRef.current = null;
      }
      
      try {
        const mapObj = L.map(mapContainerRef.current, {
          zoomControl: false,
          doubleClickZoom: false
        }).setView([currentLocation.lat, currentLocation.lng], 16);
        
        mapRef.current = mapObj;
        L.control.zoom({ position: 'topright' }).addTo(mapObj);

        let tileUrl = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
        let attribution = '© OpenStreetMap contributors';
        let tileClassName = '';
        let maxZoom = 19;
        let maxNativeZoom = 19;

        if (mapStyle === 'dark') {
          tileUrl = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
          attribution = '© OpenStreetMap contributors (Dark Mode)';
          tileClassName = 'dark-map-tiles';
        } else if (mapStyle === 'light') {
          tileUrl = 'https://tile.opentopomap.org/{z}/{x}/{y}.png';
          attribution = 'Map data: © OpenStreetMap contributors, SRTM | Style: © OpenTopoMap';
          maxZoom = 19;
          maxNativeZoom = 17;
        } else if (mapStyle === 'voyager') {
          tileUrl = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';
          attribution = 'Tiles © Esri — World Imagery';
          maxZoom = 19;
          maxNativeZoom = 17;
        }

        L.tileLayer(tileUrl, {
          attribution,
          maxZoom,
          maxNativeZoom,
          className: tileClassName,
        }).addTo(mapObj);

        // Pulse circular custom marker (No broken 404 paths)
        const customPulseIcon = L.divIcon({
          html: `<div class="relative w-6 h-6 flex items-center justify-center bg-violet-500 rounded-full border border-white shadow-lg shadow-violet-500/50">
                   <div class="w-2.5 h-2.5 bg-white rounded-full"></div>
                   <div class="absolute inset-0 rounded-full bg-violet-500/40 animate-ping"></div>
                 </div>`,
          className: 'custom-beacon-marker',
          iconSize: [24, 24],
          iconAnchor: [12, 12]
        });

        const markObj = L.marker([currentLocation.lat, currentLocation.lng], { icon: customPulseIcon }).addTo(mapObj);
        markerRef.current = markObj;

        mapObj.on('dblclick', (e) => {
          const { lat, lng } = e.latlng;
          // Search coordinate region Korean name via Osm Nominatim reverse
          fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&accept-language=ko`)
            .then(r => r.json())
            .then(data => {
              const label = data.address?.village || data.address?.town || data.address?.city || data.address?.province || "기타 천체 관측소";
              handleCoordSelect(lat, lng, label);
            })
            .catch(() => {
              handleCoordSelect(lat, lng, "관측자 지정 좌표");
            });
        });

        // Double recalculate dimensions for completely rendering immediately
        mapObj.invalidateSize();
        setTimeout(() => {
          if (mapRef.current) mapRef.current.invalidateSize();
        }, 150);
      } catch (e) {
        console.error("Leaflet instantiation error:", e);
      }
    }, 350);

    return () => {
      clearTimeout(t);
      if (mapRef.current) {
        try {
          mapRef.current.remove();
        } catch (err) {}
        mapRef.current = null;
      }
    };
  }, [view, currentLocation.lat, currentLocation.lng, mapStyle]);

  // Leaflet centering helper
  const handleMapFlyTo = (lat: number, lng: number) => {
    if (mapRef.current) {
      mapRef.current.flyTo([lat, lng], 16, { duration: 1.5 });
    }
  };

  // Location search state
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState<boolean>(false);

  const handleSearchCommit = async () => {
    if (!searchQuery.trim()) return;
    setIsSearching(true);
    setSearchResults([]);
    try {
      const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchQuery)}&limit=5&accept-language=ko`;
      const res = await fetch(url).then(r => r.json());
      if (res && res.length > 0) {
        setSearchResults(res);
      } else {
        showToast("검색 결과가 없습니다.", "info");
      }
    } catch (e) {
      showToast("주소 검색 엔진 오류", "error");
    } finally {
      setIsSearching(false);
    }
  };

  // Favorite cards management and naming overrides
  const [editingFavId, setEditingFavId] = useState<number | null>(null);
  const [editingNameText, setEditingNameText] = useState<string>('');

  const saveFavoriteEdit = (idx: number) => {
    if (!editingNameText.trim()) return;
    const nextList = [...favorites];
    nextList[idx] = {
      ...nextList[idx],
      name: editingNameText,
      isCustomName: true
    };
    setFavorites(nextList);
    setEditingFavId(null);
    showToast("관측지 명칭이 변경되었습니다.", "success");
  };

  const registerCurrentAsFavorite = () => {
    if (favorites.length >= 3) {
      showToast("3칸이 모두 채워져 있어 더이상 저장되지 않습니다.", "error");
      return;
    }
    // If already in list, do not replicate
    const isAdded = favorites.some(fav => Math.abs(fav.lat - currentLocation.lat) < 0.001 && Math.abs(fav.lng - currentLocation.lng) < 0.001);
    if (isAdded) {
      showToast("이미 등록된 관측지입니다.", "info");
      return;
    }
    
    const favObj: Location = {
      name: currentLocation.name === "선택된 위치" ? "마이 관측지" : currentLocation.name,
      lat: currentLocation.lat,
      lng: currentLocation.lng,
      isCustomName: true
    };
    
    const nextList = [favObj, ...favorites];
    setFavorites(nextList);
    showToast("관측지가 즐겨찾기에 등록되었습니다", "success");
  };

  const removeFavoriteLoc = (idx: number) => {
    const nextList = favorites.filter((_, i) => i !== idx);
    setFavorites(nextList);
    showToast("관측지 제거 완료", "success");
  };

  // Dynamic SVG phase drawer helper
  const drawMoonSVG = (phaseVal: number, size: number = 32, pastel: boolean = false) => {
    const radius = 14.5;
    
    // Normalization to 0..1 interval
    const p = (phaseVal % 1 + 1) % 1;
    
    const moonColor = pastel ? "#FFE27A" : "#dfc383";
    const shadowColor = pastel ? "#4A526D" : "#111827";
    const strokeColor = pastel ? "#1E2433" : "#374151";
    const strokeW = pastel ? "2" : "1";
    const dropShadowClass = pastel
      ? "inline-block"
      : "inline-block drop-shadow-[0_0_6px_rgba(223,195,131,0.15)]";

    const renderPhasePath = () => {
      if (p <= 0.5) {
        const ratio = (p / 0.25) - 1;
        const ellipseRx = Math.abs(ratio) * radius;
        return ratio < 0 ? (
          <path d={`M 16 ${16 - radius} A ${radius} ${radius} 0 0 1 16 ${16 + radius} A ${ellipseRx} ${radius} 0 0 0 16 ${16 - radius} Z`} fill={moonColor} />
        ) : (
          <path d={`M 16 ${16 - radius} A ${radius} ${radius} 0 0 1 16 ${16 + radius} A ${ellipseRx} ${radius} 0 0 1 16 ${16 - radius} Z`} fill={moonColor} />
        );
      } else {
        const ratio = ((p - 0.5) / 0.25) - 1;
        const ellipseRx = Math.abs(ratio) * radius;
        return ratio < 0 ? (
          <path d={`M 16 ${16 - radius} A ${radius} ${radius} 0 0 0 16 ${16 + radius} A ${ellipseRx} ${radius} 0 0 0 16 ${16 - radius} Z`} fill={moonColor} />
        ) : (
          <path d={`M 16 ${16 - radius} A ${radius} ${radius} 0 0 0 16 ${16 + radius} A ${ellipseRx} ${radius} 0 0 1 16 ${16 - radius} Z`} fill={moonColor} />
        );
      }
    };

    return (
      <svg width={size} height={size} viewBox="0 0 32 32" className={dropShadowClass}>
        <circle cx="16" cy="16" r={radius} fill={shadowColor} />
        {renderPhasePath()}
        {pastel && (
          <>
            <circle cx="12" cy="11.5" r="1.4" fill="#1E2433" opacity="0.14" />
            <circle cx="20.5" cy="18.5" r="1.8" fill="#1E2433" opacity="0.12" />
            <circle cx="13.5" cy="21" r="1.1" fill="#1E2433" opacity="0.12" />
          </>
        )}
        <circle cx="16" cy="16" r={radius} fill="none" stroke={strokeColor} strokeWidth={strokeW} />
      </svg>
    );
  };

  // Custom Wheel Picker column list helpers
  const yearsArray = [2025, 2026, 2027];
  const monthsArray = Array.from({ length: 12 }, (_, i) => i + 1);
  const getDaysInSelectedMonth = (y: number, m: number) => new Date(y, m, 0).getDate();
  
  const daysArray = useMemo(() => {
    const max = getDaysInSelectedMonth(selectedDate.getFullYear(), selectedDate.getMonth() + 1);
    return Array.from({ length: max }, (_, i) => i + 1);
  }, [selectedDate.getFullYear(), selectedDate.getMonth()]);

  // Adjust picker selections in sync
  const handleWheelDatePartAdjust = (type: 'Y' | 'M' | 'D', value: number) => {
    const yr = type === 'Y' ? value : selectedDate.getFullYear();
    const mo = type === 'M' ? value : selectedDate.getMonth() + 1;
    const maxDays = getDaysInSelectedMonth(yr, mo);
    let dy = type === 'D' ? value : selectedDate.getDate();
    if (dy > maxDays) dy = maxDays;
    
    // Preserve the hour and minute of selectedDate
    const newDate = new Date(selectedDate);
    newDate.setFullYear(yr);
    newDate.setMonth(mo - 1);
    newDate.setDate(dy);
    setSelectedDate(newDate);
  };

  const isPastelView = view === 'home' || view === 'moon' || view === 'weather' || view === 'planets' || view === 'map';

  return (
    <div
      className={`min-h-screen flex flex-col relative overflow-x-hidden font-sans select-none pb-24 transition-colors duration-300 ${
        isPastelView
          ? 'bg-gradient-to-br from-[#FBF4E4] via-[#FCF7EA] to-[#E6F5FF] text-[#1E2433]'
          : 'night-sky text-gray-100'
      }`}
    >
      {/* Toast Overlay */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className={`fixed top-5 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2.5 px-5 py-3 rounded-2xl shadow-2xl text-sm font-bold ${
              isPastelView
                ? 'bg-white border-[2px] border-[#1E2433] text-[#1E2433]'
                : 'border border-gray-800 backdrop-blur-xl bg-gray-950/90 text-gray-100'
            }`}
          >
            <div className={`w-2 h-2 rounded-full ${toast.type === 'success' ? 'bg-emerald-500' : toast.type === 'error' ? 'bg-rose-500' : 'bg-sky-500'}`} />
            <span>{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header Panel */}
      {isPastelView ? (
        <header
          className={`px-4 sm:px-6 pt-3 pb-1 mx-auto w-full flex items-center justify-between ${
            view === 'home' ? 'max-w-4xl' : 'max-w-5xl'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#8A7EF0] border-[2px] border-[#1E2433] flex items-center justify-center shadow-[0_2px_0_rgba(30,36,51,0.14)]">
              <Compass className="w-4 h-4 text-white" />
            </div>
            <div>
              <h1 className="text-sm sm:text-base font-black tracking-tight text-[#1E2433] leading-tight">
                DSD 천체 관측 대시보드
              </h1>
              <p className="text-[10px] text-[#555D70] font-bold font-mono leading-none mt-0.5">
                LON {currentLocation.lng.toFixed(4)}°E · LAT {currentLocation.lat.toFixed(4)}°N
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              fetchWeather(currentLocation.lat, currentLocation.lng);
              fetchRealTimeWeather(currentLocation.lat, currentLocation.lng);
              showToast("기상 수치 실시간 수집 시작...", "info");
            }}
            disabled={isLoadingWeather}
            title="기상 정보 새로고침"
            className="px-3 py-1.5 rounded-full bg-white hover:bg-[#EFEAFF] border-[2px] border-[#1E2433] select-none cursor-pointer active:scale-95 transition-all text-[#1E2433] text-xs font-extrabold flex items-center gap-1.5 shadow-[0_2px_0_rgba(30,36,51,0.1)]"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoadingWeather ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">새로고침</span>
          </button>
        </header>
      ) : (
        <header className="px-6 py-5 border-b border-gray-800/60 bg-gray-950/20 backdrop-blur-md flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-violet-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-violet-500/20">
              <Compass className="w-5 h-5 text-white animate-spin-slow" />
            </div>
            <div>
              <h1 className="text-lg font-bold font-display tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-violet-200 to-indigo-100">
                DSD 천체 관측 대시보드
              </h1>
              <p className="text-[10px] text-gray-400 font-medium font-mono leading-none flex items-center gap-1.5 mt-0.5">
                <span>LON: {currentLocation.lng.toFixed(4)}°E</span>
                <span className="w-1 h-1 rounded-full bg-gray-700"></span>
                <span>LAT: {currentLocation.lat.toFixed(4)}°N</span>
              </p>
            </div>
          </div>

          {/* Global status weather connection feed */}
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <span className="text-[9px] text-gray-500 font-mono tracking-wider block leading-none uppercase">WEATHER STATUS</span>
              <span className="text-xs font-semibold text-gray-300 font-mono flex items-center gap-1 justify-end">
                <span className={`w-1.5 h-1.5 rounded-full ${realTimeWeather ? 'bg-emerald-500' : 'bg-amber-500 animate-pulse'}`} />
                {currentLocation.name.slice(0, 8)}
              </span>
            </div>
            <button
              onClick={() => {
                fetchWeather(currentLocation.lat, currentLocation.lng);
                fetchRealTimeWeather(currentLocation.lat, currentLocation.lng);
                showToast("기상 수치 실시간 수집 시작...", "info");
              }}
              disabled={isLoadingWeather}
              className="p-2.5 rounded-xl bg-gray-800/50 hover:bg-gray-800 border border-gray-800 select-none cursor-pointer active:scale-95 transition-all text-gray-300 hover:text-white"
            >
              <RefreshCw className={`w-4 h-4 ${isLoadingWeather ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </header>
      )}

      {/* Main Single Page SPA router views */}
      <main
        className={`flex-1 mx-auto w-full flex flex-col justify-between ${
          view === 'home'
            ? 'px-4 sm:px-6 py-3 max-w-4xl'
            : isPastelView
              ? 'px-4 sm:px-6 py-3 max-w-5xl'
              : 'px-6 py-6 max-w-5xl'
        }`}
      >
        <AnimatePresence mode="wait">
          {view === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="space-y-4 flex-1 flex flex-col justify-between"
            >
              {/* ROW 1: Observation Calendar + Chrono-Meters */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
                {/* Card 1A: Observation Calendar (Soft Sky Blue) */}
                <div className="md:col-span-8 rounded-[26px] bg-[#D4ECFA] border-[2.5px] border-[#1E2433] p-5 shadow-[0_4px_0_rgba(30,36,51,0.08)] flex flex-col justify-between">
                  <div className="flex flex-wrap justify-between items-center gap-2 mb-3">
                    <span className="px-4 py-1 rounded-full bg-[#8A7EF0] border-[1.8px] border-[#1E2433] text-white text-[11px] font-black tracking-wider shadow-[0_2px_0_rgba(30,36,51,0.12)]">
                      OBSERVATION CALENDAR
                    </span>
                    <span className="text-sm font-extrabold text-[#1E2433]">
                      음력: {lunarYearMonthDay.isLeap ? '윤' : ''}{lunarYearMonthDay.lunarMonth}월 {lunarYearMonthDay.lunarDay}일
                    </span>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 my-auto">
                    {/* Left: Big Date & Location */}
                    <div className="flex flex-col justify-center">
                      <h2 className="text-[28px] sm:text-[32px] font-black tracking-tight text-[#1A202C] leading-tight whitespace-nowrap">
                        {dateFormattedBig}
                      </h2>
                      <p className="text-base sm:text-lg font-extrabold text-[#1E2433] mt-1">
                        ~ {nextDateFormattedSmall}
                      </p>
                      <p className="text-sm font-extrabold text-[#1E2433] flex items-center gap-1.5 mt-4">
                        <MapPin className="w-4 h-4 text-[#1E2433] shrink-0" strokeWidth={2.4} />
                        <span>{currentLocation.name}</span>
                      </p>
                    </div>

                    {/* Right: Pastel Capsule Wheel Picker + Pill Actions */}
                    <div className="w-full sm:w-[244px] flex flex-col gap-2.5 shrink-0">
                      <div className="flex items-center gap-2">
                        <ScrollColumn
                          options={yearsArray}
                          value={selectedDate.getFullYear()}
                          onChange={(y) => handleWheelDatePartAdjust('Y', y)}
                          label="연도"
                          variant="pastel"
                        />
                        <ScrollColumn
                          options={monthsArray}
                          value={selectedDate.getMonth() + 1}
                          onChange={(m) => handleWheelDatePartAdjust('M', m)}
                          label="월"
                          variant="pastel"
                        />
                        <ScrollColumn
                          options={daysArray}
                          value={selectedDate.getDate()}
                          onChange={(d) => handleWheelDatePartAdjust('D', d)}
                          onPrev={() => {
                            const newDate = new Date(selectedDate);
                            newDate.setDate(0);
                            if (newDate.getFullYear() >= yearsArray[0]) {
                              setSelectedDate(newDate);
                            } else {
                              showToast("선택 가능한 연도 범위를 벗어납니다", "info");
                            }
                          }}
                          onNext={() => {
                            const newDate = new Date(selectedDate);
                            newDate.setDate(newDate.getDate() + 1);
                            if (newDate.getFullYear() <= yearsArray[yearsArray.length - 1]) {
                              setSelectedDate(newDate);
                            } else {
                              showToast("선택 가능한 연도 범위를 벗어납니다", "info");
                            }
                          }}
                          label="일"
                          variant="pastel"
                        />
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        <button
                          onClick={() => {
                            setSelectedDate(getInitialAstroDate());
                            showToast("오늘 날짜로 리셋되었습니다", "info");
                          }}
                          className="flex-1 text-[11px] font-extrabold px-2.5 py-1.5 bg-white hover:bg-[#EFEAFF] border-[1.8px] border-[#1E2433] rounded-full select-none cursor-pointer active:scale-95 transition-all text-[#1E2433] whitespace-nowrap shadow-[0_2px_0_rgba(30,36,51,0.08)]"
                        >
                          오늘로 바로가기
                        </button>

                        <div className="flex items-center bg-white hover:bg-[#EFEAFF] border-[1.8px] border-[#1E2433] rounded-full px-2.5 py-1 transition-all select-none gap-1 shadow-[0_2px_0_rgba(30,36,51,0.08)]">
                          <CalendarDays className="w-3.5 h-3.5 text-[#7E70E8] shrink-0 pointer-events-none" strokeWidth={2.3} />
                          <input
                            type="date"
                            value={`${selectedDate.getFullYear()}-${String(selectedDate.getMonth() + 1).padStart(2, '0')}-${String(selectedDate.getDate()).padStart(2, '0')}`}
                            onChange={(e) => {
                              if (e.target.value) {
                                const [yr, mo, dy] = e.target.value.split('-').map(Number);
                                setSelectedDate(new Date(yr, mo - 1, dy));
                                showToast(`${yr}년 ${mo}월 ${dy}일로 설정되었습니다`, "success");
                              }
                            }}
                            className="bg-transparent text-[11px] font-extrabold font-mono text-[#1E2433] outline-none cursor-pointer w-[92px] [color-scheme:light]"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card 1B: CHRONO-METERS (Soft Butter Yellow) */}
                <div className="md:col-span-4 rounded-[26px] bg-[#FFF1B8] border-[2.5px] border-[#1E2433] p-5 shadow-[0_4px_0_rgba(30,36,51,0.08)] flex flex-col justify-between">
                  <div className="flex items-center gap-2">
                    <PastelClockIcon className="w-6 h-6 shrink-0" fill="#FFF8DC" />
                    <span className="text-[13px] font-black tracking-wide text-[#1E2433]">
                      CHRONO-METERS
                    </span>
                  </div>

                  <div className="space-y-4 my-auto py-3">
                    <div>
                      <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#1E2433] mb-1">
                        <PastelClockIcon className="w-4 h-4 shrink-0" fill="#C4B5FD" />
                        <span>한국 표준시 (KST)</span>
                      </div>
                      <div className="text-[30px] sm:text-[32px] font-black font-mono tabular-nums text-[#1A202C] tracking-tight leading-none pl-1">
                        {currentTimeLocal}
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#1E2433] mb-1">
                        <PastelGlobeIcon className="w-4 h-4 shrink-0" />
                        <span>세계 표준시 (UTC)</span>
                      </div>
                      <div className="text-[30px] sm:text-[32px] font-black font-mono tabular-nums text-[#1A202C] tracking-tight leading-none pl-1">
                        {currentTimeUTC}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* ROW 2: Deep Sky Darkness + Current Weather */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
                {/* Card 2A: Deep Sky Darkness 시간 (Soft Lavender) */}
                <div className="rounded-[26px] bg-[#E8DEFF] border-[2.5px] border-[#1E2433] p-5 shadow-[0_4px_0_rgba(30,36,51,0.08)] flex flex-col justify-between relative overflow-hidden">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-lg font-black text-[#1A202C] tracking-tight">
                        Deep Sky Darkness 시간
                      </h3>
                      <PastelCloudMoonDoodle className="w-14 h-9 shrink-0 -mr-1 -mt-1" />
                    </div>

                    <div className="space-y-3.5">
                      {dsdInfo.alwaysDifficult || dsdInfo.dsdIntervals.length === 0 ? (
                        <div className="px-4 py-3.5 rounded-2xl bg-[#FFD8C2] border-[2px] border-[#1E2433] flex items-center justify-center gap-3 shadow-[0_2px_0_rgba(30,36,51,0.08)]">
                          <PastelSleepingMoonIcon className="w-11 h-11 shrink-0" />
                          <p className="text-[13.5px] font-extrabold text-[#1E2433] leading-snug text-center">
                            달빛 방해 또는 박명 부재로<br />관측에 부적합합니다.
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          {dsdInfo.dsdIntervals.map((interval, i) => (
                            <div
                              key={i}
                              className="px-4 py-3.5 rounded-2xl bg-[#D9F7EE] border-[2px] border-[#1E2433] flex items-center justify-center gap-2.5 shadow-[0_2px_0_rgba(30,36,51,0.08)]"
                            >
                              <PastelAstroStarIcon className="w-5 h-5 shrink-0" fill="#FFE07D" />
                              <span className="text-2xl font-black font-mono tabular-nums text-[#1A202C] tracking-tight">
                                {interval.start} ~ {interval.end}
                              </span>
                              <PastelAstroStarIcon className="w-5 h-5 shrink-0" fill="#FFE07D" />
                            </div>
                          ))}
                        </div>
                      )}

                      {/* White DSD Duration Box */}
                      <div className="px-4 py-5 rounded-2xl bg-white border-[2px] border-[#1E2433] text-center shadow-[0_2px_0_rgba(30,36,51,0.08)]">
                        <span className="text-[13px] font-extrabold text-[#1E2433] block mb-2">
                          DSD 지속 시간
                        </span>
                        {dsdInfo.alwaysDifficult ? (
                          <div className="font-display font-black text-[30px] sm:text-[34px] leading-none tracking-tight">
                            <span className="pastel-stroke-text text-[#F79489]">
                              관측곤란
                            </span>
                          </div>
                        ) : (
                          <div className="flex items-baseline justify-center gap-2 flex-wrap font-display font-black text-[30px] sm:text-[34px] leading-none tracking-tight tabular-nums">
                            <span className="pastel-stroke-text text-[#FFE07D]">
                              {Math.floor(dsdInfo.totalDsdMinutes / 60)}시간
                            </span>
                            <span className="pastel-stroke-text text-[#7CCBFF]">
                              {dsdInfo.totalDsdMinutes % 60}분
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Bottom Sparkles & Next DSD Countdown */}
                  <div className="mt-4 pt-2 flex items-end justify-between gap-2">
                    <PastelSparklesDoodle className="w-12 h-10 -ml-1 -mb-1 shrink-0" />
                    {!nextDsdLeft.active ? (
                      <div className="flex flex-wrap items-baseline justify-end gap-x-2 gap-y-0.5 text-right">
                        <span className="text-xs sm:text-sm font-extrabold text-[#1E2433]">
                          다음 DSD 시간까지 남은 시간:
                        </span>
                        <span className="text-lg sm:text-xl font-black text-[#1A202C] tabular-nums whitespace-nowrap">
                          {nextDsdLeft.days}일 {nextDsdLeft.hours}시간 {nextDsdLeft.minutes}분
                        </span>
                      </div>
                    ) : (
                      <div className="flex flex-wrap items-baseline justify-end gap-x-2 gap-y-0.5 text-right">
                        <span className="text-xs sm:text-sm font-extrabold text-[#1E2433]">
                          DSD 어둠 상태:
                        </span>
                        <span className="text-lg sm:text-xl font-black text-[#15803D] whitespace-nowrap">
                          현재 실시간 DSD 진행 중!
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Card 2B: 현재 날씨 상황 (Soft Mint) */}
                <div className="rounded-[26px] bg-[#D9F7EE] border-[2.5px] border-[#1E2433] p-5 shadow-[0_4px_0_rgba(30,36,51,0.08)] flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap justify-between items-center gap-2 mb-3.5">
                      <h3 className="text-lg font-black text-[#1A202C] tracking-tight">
                        현재 날씨 상황
                      </h3>
                      <span className="text-[11px] font-extrabold text-white bg-[#8A7EF0] border-[1.8px] border-[#1E2433] px-3 py-1 rounded-full flex items-center gap-1 shadow-[0_2px_0_rgba(30,36,51,0.1)]">
                        <MapPin className="w-3 h-3 shrink-0" strokeWidth={2.5} />
                        <span>{currentLocation.name} (오늘 예보)</span>
                      </span>
                    </div>

                    {realTimeWeather ? (
                      <>
                        <div className="grid grid-cols-2 gap-3 items-end mb-4">
                          {/* Temperature */}
                          <div>
                            <span className="text-xs font-extrabold text-[#1E2433] block mb-1">대기 온도</span>
                            <div className="flex items-center gap-1.5">
                              <PastelThermometerIcon className="w-7 h-8 shrink-0" />
                              <span className="text-[26px] sm:text-[28px] font-black font-mono tabular-nums text-[#1A202C] leading-none">
                                {realTimeWeather.temp}°C
                              </span>
                            </div>
                          </div>

                          {/* Wind Speed & Direction */}
                          <div className="relative">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-xs font-extrabold text-[#1E2433]">풍향 풍속 (Gust)</span>
                              <PastelWindIcon className="w-9 h-6 shrink-0 -mr-1" />
                            </div>
                            <div className="flex items-center gap-1.5">
                              <span className="text-[20px] sm:text-[22px] font-black text-[#1A202C] leading-none whitespace-nowrap">
                                {getWindDirectionKo(realTimeWeather.windDirection)} {realTimeWeather.windSpeed}m/s
                              </span>
                              <PastelCompassMiniIcon
                                className="w-6 h-6 shrink-0"
                                rotation={realTimeWeather.windDirection || 0}
                              />
                            </div>
                            <span className="text-[10px] font-bold text-[#475569] font-mono block mt-1">
                              순간 최대 {realTimeWeather.windGust}m/s
                            </span>
                          </div>
                        </div>

                        {/* Inner Cloud Distribution Box */}
                        <div className="relative rounded-2xl bg-[#C2EEFA]/85 border-[1.8px] border-[#78C2DC] p-3.5 mt-2">
                          <PastelCloudDoodle className="w-12 h-8 absolute -top-5 right-3 pointer-events-none" />
                          <span className="text-[12.5px] font-black text-[#1A202C] block mb-2.5">
                            고도별 상세 구름층분포 및 종합 구름양
                          </span>
                          <CloudDonutChart
                            low={realTimeWeather.cloudLow}
                            mid={realTimeWeather.cloudMid}
                            high={realTimeWeather.cloudHigh}
                            total={realTimeWeather.cloudTotal}
                            variant="pastel"
                          />
                        </div>
                      </>
                    ) : (
                      <div className="p-8 text-center text-[#475569] rounded-2xl border-[2px] border-dashed border-[#1E2433]/30 bg-white/50">
                        <p className="text-sm font-bold">새로고침 버튼을 통해 기상 데이터를 갱신하십시오.</p>
                      </div>
                    )}
                  </div>

                  {/* Weather Footer */}
                  <div className="mt-4 pt-2 flex flex-wrap justify-between items-center gap-2">
                    <span className="text-[10.5px] font-bold text-[#2D3748]">
                      실황·취재·실국 발신: Open-Meteo API
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#ECE7FF] border-[1.8px] border-[#1E2433] text-[10.5px] font-extrabold text-[#1E2433] shadow-[0_1.5px_0_rgba(30,36,51,0.1)]">
                      동기화 시각: <span className="font-mono tabular-nums">{weatherSyncTime || '미정'}</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* ROW 3: Evening Data + Dawn Data + Celestial Rise/Set */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
                {/* Card 3A: 저녁 데이터 (Soft Peach) */}
                <div className="rounded-[26px] bg-[#FFE5CF] border-[2.5px] border-[#1E2433] p-5 shadow-[0_4px_0_rgba(30,36,51,0.08)] flex flex-col">
                  <div className="mb-4">
                    <span className="inline-block px-4 py-1 rounded-full bg-[#FDBB84] border-[1.8px] border-[#1E2433] text-sm font-black text-[#1E2433] shadow-[0_2px_0_rgba(30,36,51,0.1)]">
                      저녁 데이터
                    </span>
                  </div>
                  <div className="space-y-2.5 flex-1 flex flex-col justify-center">
                    <div className="flex items-center justify-between gap-2" title={formatHomeAstroDate(homeAstroTimes.sunset).dateStr}>
                      <div className="flex items-center gap-2">
                        <PastelHorizonSunIcon className="w-5 h-5 shrink-0" fill="#FB923C" glow="#EA580C" />
                        <span className="text-sm font-extrabold text-[#1E2433]">일몰</span>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-lg bg-[#FBC08D]/85 text-[14px] font-black font-mono tabular-nums text-[#1A202C]">
                        {formatHomeAstroDate(homeAstroTimes.sunset).timeStr}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2" title={formatHomeAstroDate(homeAstroTimes.civilDusk).dateStr}>
                      <div className="flex items-center gap-2">
                        <PastelHorizonSunIcon className="w-5 h-5 shrink-0" fill="#FDE047" glow="#F59E0B" />
                        <span className="text-sm font-extrabold text-[#1E2433]">시민박명 끝</span>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-lg bg-[#FBC08D]/85 text-[14px] font-black font-mono tabular-nums text-[#1A202C]">
                        {formatHomeAstroDate(homeAstroTimes.civilDusk).timeStr}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2" title={formatHomeAstroDate(homeAstroTimes.nauticalDusk).dateStr}>
                      <div className="flex items-center gap-2">
                        <PastelCompassIcon className="w-5 h-5 shrink-0" fill="#7DD3FC" />
                        <span className="text-sm font-extrabold text-[#1E2433]">항해박명 끝</span>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-lg bg-[#FBC08D]/85 text-[14px] font-black font-mono tabular-nums text-[#1A202C]">
                        {formatHomeAstroDate(homeAstroTimes.nauticalDusk).timeStr}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2" title={formatHomeAstroDate(homeAstroTimes.astronomicalDusk).dateStr}>
                      <div className="flex items-center gap-2">
                        <PastelAstroStarIcon className="w-5 h-5 shrink-0" fill="#B9A7FF" />
                        <span className="text-sm font-extrabold text-[#1E2433]">천문박명 끝</span>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-lg bg-[#FBC08D]/85 text-[14px] font-black font-mono tabular-nums text-[#1A202C]">
                        {formatHomeAstroDate(homeAstroTimes.astronomicalDusk).timeStr}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card 3B: 새벽 데이터 (Soft Baby Blue) */}
                <div className="rounded-[26px] bg-[#D4ECFA] border-[2.5px] border-[#1E2433] p-5 shadow-[0_4px_0_rgba(30,36,51,0.08)] flex flex-col">
                  <div className="mb-4">
                    <span className="inline-block px-4 py-1 rounded-full bg-[#9CD2FA] border-[1.8px] border-[#1E2433] text-sm font-black text-[#1E2433] shadow-[0_2px_0_rgba(30,36,51,0.1)]">
                      새벽 데이터
                    </span>
                  </div>
                  <div className="space-y-2.5 flex-1 flex flex-col justify-center">
                    <div className="flex items-center justify-between gap-2" title={formatHomeAstroDate(homeAstroTimes.astronomicalDawn).dateStr}>
                      <div className="flex items-center gap-2">
                        <PastelAstroStarIcon className="w-5 h-5 shrink-0" fill="#B9A7FF" />
                        <span className="text-sm font-extrabold text-[#1E2433]">천문박명 시작</span>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-lg bg-[#A5D7FB]/85 text-[14px] font-black font-mono tabular-nums text-[#1A202C]">
                        {formatHomeAstroDate(homeAstroTimes.astronomicalDawn).timeStr}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2" title={formatHomeAstroDate(homeAstroTimes.nauticalDawn).dateStr}>
                      <div className="flex items-center gap-2">
                        <PastelCompassIcon className="w-5 h-5 shrink-0" fill="#6EE7B7" />
                        <span className="text-sm font-extrabold text-[#1E2433]">항해박명 시작</span>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-lg bg-[#A5D7FB]/85 text-[14px] font-black font-mono tabular-nums text-[#1A202C]">
                        {formatHomeAstroDate(homeAstroTimes.nauticalDawn).timeStr}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2" title={formatHomeAstroDate(homeAstroTimes.civilDawn).dateStr}>
                      <div className="flex items-center gap-2">
                        <PastelHorizonSunIcon className="w-5 h-5 shrink-0" fill="#FDE047" glow="#F59E0B" />
                        <span className="text-sm font-extrabold text-[#1E2433]">시민박명 시작</span>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-lg bg-[#A5D7FB]/85 text-[14px] font-black font-mono tabular-nums text-[#1A202C]">
                        {formatHomeAstroDate(homeAstroTimes.civilDawn).timeStr}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2" title={formatHomeAstroDate(homeAstroTimes.sunrise).dateStr}>
                      <div className="flex items-center gap-2">
                        <PastelHorizonSunIcon className="w-5 h-5 shrink-0" fill="#FB923C" glow="#EA580C" />
                        <span className="text-sm font-extrabold text-[#1E2433]">일출</span>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-lg bg-[#A5D7FB]/85 text-[14px] font-black font-mono tabular-nums text-[#1A202C]">
                        {formatHomeAstroDate(homeAstroTimes.sunrise).timeStr}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card 3C: 천체 출몰 (Soft Lemon Yellow) */}
                <div className="rounded-[26px] bg-[#FFF3BF] border-[2.5px] border-[#1E2433] p-5 shadow-[0_4px_0_rgba(30,36,51,0.08)] flex flex-col">
                  <div className="mb-3.5">
                    <span className="inline-block px-4 py-1 rounded-full bg-[#FDE47F] border-[1.8px] border-[#1E2433] text-sm font-black text-[#1E2433] shadow-[0_2px_0_rgba(30,36,51,0.1)]">
                      천체 출몰
                    </span>
                  </div>
                  <div className="space-y-2 flex-1 flex flex-col justify-center">
                    <div className="flex items-center justify-between gap-2" title={formatHomeAstroDate(homeAstroTimes.sunrise).dateStr}>
                      <div className="flex items-center gap-2">
                        <PastelHorizonSunIcon className="w-5 h-5 shrink-0" fill="#FDE047" glow="#F59E0B" />
                        <span className="text-sm font-extrabold text-[#1E2433]">일출</span>
                      </div>
                      <span className="text-[15px] font-black font-mono tabular-nums text-[#1A202C]">
                        {formatHomeAstroDate(homeAstroTimes.sunrise).timeStr}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2" title={formatHomeAstroDate(homeAstroTimes.sunset).dateStr}>
                      <div className="flex items-center gap-2">
                        <PastelHorizonSunIcon className="w-5 h-5 shrink-0" fill="#FB923C" glow="#EA580C" />
                        <span className="text-sm font-extrabold text-[#1E2433]">일몰</span>
                      </div>
                      <span className="text-[15px] font-black font-mono tabular-nums text-[#1A202C]">
                        {formatHomeAstroDate(homeAstroTimes.sunset).timeStr}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2" title={formatHomeAstroDate(homeAstroTimes.moonrise).dateStr}>
                      <div className="flex items-center gap-2">
                        <PastelMoonIcon className="w-5 h-5 shrink-0" fill="#FFE07D" />
                        <span className="text-sm font-extrabold text-[#1E2433]">월출</span>
                      </div>
                      <span className="text-[15px] font-black font-mono tabular-nums text-[#1A202C]">
                        {formatHomeAstroDate(homeAstroTimes.moonrise).timeStr}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2" title={formatHomeAstroDate(homeAstroTimes.moonset).dateStr}>
                      <div className="flex items-center gap-2">
                        <PastelMoonIcon className="w-5 h-5 shrink-0" fill="#7CCBFF" />
                        <span className="text-sm font-extrabold text-[#1E2433]">월몰</span>
                      </div>
                      <span className="text-[15px] font-black font-mono tabular-nums text-[#1A202C]">
                        {formatHomeAstroDate(homeAstroTimes.moonset).timeStr}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <PastelMoonIcon className="w-5 h-5 shrink-0" fill="#C4B5FD" />
                        <span className="text-sm font-extrabold text-[#1E2433]">월령</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <div className="w-5 h-5 rounded-full border-[1.6px] border-[#1E2433] bg-[#FFF8DC] flex items-center justify-center overflow-hidden">
                          {drawMoonSVG(homeAstroTimes.moonPhasePhase, 18)}
                        </div>
                        <span className="text-[15px] font-black font-mono tabular-nums text-[#1A202C]">
                          {homeAstroTimes.moonAge}일
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {view === 'moon' && (
            <motion.div
              key="moon"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="space-y-4 flex-1 flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Pastel Header Row */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div>
                    <h2 className="text-2xl sm:text-[28px] font-black tracking-tight text-[#122646] leading-tight">
                      월간 정밀 음력·달 위상 달력
                    </h2>
                    <p className="text-xs sm:text-sm font-bold text-[#4B5568] mt-1">
                      정밀 관측용 달 차폐 필터 시간대 안내
                    </p>
                  </div>

                  <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
                    <PastelSmilingMoonCloudDoodle className="w-24 h-12 shrink-0 hidden sm:block" />

                    {/* Lavender Pill Month Switcher */}
                    <div className="flex items-center gap-2 bg-gradient-to-r from-[#8785E8] to-[#7B79DF] p-1.5 border-[2px] border-[#5D5BB8] rounded-full shadow-[0_3px_0_rgba(93,91,184,0.28)]">
                      <button
                        onClick={() => {
                          const newDate = new Date(moonCalendarViewDate.getFullYear(), moonCalendarViewDate.getMonth() - 1, 1);
                          setMoonCalendarViewDate(newDate);
                        }}
                        className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/35 text-white transition-all cursor-pointer select-none active:scale-95 flex items-center justify-center"
                        title="이전 달"
                      >
                        <ChevronLeft className="w-5 h-5" strokeWidth={2.5} />
                      </button>
                      <span className="text-lg sm:text-xl font-black font-mono tracking-tight text-white px-2 min-w-[130px] text-center select-none">
                        {moonCalendarViewDate.getFullYear()}년 {moonCalendarViewDate.getMonth() + 1}월
                      </span>
                      <button
                        onClick={() => {
                          const newDate = new Date(moonCalendarViewDate.getFullYear(), moonCalendarViewDate.getMonth() + 1, 1);
                          setMoonCalendarViewDate(newDate);
                        }}
                        className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/35 text-white transition-all cursor-pointer select-none active:scale-95 flex items-center justify-center"
                        title="다음 달"
                      >
                        <ChevronRight className="w-5 h-5" strokeWidth={2.5} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* White Rounded Calendar Board */}
                <div className="w-full overflow-x-auto rounded-[28px] border-[2px] border-[#E4E9F2] bg-white/95 shadow-[0_8px_28px_rgba(30,36,51,0.06)]">
                  <div className="min-w-[920px] p-4 sm:p-5 space-y-3">
                    {/* 7 Colored Pill Weekday Headers */}
                    <div className="grid grid-cols-7 gap-2.5 text-center text-xs sm:text-sm font-black tracking-wide">
                      <span className="py-2 rounded-full bg-[#EF5350] text-white shadow-sm">일요일</span>
                      <span className="py-2 rounded-full bg-[#2C4270] text-white shadow-sm">월요일</span>
                      <span className="py-2 rounded-full bg-[#2C4270] text-white shadow-sm">화요일</span>
                      <span className="py-2 rounded-full bg-[#5B687C] text-white shadow-sm">수요일</span>
                      <span className="py-2 rounded-full bg-[#5B687C] text-white shadow-sm">목요일</span>
                      <span className="py-2 rounded-full bg-[#5B687C] text-white shadow-sm">금요일</span>
                      <span className="py-2 rounded-full bg-[#3894E8] text-white shadow-sm">토요일</span>
                    </div>

                    {/* Dynamic Monthly Grid */}
                    <div className="grid grid-cols-7 gap-2.5">
                      {(() => {
                        const year = moonCalendarViewDate.getFullYear();
                        const month = moonCalendarViewDate.getMonth();
                        const today = new Date();
                        
                        const firstDayIdx = new Date(year, month, 1).getDay();
                        const daysNum = new Date(year, month + 1, 0).getDate();
                        
                        const cells: any[] = [];
                        
                        // Empty padding cells before month start
                        for (let p = 0; p < firstDayIdx; p++) {
                          cells.push(
                            <div
                              key={`empty-${p}`}
                              className="h-[122px] rounded-[18px] bg-[#F5F7FA]/75 border-[1.5px] border-dashed border-[#D8E0EC]"
                            />
                          );
                        }
                        
                        // Active solar month dates list
                        for (let dNum = 1; dNum <= daysNum; dNum++) {
                          const iterDate = new Date(year, month, dNum);
                          const dayOfWeek = iterDate.getDay();
                          
                          // Accurate lunar info mapped instantly
                          const lunInfo = getLunarDate(iterDate);
                          const isFirstDay = lunInfo.lunarDay === 1;
                          const isFullDay = lunInfo.lunarDay === 15;
                          
                          // Moon phase age parameters
                          const phaseVal = SunCalc.getMoonIllumination(iterDate).phase;
                          const moonAgeVal = (phaseVal * 29.53).toFixed(1);
                          
                          // Soft pastel column tint matching mockup
                          const columnStyles = [
                            { bg: 'bg-[#FFF0F0]', border: 'border-[#E8B4B4]', num: 'text-[#E05353]' }, // Sun
                            { bg: 'bg-[#EBF0FB]', border: 'border-[#B4C4E4]', num: 'text-[#2B3D6B]' }, // Mon
                            { bg: 'bg-[#EFF2F7]', border: 'border-[#C1C9D8]', num: 'text-[#2B3D6B]' }, // Tue
                            { bg: 'bg-[#EBF8F2]', border: 'border-[#B7DFCC]', num: 'text-[#1E2433]' }, // Wed
                            { bg: 'bg-[#EEF8F0]', border: 'border-[#C2DEC8]', num: 'text-[#1E2433]' }, // Thu
                            { bg: 'bg-[#EFF1F6]', border: 'border-[#C3C9D6]', num: 'text-[#1E2433]' }, // Fri
                            { bg: 'bg-[#E8F4FE]', border: 'border-[#A8D2F5]', num: 'text-[#2A85E0]' }, // Sat
                          ];

                          let backgroundClass = columnStyles[dayOfWeek].bg;
                          let borderClass = columnStyles[dayOfWeek].border;
                          let numColorClass = columnStyles[dayOfWeek].num;

                          if (isFirstDay) {
                            backgroundClass = 'bg-[#FFE5E7]';
                            borderClass = 'border-[#E88D96]';
                            numColorClass = 'text-[#D64550]';
                          } else if (isFullDay) {
                            backgroundClass = 'bg-[#FFF0D1]';
                            borderClass = 'border-[#F2BA66]';
                            numColorClass = 'text-[#D97706]';
                          }

                          const isToday =
                            today.getFullYear() === year &&
                            today.getMonth() === month &&
                            today.getDate() === dNum;

                          const isSelectedDay =
                            moonCalendarSelectedDate.getFullYear() === year &&
                            moonCalendarSelectedDate.getMonth() === month &&
                            moonCalendarSelectedDate.getDate() === dNum;

                          let ringClass = '';
                          if (isToday) {
                            backgroundClass = 'bg-[#E6FFF3]';
                            borderClass = '!border-[#2ECC71] !border-[2.5px]';
                            numColorClass = 'text-[#139A5C]';
                            ringClass = isSelectedDay
                              ? 'ring-2 ring-[#7E70E8] ring-offset-1 shadow-[0_0_18px_rgba(46,204,113,0.45)] z-10'
                              : 'shadow-[0_0_16px_rgba(46,204,113,0.45)] z-10';
                          } else if (isSelectedDay) {
                            borderClass = '!border-[#7E70E8] !border-[2.5px]';
                            ringClass = 'ring-2 ring-[#7E70E8]/35 shadow-[0_0_14px_rgba(126,112,232,0.3)] z-10';
                          }

                          // Moonrise / Moonset times from SunCalc (timezone-safe)
                          const mTimes = getMoonTimesForTargetMidnight(iterDate, currentLocation.lat, currentLocation.lng);
                          const tzOffsetHours = getTzOffset(currentLocation.lng);
                          const riseStr = mTimes.rise ? formatAstroTimeInTimezone(mTimes.rise, tzOffsetHours).timeStr : "--:--";
                          const setStr = mTimes.set ? formatAstroTimeInTimezone(mTimes.set, tzOffsetHours).timeStr : "--:--";

                          cells.push(
                            <div
                              key={`day-${dNum}`}
                              onClick={() => {
                                const newDate = new Date(year, month, dNum);
                                setMoonCalendarSelectedDate(newDate);
                                setSelectedLunarDetailDate(newDate);
                              }}
                              className={`h-[122px] p-2.5 rounded-[18px] border-[2px] ${borderClass} ${backgroundClass} ${ringClass} flex flex-col justify-between cursor-pointer select-none hover:brightness-[0.98] active:scale-[0.99] transition-all`}
                            >
                              {/* Row 1: Date, Special Badges & Moon Phase Icon */}
                              <div className="flex justify-between items-start w-full gap-1">
                                <div className="flex items-center gap-1 flex-wrap">
                                  <span className={`text-[18px] font-black leading-none ${numColorClass}`}>
                                    {dNum}
                                  </span>
                                  {isToday && (
                                    <span className="px-1.5 py-0.5 rounded-full bg-[#22B573] text-white text-[9.5px] font-black leading-none shrink-0">
                                      오늘
                                    </span>
                                  )}
                                  {isFirstDay && (
                                    <span className="px-1.5 py-0.5 rounded-full bg-[#E56B6F] text-white text-[9.5px] font-black leading-none shrink-0">
                                      초하루
                                    </span>
                                  )}
                                  {isFullDay && (
                                    <span className="px-1.5 py-0.5 rounded-full bg-[#F29F3D] text-white text-[9.5px] font-black leading-none shrink-0">
                                      보름
                                    </span>
                                  )}
                                </div>
                                <div className="shrink-0 flex items-center justify-center">
                                  {drawMoonSVG(phaseVal, 26, true)}
                                </div>
                              </div>

                              {/* Row 2: Lunar Date & Moon Age */}
                              <div className="text-[11px] font-extrabold text-[#2D3748] leading-none truncate">
                                음 {String(lunInfo.lunarMonth).padStart(2, '0')}.{String(lunInfo.lunarDay).padStart(2, '0')} · {moonAgeVal}일
                              </div>

                              {/* Row 3 & 4: Moonrise & Moonset */}
                              <div className="flex flex-col space-y-1">
                                <div className="text-[11.5px] font-mono tabular-nums font-black text-[#1A202C] leading-none flex items-center gap-1 whitespace-nowrap">
                                  <PastelTinyMoonIcon className="w-3.5 h-3.5 shrink-0" />
                                  <span>월출 {riseStr}</span>
                                </div>
                                <div className="text-[11.5px] font-mono tabular-nums font-black text-[#1A202C] leading-none flex items-center gap-1 whitespace-nowrap">
                                  <PastelTinyStarIcon className="w-3.5 h-3.5 shrink-0" />
                                  <span>월몰 {setStr}</span>
                                </div>
                              </div>
                            </div>
                          );
                        }
                        
                        // Remaining empty pads
                        const totalCellsUsed = firstDayIdx + daysNum;
                        const remainder = (7 - (totalCellsUsed % 7)) % 7;
                        for (let r = 0; r < remainder; r++) {
                          cells.push(
                            <div
                              key={`empty-end-${r}`}
                              className="h-[122px] rounded-[18px] bg-[#F5F7FA]/75 border-[1.5px] border-dashed border-[#D8E0EC]"
                            />
                          );
                        }
                        
                        return cells;
                      })()}
                    </div>
                  </div>
                </div>
              </div>

              <footer className="text-center text-[11px] text-[#64748B] font-bold pt-2 pb-1">
                실황·구름: Open-Meteo | 천체예보: 7Timer!(7T) | 음력: 한국천문연구원(KASI) | 지도·행정: OSM
              </footer>
            </motion.div>
          )}

          {view === 'weather' && (
            <motion.div
              key="weather"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="space-y-8 flex-1 flex flex-col justify-between"
            >
              <div className="space-y-8">
                {/* SECTION 1 HEADER: 기상 상황 및 DSD 장기 관측 예보 */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
                  <div>
                    <h2 className="text-2xl sm:text-[28px] font-black tracking-tight text-[#122646] leading-tight">
                      기상 상황 및 DSD 장기 관측 예보
                    </h2>
                    <div className="inline-flex items-center gap-2 mt-2.5 px-4 py-2 rounded-2xl bg-[#FFF4D6] border-[2px] border-[#1E2433] shadow-[0_3px_0_rgba(30,36,51,0.1)]">
                      <span className="text-base sm:text-lg leading-none shrink-0">📅</span>
                      <span className="text-sm sm:text-base md:text-[17px] font-black text-[#122646] tracking-tight leading-snug">
                        <span className="text-[#524FB8] mr-1">대상일:</span>
                        {(() => {
                          const nextDay = new Date(selectedDate.getTime() + 24 * 60 * 60 * 1000);
                          const nextMonthPrefix = nextDay.getMonth() !== selectedDate.getMonth() ? `${nextDay.getMonth() + 1}월 ` : '';
                          return `${selectedDate.getFullYear()}년 ${selectedDate.getMonth() + 1}월 ${selectedDate.getDate()}일 저녁 ~ ${nextMonthPrefix}${nextDay.getDate()}일 새벽 평균`;
                        })()}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm font-bold text-[#334155] mt-2">
                      시간대별 정밀 예측 분석을 통해 최적의 딥스카이 촬영 주기를 추천합니다.
                    </p>
                  </div>

                  <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
                    <PastelTelescopeDoodle className="w-24 h-12 shrink-0 hidden sm:block -mb-2" />
                    <button
                      onClick={() => {
                        fetchWeather(currentLocation.lat, currentLocation.lng);
                        fetchRealTimeWeather(currentLocation.lat, currentLocation.lng);
                      }}
                      disabled={isLoadingWeather}
                      className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-[#807DE8] to-[#716EE0] hover:brightness-105 border-[1.8px] border-[#524FB8] disabled:opacity-50 text-xs font-extrabold text-white shadow-[0_3px_0_rgba(82,79,184,0.22)] cursor-pointer active:scale-95 transition-all whitespace-nowrap"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${isLoadingWeather ? 'animate-spin' : ''}`} />
                      실시간 API 강제 동기화
                    </button>
                  </div>
                </div>

                {isWeatherBackup ? (
                  <div className="bg-white border-[2.5px] border-[#1E2433] rounded-[28px] p-6 text-center space-y-4 max-w-md mx-auto my-6 shadow-[0_5px_0_rgba(30,36,51,0.08)]">
                    <div className="w-14 h-14 rounded-full bg-[#D4F0FF] border-[2px] border-[#1E2433] flex items-center justify-center mx-auto">
                      <PastelMiniCloudIcon className="w-8 h-8" />
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-lg font-black text-[#122646]">실시간 API 기상 정보가 필요합니다</h4>
                      <p className="text-xs text-[#475569] font-bold leading-relaxed">
                        본 기상 분석 탭은 가상 백업 데이터를 사용하지 않고, 오직 기상 위성(Open-Meteo) 및 천체 예보 기류 데이터(7Timer!) API 결과만 조회합니다. 아래 버튼으로 위성 기상 동기화를 실행해주세요.
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        fetchWeather(currentLocation.lat, currentLocation.lng);
                        fetchRealTimeWeather(currentLocation.lat, currentLocation.lng);
                      }}
                      disabled={isLoadingWeather}
                      className="w-full py-3 bg-[#7E70E8] hover:bg-[#6E60D8] disabled:opacity-50 text-white border-[2px] border-[#1E2433] rounded-full text-xs font-black cursor-pointer active:scale-95 transition-all flex items-center justify-center gap-2 shadow-[0_3px_0_rgba(30,36,51,0.12)]"
                    >
                      <RefreshCw className={`w-4 h-4 ${isLoadingWeather ? 'animate-spin' : ''}`} />
                      {isLoadingWeather ? "동기화 주파수 스캔 중..." : "위성 기상 관측 동기화하기"}
                    </button>
                  </div>
                ) : (
                  <>
                    {/* CARD 1 (Image 2): 천체 촬영 적합 상황안내 */}
                    {comprehensiveAnalysis && (() => {
                      const gradeBadgeBg =
                        comprehensiveAnalysis.finalScore >= 85
                          ? 'bg-[#6EE7B7] text-[#122646]'
                          : comprehensiveAnalysis.finalScore >= 70
                            ? 'bg-[#93C5FD] text-[#122646]'
                            : comprehensiveAnalysis.finalScore >= 50
                              ? 'bg-[#FDBA74] text-[#122646]'
                              : comprehensiveAnalysis.finalScore >= 35
                                ? 'bg-[#FFB85C] text-[#122646]'
                                : 'bg-[#FCA5A5] text-[#122646]';

                      return (
                        <div className="rounded-[28px] bg-[#D4F0FF] border-[2.5px] border-[#1E2433] p-5 sm:p-6 shadow-[0_5px_0_rgba(30,36,51,0.08)] space-y-4">
                          {/* Top Row: Title + Doodles + Score Box */}
                          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                            <div>
                              <span className="text-xs font-extrabold text-[#1E2433] tracking-wide block uppercase">
                                OPEN-METEO + 7TIMER! 기상 분석
                              </span>
                              <h3 className="text-2xl font-black text-[#122646] mt-0.5 tracking-tight">
                                천체 촬영 적합 상황안내
                              </h3>
                            </div>

                            <div className="flex items-center gap-4 self-end sm:self-auto">
                              <PastelCloudMoonDoodle className="w-16 h-11 shrink-0 hidden md:block" />
                              <div className="px-5 py-2 bg-white border-[2px] border-[#1E2433] rounded-2xl text-center shadow-[0_3px_0_rgba(30,36,51,0.1)]">
                                <span className="text-[11px] text-[#1E2433] font-extrabold block leading-tight">
                                  종합 적합 지수
                                </span>
                                <div className="flex items-baseline justify-center gap-1 mt-0.5">
                                  <span className="text-3xl font-black font-mono tabular-nums tracking-tight bg-gradient-to-r from-[#E64980] via-[#F59F00] to-[#2B8A3E] bg-clip-text text-transparent">
                                    {comprehensiveAnalysis.finalScore}
                                  </span>
                                  <span className="text-xs font-extrabold text-[#475569]">/ 100</span>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Location Pill */}
                          <div className="flex flex-wrap items-center gap-2.5">
                            <div className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F2FBFF] border-[1.5px] border-[#A8D6ED] text-xs sm:text-sm font-extrabold text-[#122646]">
                              <span>📍</span>
                              <span>관측지: {currentLocation.name}</span>
                            </div>
                          </div>

                          {/* Grade Row */}
                          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#F2FBFF] px-4 py-3 rounded-2xl border-[1.5px] border-[#A8D6ED]">
                            <div className="flex items-center gap-2">
                              <span className="w-2.5 h-2.5 rounded-full bg-[#F59F00] shrink-0" />
                              <span className="text-sm font-black text-[#122646]">천체 촬영 종합 적합도 및 권장 등급</span>
                            </div>
                            <div className={`px-4 py-1.5 rounded-xl font-black text-sm shadow-sm ${gradeBadgeBg}`}>
                              적합 등급: {comprehensiveAnalysis.grade}
                            </div>
                          </div>

                          {/* 5 Pastel Metric Cards */}
                          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                            {/* 1. Avg Cloud */}
                            <div className="rounded-2xl bg-[#F7FCFF] border-[2px] border-[#1E2433] p-3 text-center flex flex-col items-center justify-center min-h-[108px] shadow-[0_2px_0_rgba(30,36,51,0.08)]">
                              <span className="text-xs font-extrabold text-[#1E2433] mb-1.5">평균 구름량</span>
                              <div className="relative w-12 h-12 flex items-center justify-center">
                                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                                  <circle cx="18" cy="18" r="14.5" fill="transparent" stroke="#D5E3EE" strokeWidth="3.8" />
                                  <circle
                                    cx="18"
                                    cy="18"
                                    r="14.5"
                                    fill="transparent"
                                    stroke="#7E70E8"
                                    strokeWidth="3.8"
                                    strokeDasharray={`${(Math.round(comprehensiveAnalysis.avgCloud) / 100) * 91.1} 91.1`}
                                    strokeLinecap="round"
                                  />
                                </svg>
                                <span className="absolute text-[11px] font-black font-mono tabular-nums text-[#122646]">
                                  {Math.round(comprehensiveAnalysis.avgCloud)}%
                                </span>
                              </div>
                            </div>

                            {/* 2. Avg Seeing */}
                            <div className="rounded-2xl bg-[#C7F2CA] border-[2px] border-[#1E2433] p-3 text-center flex flex-col items-center justify-center min-h-[108px] shadow-[0_2px_0_rgba(30,36,51,0.08)]">
                              <span className="text-xs font-extrabold text-[#1E2433] mb-1.5">평균 대기시잉</span>
                              <span className="text-base font-black font-mono text-[#122646] leading-tight">
                                {comprehensiveAnalysis.has7Timer
                                  ? `${Math.round(comprehensiveAnalysis.avgSeeing)}/8 (${getSeeingDescription(Math.round(comprehensiveAnalysis.avgSeeing))})`
                                  : "N/A"}
                              </span>
                            </div>

                            {/* 3. Avg Transparency */}
                            <div className="rounded-2xl bg-[#E3D4FF] border-[2px] border-[#1E2433] p-3 text-center flex flex-col items-center justify-center min-h-[108px] shadow-[0_2px_0_rgba(30,36,51,0.08)]">
                              <span className="text-xs font-extrabold text-[#1E2433] mb-1.5">평균 대기투명도</span>
                              <span className="text-base font-black font-mono text-[#122646] leading-tight">
                                {comprehensiveAnalysis.has7Timer
                                  ? `${Math.round(comprehensiveAnalysis.avgTrans)}/8 (${getTransparencyDescription(Math.round(comprehensiveAnalysis.avgTrans))})`
                                  : "N/A"}
                              </span>
                            </div>

                            {/* 4. Temp / Humidity */}
                            <div className="rounded-2xl bg-[#FFD3D3] border-[2px] border-[#1E2433] p-3 text-center flex flex-col items-center justify-center min-h-[108px] shadow-[0_2px_0_rgba(30,36,51,0.08)]">
                              <span className="text-xs font-extrabold text-[#1E2433] mb-1.5">기온 / 습도</span>
                              <span className="text-base font-black font-mono tabular-nums text-[#122646] leading-tight">
                                {Math.round(comprehensiveAnalysis.avgTemp)}°C / {Math.round(comprehensiveAnalysis.avgHumid)}%
                              </span>
                            </div>

                            {/* 5. Dewpoint / Wind */}
                            <div className="rounded-2xl bg-[#FFF0CC] border-[2px] border-[#1E2433] p-3 text-center flex flex-col items-center justify-center min-h-[108px] shadow-[0_2px_0_rgba(30,36,51,0.08)] col-span-2 sm:col-span-1">
                              <span className="text-xs font-extrabold text-[#1E2433] mb-1.5">이슬점 / 풍속</span>
                              <span className="text-base font-black font-mono tabular-nums text-[#122646] leading-tight">
                                {comprehensiveAnalysis.avgDewpoint.toFixed(1)}°C / {comprehensiveAnalysis.avgWind.toFixed(1)}m/s
                              </span>
                            </div>
                          </div>

                          {/* Diagnostic & Advice Pastel Banners */}
                          <div className="space-y-2.5">
                            <div className="rounded-2xl bg-[#FFC5B5] border-[1.8px] border-[#E89885] px-4 py-3 text-xs sm:text-[13px] font-bold text-[#122646] leading-relaxed">
                              🚨 <strong className="font-black">종합 기상 진단:</strong> {comprehensiveAnalysis.comment}
                            </div>
                            <div className="rounded-2xl bg-[#FFF1B3] border-[1.8px] border-[#E5CE70] px-4 py-3 text-xs sm:text-[13px] font-bold text-[#122646] leading-relaxed">
                              💡 <strong className="font-black">정밀 관측 권장 사항:</strong> {comprehensiveAnalysis.advice}
                            </div>
                          </div>
                        </div>
                      );
                    })()}

                    {/* SECTION 2 (Image 3): 실시간 기상 관측 상황 */}
                    {(() => {
                      const wx = realTimeWeather || liveWeather;
                      if (!wx) return null;
                      const dpTemp = calculateDewPoint(wx.temp, wx.humidity).toFixed(1);
                      const cloudStatus = wx.cloudTotal <= 10 ? "맑음" : wx.cloudTotal <= 35 ? "대체로 맑음" : wx.cloudTotal <= 70 ? "구름 조금" : "흐림";

                      const cloudCards = [
                        { title: '종합 구름양 (전천)', center: 'Total', value: wx.cloudTotal, bg: 'bg-[#6C4EC8]', track: '#4D3499', stroke: '#C792FF' },
                        { title: '하층운 (~2km)', center: 'Low', value: wx.cloudLow, bg: 'bg-[#00969B]', track: '#006E73', stroke: '#6CF0EE' },
                        { title: '중층운 (2~6km)', center: 'Mid', value: wx.cloudMid, bg: 'bg-[#3B7BF2]', track: '#2556B8', stroke: '#9BC5FF' },
                        { title: '상층운 (6km~)', center: 'High', value: wx.cloudHigh, bg: 'bg-[#9F36A8]', track: '#73227A', stroke: '#F29DF7' },
                      ];

                      return (
                        <div className="space-y-4">
                          {/* Section Header */}
                          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3">
                            <div>
                              <span className="text-xs font-extrabold text-[#1E2433] tracking-wider uppercase block">
                                REAL-TIME WEATHER STATUS
                              </span>
                              <h3 className="text-2xl font-black text-[#122646] tracking-tight mt-0.5">
                                실시간 기상 관측 상황
                              </h3>
                            </div>

                            <div className="flex items-center gap-3 self-end sm:self-auto">
                              <PastelTelescopeDoodle className="w-24 h-12 shrink-0 hidden md:block -mb-2" />
                              <span className="px-4 py-1.5 text-xs font-extrabold text-white bg-[#2B8A5E] rounded-full flex items-center gap-2 shadow-sm">
                                <span className="w-2 h-2 rounded-full bg-[#6EE7B7] animate-pulse" />
                                실시간 관측 ({currentLocation.name})
                              </span>
                            </div>
                          </div>

                          {/* 4 Crisp White Stat Cards */}
                          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
                            {/* State & Temp */}
                            <div className="p-4 rounded-2xl bg-white border border-[#E5EBF2] shadow-[0_4px_14px_rgba(30,36,51,0.06)] flex flex-col justify-between gap-2">
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-xs font-extrabold text-[#475569]">현재 상태 & 기온</span>
                                <PastelSunSmileIcon className="w-7 h-7 shrink-0" />
                              </div>
                              <div className="flex items-baseline gap-1.5 flex-wrap">
                                <span className="text-lg font-black text-[#122646]">{cloudStatus}</span>
                                <span className="text-lg font-black font-mono tabular-nums text-[#122646]">☀️ {wx.temp}°C</span>
                              </div>
                            </div>

                            {/* Humidity */}
                            <div className="p-4 rounded-2xl bg-white border border-[#E5EBF2] shadow-[0_4px_14px_rgba(30,36,51,0.06)] flex flex-col justify-between gap-2">
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-xs font-extrabold text-[#475569]">상대 습도</span>
                                <PastelDropletIcon className="w-6 h-6 shrink-0" />
                              </div>
                              <span className="text-2xl font-black font-mono tabular-nums text-[#122646]">
                                {wx.humidity}%
                              </span>
                            </div>

                            {/* Dew Point */}
                            <div className="p-4 rounded-2xl bg-white border border-[#E5EBF2] shadow-[0_4px_14px_rgba(30,36,51,0.06)] flex flex-col justify-between gap-2">
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-xs font-extrabold text-[#475569]">이슬점 온도</span>
                                <PastelLeafDropIcon className="w-7 h-7 shrink-0" />
                              </div>
                              <span className="text-2xl font-black font-mono tabular-nums text-[#122646]">
                                {dpTemp}°C
                              </span>
                            </div>

                            {/* Wind Speed / Direction */}
                            <div className="p-4 rounded-2xl bg-white border border-[#E5EBF2] shadow-[0_4px_14px_rgba(30,36,51,0.06)] flex flex-col justify-between gap-1.5">
                              <div className="flex items-center justify-between gap-1">
                                <span className="text-xs font-extrabold text-[#475569]">풍향 / 풍속 (Gust)</span>
                                <div className="flex items-center gap-1 shrink-0">
                                  <PastelWindIcon className="w-7 h-5" />
                                  <PastelCompassMiniIcon className="w-6 h-6" rotation={wx.windDirection || 0} />
                                </div>
                              </div>
                              <div>
                                <div className="text-lg font-black text-[#122646] leading-tight">
                                  {getWindDirectionKo(wx.windDirection)}풍 <span className="font-mono tabular-nums">{wx.windSpeed}m/s</span>
                                </div>
                                <span className="text-[11px] font-bold text-[#64748B] font-mono block">
                                  돌풍 {wx.windGust}m/s
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Cloud Distribution Outer Sky-Blue Box + 4 Solid Jewel Cards */}
                          <div className="rounded-[26px] bg-[#D4F0FF] border-[2.5px] border-[#1E2433] p-5 shadow-[0_4px_0_rgba(30,36,51,0.08)] space-y-4">
                            <h4 className="text-sm sm:text-base font-black text-[#122646]">
                              고도별 상세 구름층분포 및 종합 구름양 (실시간 상태)
                            </h4>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
                              {cloudCards.map((c) => {
                                const circ = 163.36;
                                const offset = circ - (Math.min(100, Math.max(0, c.value)) / 100) * circ;
                                return (
                                  <div
                                    key={c.center}
                                    className={`${c.bg} border-[2px] border-[#1E2433] rounded-2xl p-4 text-white flex flex-col items-center justify-between gap-3 shadow-[0_3px_0_rgba(30,36,51,0.12)]`}
                                  >
                                    <span className="text-xs sm:text-[13px] font-black text-white/95 text-center">
                                      {c.title}
                                    </span>
                                    <div className="relative w-16 h-16 flex items-center justify-center">
                                      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 64 64">
                                        <circle
                                          stroke={c.track}
                                          strokeWidth="6"
                                          fill="transparent"
                                          r="26"
                                          cx="32"
                                          cy="32"
                                        />
                                        <circle
                                          stroke={c.stroke}
                                          strokeWidth="6"
                                          strokeDasharray={circ}
                                          strokeDashoffset={offset}
                                          strokeLinecap="round"
                                          fill="transparent"
                                          r="26"
                                          cx="32"
                                          cy="32"
                                          className="transition-all duration-700 ease-out"
                                        />
                                      </svg>
                                      <div className="absolute inset-0 flex items-center justify-center">
                                        <span className="text-[11px] font-black font-mono text-white">
                                          {c.center}
                                        </span>
                                      </div>
                                    </div>
                                    <span className="text-2xl sm:text-[26px] font-black font-mono tabular-nums text-white leading-none">
                                      {c.value}%
                                    </span>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      );
                    })()}

                    {/* SECTION 3 (Image 4): 시간별 예보(24시간) */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="text-2xl font-black text-[#122646] tracking-tight">
                          시간별 예보(24시간)
                        </h3>
                        <PastelSmilingMoonCloudDoodle className="w-20 h-10 shrink-0" />
                      </div>

                      <div
                        ref={hourlyScroll.ref}
                        onMouseDown={hourlyScroll.onMouseDown}
                        onMouseLeave={hourlyScroll.onMouseLeave}
                        onMouseUp={hourlyScroll.onMouseUp}
                        onMouseMove={hourlyScroll.onMouseMove}
                        className="w-full flex gap-3.5 overflow-x-auto pb-4 pt-2 px-1 cursor-grab active:cursor-grabbing select-none"
                      >
                        {hourlyPreciseForecast.map((h, i) => {
                          const hDate = new Date(h.timeMs);
                          const month = hDate.getMonth() + 1;
                          const dateNum = hDate.getDate();
                          const hr = String(hDate.getHours()).padStart(2, '0');
                          const dayName = ["일", "월", "화", "수", "목", "금", "토"][hDate.getDay()];
                          const dateLabel = `${month}.${dateNum}(${dayName})`;

                          const cardStyle = h.isDsdActive
                            ? "bg-[#FFF8FF] border-[#7B4CE2] shadow-[0_0_20px_rgba(123,76,226,0.28)]"
                            : "bg-[#FFF6EB] border-[#F0A47C] shadow-[0_4px_12px_rgba(240,164,124,0.14)]";

                          return (
                            <div
                              key={i}
                              className={`min-w-[228px] w-[228px] p-4 rounded-[24px] border-[2.5px] ${cardStyle} transition-all flex flex-col justify-between shrink-0`}
                            >
                              {/* Top Date, Hour & Badge/Moon */}
                              <div>
                                <div className="flex items-start justify-between gap-1">
                                  <div>
                                    <span className="text-xs font-extrabold text-[#1E2433] block leading-tight">
                                      {dateLabel}
                                    </span>
                                    <span className="text-2xl font-black font-mono tabular-nums text-[#122646] block leading-tight mt-0.5">
                                      {hr}:00시
                                    </span>
                                  </div>

                                  {h.isDsdActive ? (
                                    <span className="px-2 py-0.5 rounded-full bg-[#8E5DF2] text-white text-[10px] font-black shrink-0 shadow-sm">
                                      ★ 적기 ★
                                    </span>
                                  ) : (
                                    <PastelMiniCloudMoonIcon className="w-8 h-8 shrink-0 -mt-1 -mr-1" />
                                  )}
                                </div>

                                {/* Coral Temp Pill */}
                                <span className="inline-block text-xs font-black font-mono tabular-nums text-white bg-[#F08C6A] px-3 py-1 rounded-full mt-2 shadow-sm">
                                  기온 {h.temp}°C
                                </span>
                              </div>

                              {/* Atmospheric Data */}
                              <div className="mt-3.5 space-y-1.5 text-xs">
                                <div className="flex justify-between items-center">
                                  <span className="font-extrabold text-[#1E2433]">습도</span>
                                  <span className="font-black font-mono tabular-nums text-[#122646]">{h.humidity}%</span>
                                </div>
                                <div className="flex justify-between items-center">
                                  <span className="font-extrabold text-[#1E2433]">이슬점 온도</span>
                                  <span className="font-black font-mono tabular-nums text-[#122646]">
                                    {calculateDewPoint(h.temp, h.humidity).toFixed(1)}°C
                                  </span>
                                </div>
                                <div className="flex justify-between items-center">
                                  <span className="font-extrabold text-[#1E2433]">풍향 풍속</span>
                                  <span className="font-black font-mono tabular-nums text-[#122646]">
                                    {getWindDirectionKo(h.windDirection)} {h.windSpeed}m/s
                                  </span>
                                </div>

                                {/* Cloud Layer Concentric Donut + Numeric Breakdown */}
                                <div className="border-t border-[#E8D5C4] pt-2.5 mt-2.5 space-y-1.5">
                                  <span className="text-[11px] font-black text-[#122646] block">
                                    고도별 구름량 분포
                                  </span>
                                  <CloudDonutChart
                                    low={h.cloudLow}
                                    mid={h.cloudMid}
                                    high={h.cloudHigh}
                                    total={h.cloudTotal}
                                    variant="pastel-compact"
                                  />
                                </div>

                                {/* Seeing & Transparency */}
                                <div className="border-t border-[#E8D5C4] pt-2 mt-2 space-y-1">
                                  <div className="flex justify-between items-center">
                                    <span className="font-black text-[#122646]">시잉</span>
                                    <span className="font-black font-mono text-[#122646]">
                                      {h.seeing !== undefined ? `${h.seeing}/8 (${getSeeingDescription(h.seeing)})` : "보통"}
                                    </span>
                                  </div>
                                  <div className="flex justify-between items-center">
                                    <span className="font-black text-[#122646]">투명도</span>
                                    <span className="font-black font-mono text-[#122646]">
                                      {h.transparency !== undefined ? `${h.transparency}/8 (${getTransparencyDescription(h.transparency)})` : "보통"}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* SECTION 4 (Image 5): 일별 예보(16일간) */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="text-2xl font-black text-[#122646] tracking-tight">
                          일별 예보(16일간)
                        </h3>
                        <PastelCloudMoonDoodle className="w-16 h-10 shrink-0" />
                      </div>

                      <div
                        ref={dailyScroll.ref}
                        onMouseDown={dailyScroll.onMouseDown}
                        onMouseLeave={dailyScroll.onMouseLeave}
                        onMouseUp={dailyScroll.onMouseUp}
                        onMouseMove={dailyScroll.onMouseMove}
                        className="w-full flex gap-3.5 overflow-x-auto pb-4 pt-3 px-1 cursor-grab active:cursor-grabbing select-none"
                      >
                        {dailyForecasts.map((day, dIdx) => {
                          const isNewMonthStart = day.dateStr.endsWith('.1');
                          const borderStyle = day.isDsdDifficult
                            ? 'border-[#E6A9A9] bg-[#FFFDFB]'
                            : isNewMonthStart
                              ? 'border-[#3B7CB8] bg-[#F8FCFF]'
                              : 'border-[#E7B482] bg-[#FFFDF8]';

                          return (
                            <div
                              key={dIdx}
                              className={`relative min-w-[206px] w-[206px] p-4 rounded-[24px] border-[2.5px] ${borderStyle} shadow-[0_4px_12px_rgba(30,36,51,0.06)] transition-all flex flex-col justify-between shrink-0`}
                            >
                              {/* Cute Tiny Corner Moon */}
                              <PastelTinyMoonIcon className="w-6 h-6 absolute -top-2.5 right-2 pointer-events-none" />

                              {/* Centered Date & Status Pill */}
                              <div className="text-center space-y-1.5">
                                <span className="text-xl font-black text-[#122646] block leading-tight">
                                  {day.dateStr}({day.dayName})
                                </span>
                                {day.isDsdDifficult ? (
                                  <span className="inline-block px-3.5 py-0.5 rounded-full bg-[#E86D6D] text-white text-xs font-black shadow-sm">
                                    관측곤란
                                  </span>
                                ) : (
                                  <span className="inline-block px-3.5 py-0.5 rounded-full bg-[#1FA866] text-white text-xs font-black shadow-sm">
                                    진정어둠
                                  </span>
                                )}
                              </div>

                              {/* Butter-Cream DSD Interval Box */}
                              <div className="rounded-2xl bg-[#FFF0CC] px-3 py-3 text-center my-3 space-y-1">
                                <span className="text-xs font-extrabold text-[#1E2433] block">
                                  DSD 구간 범위
                                </span>
                                {day.isDsdDifficult ? (
                                  <p className="text-sm font-black text-[#B91C1C]">관측 곤란</p>
                                ) : (
                                  <>
                                    <p className="text-[14px] font-black font-mono tabular-nums text-[#122646] leading-snug">
                                      DSD: {day.dsdStartStr} ~<br />~ {day.dsdEndStr}
                                    </p>
                                    <p className="text-[13px] font-black text-[#6B46C1]">
                                      {day.dsdDurationStr}
                                    </p>
                                  </>
                                )}
                              </div>

                              {/* Bottom 4 Metrics with Mini Pastel Icons */}
                              <div className="space-y-2 text-xs">
                                <div className="flex items-center justify-between gap-1">
                                  <span className="flex items-center gap-1.5 font-extrabold text-[#1E2433]">
                                    <PastelMiniCloudMoonIcon className="w-5 h-5 shrink-0" />
                                    구름평균
                                  </span>
                                  <span className="font-black font-mono tabular-nums text-[14px] text-[#122646]">
                                    {Math.round(day.avgCloudTotal)}%
                                  </span>
                                </div>

                                <div className="flex items-center justify-between gap-1">
                                  <span className="flex items-center gap-1.5 font-extrabold text-[#1E2433]">
                                    <PastelThermometerIcon className="w-5 h-5 shrink-0" />
                                    온도평균
                                  </span>
                                  <span className="font-black font-mono tabular-nums text-[14px] text-[#122646]">
                                    {Math.round(day.avgTemp)}°C
                                  </span>
                                </div>

                                <div className="flex items-center justify-between gap-1">
                                  <span className="flex items-center gap-1.5 font-extrabold text-[#1E2433]">
                                    <PastelSunSmileIcon className="w-5 h-5 shrink-0" />
                                    대기 시잉
                                  </span>
                                  <span className="font-black font-mono text-[12px] text-[#122646] text-right leading-tight">
                                    {!day.isDsdDifficult && day.avgSeeing > 0
                                      ? `${Math.round(day.avgSeeing)}/8 (${getSeeingDescription(Math.round(day.avgSeeing))})`
                                      : "N/A"}
                                  </span>
                                </div>

                                <div className="flex items-center justify-between gap-1">
                                  <span className="flex items-center gap-1.5 font-extrabold text-[#1E2433]">
                                    <PastelMiniCloudIcon className="w-5 h-5 shrink-0" />
                                    대기 투명도
                                  </span>
                                  <span className="font-black font-mono text-[12px] text-[#122646] text-right leading-tight">
                                    {!day.isDsdDifficult && day.avgTransparency > 0
                                      ? `${Math.round(day.avgTransparency)}/8 (${getTransparencyDescription(Math.round(day.avgTransparency))})`
                                      : "N/A"}
                                  </span>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </>
                )}
              </div>

              <footer className="text-center text-[11px] text-[#64748B] font-bold pt-2 pb-1">
                실황·구름: Open-Meteo | 천체예보: 7Timer!(7T) | 음력: 한국천문연구원(KASI) | 지도·행정: OSM
              </footer>
            </motion.div>
          )}

          {view === 'planets' && (
            <PlanetsView
              selectedDate={selectedDate}
              currentTime={nowState}
              currentLocation={currentLocation}
              tzOffsetHours={getTzOffset(currentLocation.lng)}
              formatAstroTimeInTimezone={formatAstroTimeInTimezone}
            />
          )}

          {view === 'map' && (
            <motion.div
              key="map"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="space-y-6 flex-1 flex flex-col justify-between"
            >
              <div className="space-y-5">
                {/* Map View Pastel Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
                  <div>
                    <h2 className="text-2xl sm:text-[28px] font-black tracking-tight text-[#122646] leading-tight">
                      관측지 위치 선택 및 지도
                    </h2>
                    <div className="inline-flex flex-wrap items-center gap-2 mt-2.5 px-4 py-2 rounded-2xl bg-[#FFF4D6] border-[2px] border-[#1E2433] shadow-[0_3px_0_rgba(30,36,51,0.1)]">
                      <span className="text-base sm:text-lg leading-none shrink-0">📍</span>
                      <span className="text-sm sm:text-base font-black text-[#122646] tracking-tight leading-snug">
                        <span className="text-[#524FB8] mr-1">현재 관측지:</span>
                        {currentLocation.name}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm font-bold text-[#334155] mt-2">
                      행정구역을 검색하거나 지도를 클릭해 정확한 천체 관측 좌표를 설정하고 즐겨찾기에 저장하세요.
                    </p>
                  </div>

                  <PastelTelescopeDoodle className="w-24 h-12 shrink-0 hidden sm:block -mb-1" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {/* Search & Saved Locations side column */}
                  <div className="space-y-5 md:col-span-1">
                    {/* Search Card (Soft Sky Blue) */}
                    <div className="rounded-[26px] bg-[#D4F0FF] border-[2.5px] border-[#1E2433] p-5 shadow-[0_4px_0_rgba(30,36,51,0.08)] space-y-3.5">
                      <div>
                        <span className="text-[10px] text-[#1E2433] font-extrabold font-mono tracking-widest block uppercase">
                          SEARCH & LOCATE
                        </span>
                        <h3 className="text-base font-black text-[#122646] mt-0.5">관측지 검색</h3>
                      </div>

                      {/* Search block */}
                      <div className="flex gap-2 relative">
                        <div className="relative flex-1">
                          <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            placeholder="행정구역 검색 (예: 소백산, 강릉)"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') handleSearchCommit();
                            }}
                            className="w-full pl-9 pr-3 py-2 bg-white hover:bg-[#FAFDFF] text-xs sm:text-sm font-bold border-[2px] border-[#1E2433] focus:border-[#7E70E8] rounded-xl outline-none text-[#122646] placeholder:text-[#94A3B8] text-ellipsis shadow-[0_2px_0_rgba(30,36,51,0.08)]"
                          />
                        </div>
                        <button
                          onClick={handleSearchCommit}
                          disabled={isSearching}
                          className="px-3.5 bg-[#7E70E8] hover:bg-[#6E60D8] disabled:opacity-50 border-[2px] border-[#1E2433] font-black rounded-xl text-white select-none cursor-pointer active:scale-95 transition-all text-xs shadow-[0_2px_0_rgba(30,36,51,0.14)] whitespace-nowrap"
                        >
                          검색
                        </button>
                      </div>

                      {/* Auto-suggestions dropdown */}
                      {searchResults.length > 0 && (
                        <div className="bg-white border-[2px] border-[#1E2433] rounded-2xl overflow-hidden divide-y divide-[#E2E8F0] shadow-[0_3px_0_rgba(30,36,51,0.1)]">
                          {searchResults.map((item, idx) => (
                            <div
                              key={idx}
                              onClick={() => {
                                const lat = parseFloat(item.lat);
                                const lon = parseFloat(item.lon);
                                // Shorter label split
                                const cleanLabel = item.display_name.split(',')[0] || "검색 위치";
                                handleCoordSelect(lat, lon, cleanLabel);
                                handleMapFlyTo(lat, lon);
                                setSearchResults([]);
                              }}
                              className="p-3 text-xs text-[#1E2433] hover:bg-[#F3EEFF] cursor-pointer select-none transition-colors"
                            >
                              <p className="font-extrabold text-[#122646]">{item.display_name.split(',').slice(0, 2).join(',')}</p>
                              <span className="text-[10px] text-[#524FB8] font-mono font-bold block mt-0.5">
                                LAT:{parseFloat(item.lat).toFixed(4)} · LON:{parseFloat(item.lon).toFixed(4)}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Registered Favorites block (Soft Lavender) */}
                    <div className="rounded-[26px] bg-[#E8DEFF] border-[2.5px] border-[#1E2433] p-5 shadow-[0_4px_0_rgba(30,36,51,0.08)] space-y-4">
                      <div className="flex justify-between items-center gap-2">
                        <div>
                          <span className="text-[10px] text-[#475569] font-extrabold font-mono tracking-widest block uppercase">
                            MY FAVORITES (최대 3개)
                          </span>
                          <h3 className="text-base font-black text-[#122646] mt-0.5">즐겨찾기 관측지</h3>
                        </div>

                        <button
                          onClick={registerCurrentAsFavorite}
                          className="text-[11px] font-black text-[#524FB8] bg-white hover:bg-[#FFF4D6] border-[1.8px] border-[#1E2433] rounded-full px-3 py-1 select-none cursor-pointer active:scale-95 transition-all shadow-[0_2px_0_rgba(30,36,51,0.1)] whitespace-nowrap"
                        >
                          + 현재지 추가
                        </button>
                      </div>

                      <div className="space-y-3">
                        {favorites.length === 0 ? (
                          <div className="text-center py-7 px-4 rounded-2xl border-[2px] border-dashed border-[#A79BE8] bg-white/80 text-[#475569] text-xs space-y-1.5">
                            <p className="font-black text-[#122646]">저장된 관측지가 없습니다</p>
                            <p className="text-[11px] text-[#64748B] font-bold leading-relaxed">
                              상단 검색창에서 위치를 검색하거나 지도 화면을 클릭한 후,<br />
                              <strong className="text-[#524FB8]">[+ 현재지 추가]</strong> 버튼으로 최대 3개까지 저장할 수 있습니다.
                            </p>
                          </div>
                        ) : (
                          favorites.map((fav, idx) => {
                            const isCurrentFav =
                              Math.abs(fav.lat - currentLocation.lat) < 0.001 &&
                              Math.abs(fav.lng - currentLocation.lng) < 0.001;
                            return (
                              <div
                                key={idx}
                                className={`p-3.5 rounded-2xl border-[2px] border-[#1E2433] transition-all flex flex-col gap-2 ${
                                  isCurrentFav
                                    ? 'bg-[#D9F7EE] ring-2 ring-[#7E70E8] shadow-[0_3px_0_rgba(30,36,51,0.12)]'
                                    : 'bg-white hover:bg-[#FAF7FF] shadow-[0_2px_0_rgba(30,36,51,0.08)]'
                                }`}
                              >
                                <div className="flex items-center justify-between gap-1">
                                  {editingFavId === idx ? (
                                    <div className="flex items-center gap-1.5 flex-1 mr-1">
                                      <input
                                        type="text"
                                        value={editingNameText}
                                        onChange={(e) => setEditingNameText(e.target.value)}
                                        className="w-full px-2.5 py-1 bg-white text-xs font-bold border-[1.8px] border-[#1E2433] focus:border-[#7E70E8] rounded-lg text-[#122646] outline-none"
                                        maxLength={15}
                                      />
                                      <button
                                        onClick={() => saveFavoriteEdit(idx)}
                                        className="p-1 bg-[#6EE7B7] text-[#122646] border-[1.5px] border-[#1E2433] hover:brightness-95 rounded-lg cursor-pointer"
                                      >
                                        <Check className="w-3.5 h-3.5" />
                                      </button>
                                      <button
                                        onClick={() => setEditingFavId(null)}
                                        className="p-1 bg-[#FFD2C4] text-[#7F1D1D] border-[1.5px] border-[#1E2433] hover:brightness-95 rounded-lg cursor-pointer"
                                      >
                                        <X className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                  ) : (
                                    <div
                                      onClick={() => {
                                        setCurrentLocation(fav);
                                        handleMapFlyTo(fav.lat, fav.lng);
                                      }}
                                      className="font-black text-xs sm:text-[13px] text-[#122646] max-w-[165px] overflow-hidden text-ellipsis whitespace-nowrap cursor-pointer hover:text-[#524FB8] flex-1"
                                    >
                                      {fav.name}
                                    </div>
                                  )}

                                  <div className="flex items-center gap-1 shrink-0">
                                    <button
                                      onClick={() => {
                                        setEditingFavId(idx);
                                        setEditingNameText(fav.name);
                                      }}
                                      className="p-1 text-[#64748B] hover:text-[#122646] hover:bg-black/5 rounded-lg active:scale-95 transition-all cursor-pointer"
                                    >
                                      <Edit2 className="w-3.5 h-3.5" />
                                    </button>
                                    {favorites.length > 0 && (
                                      <button
                                        onClick={() => removeFavoriteLoc(idx)}
                                        className="p-1 text-[#64748B] hover:text-[#DC2626] hover:bg-rose-100 rounded-lg active:scale-95 transition-all cursor-pointer"
                                      >
                                        <X className="w-3.5 h-3.5" />
                                      </button>
                                    )}
                                  </div>
                                </div>

                                <div
                                  onClick={() => {
                                    setCurrentLocation(fav);
                                    handleMapFlyTo(fav.lat, fav.lng);
                                  }}
                                  className="cursor-pointer space-y-0.5 pt-1 border-t border-[#1E2433]/10"
                                >
                                  <span className="text-[10.5px] text-[#334155] font-mono font-bold block leading-none">
                                    LAT: {fav.lat.toFixed(4)}° / LON: {fav.lng.toFixed(4)}°
                                  </span>
                                  <span className="text-[10px] text-[#64748B] font-mono font-semibold block">
                                    DMS: {convertToDMS(fav.lat, true)}
                                  </span>
                                </div>
                              </div>
                            );
                          })
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Leaflet map display columns */}
                  <div className="md:col-span-2 space-y-5">
                    {/* Interactive Map Card (Soft Mint) */}
                    <div className="rounded-[26px] bg-[#D9F7EE] border-[2.5px] border-[#1E2433] overflow-hidden p-4 sm:p-5 flex flex-col h-[520px] shadow-[0_4px_0_rgba(30,36,51,0.08)]">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2.5 mb-3">
                        <div>
                          <span className="text-[10px] text-[#1E2433] font-extrabold font-mono tracking-widest block uppercase">
                            INTERACTIVE SELECTOR MAP
                          </span>
                          <p className="text-xs text-[#334155] font-bold mt-0.5">
                            지도를 클릭하여 즉각 핀포인트 마커 및 위경도를 동기화하세요
                          </p>
                        </div>
                        <div className="inline-flex items-center flex-nowrap shrink-0 overflow-x-auto max-w-full bg-white p-1 rounded-full border-[2px] border-[#1E2433] gap-0.5 text-[11px] font-black shadow-[0_2px_0_rgba(30,36,51,0.08)] scrollbar-none">
                          <button
                            onClick={() => setMapStyle('streets')}
                            className={`px-2.5 py-1 rounded-full transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                              mapStyle === 'streets'
                                ? 'bg-[#7E70E8] text-white shadow-sm'
                                : 'text-[#475569] hover:text-[#122646]'
                            }`}
                          >
                            🗺️ 위치지도
                          </button>
                          <button
                            onClick={() => setMapStyle('dark')}
                            className={`px-2.5 py-1 rounded-full transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                              mapStyle === 'dark'
                                ? 'bg-[#7E70E8] text-white shadow-sm'
                                : 'text-[#475569] hover:text-[#122646]'
                            }`}
                          >
                            🌌 어둡게
                          </button>
                          <button
                            onClick={() => setMapStyle('light')}
                            className={`px-2.5 py-1 rounded-full transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                              mapStyle === 'light'
                                ? 'bg-[#7E70E8] text-white shadow-sm'
                                : 'text-[#475569] hover:text-[#122646]'
                            }`}
                          >
                            ☀️ 지형도
                          </button>
                          <button
                            onClick={() => setMapStyle('voyager')}
                            className={`px-2.5 py-1 rounded-full transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                              mapStyle === 'voyager'
                                ? 'bg-[#7E70E8] text-white shadow-sm'
                                : 'text-[#475569] hover:text-[#122646]'
                            }`}
                          >
                            🛰️ 위성뷰
                          </button>
                        </div>
                      </div>

                      {/* Leaflet container */}
                      <div
                        ref={mapContainerRef}
                        className="flex-1 w-full rounded-2xl bg-[#E6F5FF] border-[2px] border-[#1E2433] overflow-hidden relative z-0 shadow-inner"
                      />
                    </div>

                    {/* Select point Live Status card (Warm Butter Cream) */}
                    <div className="rounded-[26px] bg-[#FFF4D6] border-[2.5px] border-[#1E2433] p-5 flex flex-col justify-between shadow-[0_4px_0_rgba(30,36,51,0.08)]">
                      <div>
                        <div className="flex justify-between items-center mb-3">
                          <span className="text-[10px] text-[#524FB8] font-extrabold font-mono tracking-widest block uppercase">
                            SELECTED POSITION LIVE RESOLVER
                          </span>
                          <span className="text-[11px] font-black text-[#122646] bg-white px-2.5 py-0.5 rounded-full border-[1.5px] border-[#1E2433]">
                            UTC{getTzOffset(currentLocation.lng) >= 0 ? `+${getTzOffset(currentLocation.lng)}` : getTzOffset(currentLocation.lng)}
                          </span>
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 rounded-2xl border-[2px] border-[#1E2433] shadow-[0_2px_0_rgba(30,36,51,0.08)]">
                          <div className="space-y-0.5">
                            <span className="text-[11px] text-[#64748B] block font-extrabold">선택 행정구역 / 명칭</span>
                            <span className="text-base font-black text-[#122646]">{currentLocation.name}</span>
                          </div>
                          <div className="space-y-0.5 sm:text-right shrink-0">
                            <span className="text-[11px] text-[#64748B] block font-extrabold">선택 좌표계</span>
                            <span className="text-sm font-mono font-black text-[#524FB8] tabular-nums block">
                              {currentLocation.lat.toFixed(4)}°N, {currentLocation.lng.toFixed(4)}°E
                            </span>
                            <span className="text-[10px] font-mono font-bold text-[#64748B] block">
                              {convertToDMS(currentLocation.lat, true)} · {convertToDMS(currentLocation.lng, false)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Minimalist attribution line footer */}
              <footer className="text-center text-[11px] text-[#64748B] font-bold pt-2 pb-1">
                실황·구름: Open-Meteo | 천체예보: 7Timer!(7T) | 음력: 한국천문연구원(KASI) | 지도·행정: OSM
              </footer>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Lunar Calendar Detail Modal */}
      <AnimatePresence>
        {selectedLunarDetailDate && (() => {
          const tzOffsetHours = getTzOffset(currentLocation.lng);
          const mTimes = getMoonTimesForTargetMidnight(selectedLunarDetailDate, currentLocation.lat, currentLocation.lng);
          const riseStr = mTimes.rise ? formatAstroTimeInTimezone(mTimes.rise, tzOffsetHours).timeStr : "--:--";
          const setStr = mTimes.set ? formatAstroTimeInTimezone(mTimes.set, tzOffsetHours).timeStr : "--:--";
          
          const targetMiddayUTC = new Date(Date.UTC(selectedLunarDetailDate.getFullYear(), selectedLunarDetailDate.getMonth(), selectedLunarDetailDate.getDate(), 12 - tzOffsetHours, 0, 0));
          const sunTimes = SunCalc.getTimes(targetMiddayUTC, currentLocation.lat, currentLocation.lng);
          const sunriseStr = sunTimes.sunrise ? formatAstroTimeInTimezone(sunTimes.sunrise, tzOffsetHours).timeStr : "--:--";
          const sunsetStr = sunTimes.sunset ? formatAstroTimeInTimezone(sunTimes.sunset, tzOffsetHours).timeStr : "--:--";
          
          let dayLengthStr = "--시간 --분";
          if (sunTimes.sunrise && sunTimes.sunset) {
            const diffMs = sunTimes.sunset.getTime() - sunTimes.sunrise.getTime();
            if (diffMs > 0) {
              const diffMinTot = Math.floor(diffMs / 60000);
              const hours = Math.floor(diffMinTot / 60);
              const minutes = diffMinTot % 60;
              dayLengthStr = `${hours}시간 ${minutes}분`;
            }
          }

          const phaseVal = SunCalc.getMoonIllumination(selectedLunarDetailDate).phase;
          const illuminationVal = (SunCalc.getMoonIllumination(selectedLunarDetailDate).fraction * 100).toFixed(1) + "%";
          const moonAgeVal = (phaseVal * 29.53).toFixed(1) + "일";
          const phaseName = getMoonPhaseName(phaseVal);
          const constellationVal = getMoonConstellation(selectedLunarDetailDate);
          const lunInfo = getLunarDate(selectedLunarDetailDate);
          
          return (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-[#122646]/45 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
              onClick={() => setSelectedLunarDetailDate(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.92, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: 12 }}
                transition={{ type: "spring", duration: 0.35 }}
                className="relative w-full max-w-sm bg-[#FBF4E4] border-[2.5px] border-[#1E2433] rounded-[28px] p-6 shadow-[0_12px_36px_rgba(18,38,70,0.22)] flex flex-col gap-5 text-[#1E2433]"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Header panel */}
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-black text-[#122646] tracking-tight">
                      {selectedLunarDetailDate.getMonth() + 1}월 {selectedLunarDetailDate.getDate()}일 상세
                    </h3>
                    <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-[#8A7EF0] border-[1.5px] border-[#1E2433] text-white text-[11px] font-black">
                      {phaseName}
                    </span>
                  </div>
                  <button
                    onClick={() => setSelectedLunarDetailDate(null)}
                    className="p-1.5 rounded-full text-[#1E2433] hover:bg-[#EFEAFF] bg-white border-[2px] border-[#1E2433] active:scale-90 transition-all cursor-pointer flex items-center justify-center"
                  >
                    <X className="w-4 h-4" strokeWidth={2.5} />
                  </button>
                </div>

                {/* Moon display container */}
                <div className="flex justify-center p-4 relative rounded-full overflow-hidden w-28 h-28 mx-auto bg-[#D4ECFA] border-[2.5px] border-[#1E2433] shadow-inner">
                  <div className="flex items-center justify-center w-full h-full">
                    {drawMoonSVG(phaseVal, 76, true)}
                  </div>
                </div>

                {/* Detailed Table Fields */}
                <div className="bg-white rounded-2xl border-[2px] border-[#1E2433] p-4 space-y-3 text-xs text-[#1E2433]">
                  <div className="flex justify-between items-center border-b border-[#EDF2F7] pb-2">
                    <span className="text-[#475569] font-extrabold">음력 날짜</span>
                    <span className="font-black text-[#122646] text-[13px]">{String(lunInfo.lunarMonth).padStart(2, '0')}월 {String(lunInfo.lunarDay).padStart(2, '0')}일</span>
                  </div>

                  <div className="flex justify-between items-center border-b border-[#EDF2F7] pb-2">
                    <span className="text-[#475569] font-extrabold">월령</span>
                    <span className="font-black text-[#122646] text-[13px] font-mono tabular-nums">{moonAgeVal}</span>
                  </div>

                  <div className="flex justify-between items-center border-b border-[#EDF2F7] pb-2">
                    <span className="text-[#475569] font-extrabold">조명비 (밝기)</span>
                    <span className="font-black text-[#122646] text-[13px] font-mono tabular-nums">{illuminationVal}</span>
                  </div>

                  <div className="flex justify-between items-center border-b border-[#EDF2F7] pb-2">
                    <span className="text-[#475569] font-extrabold">월출 / 월몰</span>
                    <span className="font-mono tabular-nums font-black flex items-center gap-1.5 text-[13px]">
                      <span className="text-[#D97706]">월출 {riseStr}</span>
                      <span className="text-[#94A3B8]">/</span>
                      <span className="text-[#2563EB]">월몰 {setStr}</span>
                    </span>
                  </div>

                  <div className="flex justify-between items-center border-b border-[#EDF2F7] pb-2">
                    <span className="text-[#475569] font-extrabold">일출 / 일몰</span>
                    <span className="font-mono tabular-nums font-black flex items-center gap-1.5 text-[13px]">
                      <span className="text-[#EA580C]">{sunriseStr}</span>
                      <span className="text-[#94A3B8]">/</span>
                      <span className="text-[#E11D48]">{sunsetStr}</span>
                    </span>
                  </div>

                  <div className="flex justify-between items-center border-b border-[#EDF2F7] pb-2">
                    <span className="text-[#475569] font-extrabold">낮의 길이</span>
                    <span className="font-black text-[#122646] text-[13px]">{dayLengthStr}</span>
                  </div>

                  <div className="flex justify-between items-center pt-0.5">
                    <span className="text-[#475569] font-extrabold">달 위치 (별자리)</span>
                    <span className="font-black text-[#6B46C1] text-[13px]">{constellationVal}</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>

      {/* Global persistent bottom navigation bar */}
      <nav className="fixed bottom-0 left-0 right-0 h-16 bg-[#1B1D42]/95 backdrop-blur-lg border-t-2 border-x-2 border-[#1E2433] z-40 flex items-center justify-around px-4 sm:px-6 max-w-lg mx-auto rounded-t-[26px] shadow-[0_-6px_24px_rgba(27,29,66,0.28)]">
        <button
          onClick={() => setView('home')}
          className={`flex flex-col items-center gap-1 cursor-pointer active:scale-95 transition-all ${view === 'home' ? 'text-white scale-105' : 'text-[#A0A5C8] hover:text-white'}`}
        >
          <PastelNavHomeIcon className="w-6 h-6" active={view === 'home'} />
          <span className="text-[11px] font-extrabold leading-none">홈</span>
        </button>
        <button
          onClick={() => setView('weather')}
          className={`flex flex-col items-center gap-1 cursor-pointer active:scale-95 transition-all ${view === 'weather' ? 'text-white scale-105' : 'text-[#A0A5C8] hover:text-white'}`}
        >
          <PastelNavWeatherIcon className="w-6 h-6" active={view === 'weather'} />
          <span className="text-[11px] font-extrabold leading-none">날씨</span>
        </button>
        <button
          onClick={() => setView('moon')}
          className={`flex flex-col items-center gap-1 cursor-pointer active:scale-95 transition-all ${view === 'moon' ? 'text-white scale-105' : 'text-[#A0A5C8] hover:text-white'}`}
        >
          <PastelNavMoonIcon className="w-6 h-6" active={view === 'moon'} />
          <span className="text-[11px] font-extrabold leading-none">달</span>
        </button>
        <button
          onClick={() => setView('planets')}
          className={`flex flex-col items-center gap-1 cursor-pointer active:scale-95 transition-all ${view === 'planets' ? 'text-white scale-105' : 'text-[#A0A5C8] hover:text-white'}`}
        >
          <PastelNavPlanetsIcon className="w-6 h-6" active={view === 'planets'} />
          <span className="text-[11px] font-extrabold leading-none">행성</span>
        </button>
        <button
          onClick={() => setView('map')}
          className={`flex flex-col items-center gap-1 cursor-pointer active:scale-95 transition-all ${view === 'map' ? 'text-white scale-105' : 'text-[#A0A5C8] hover:text-white'}`}
        >
          <PastelNavMapIcon className="w-6 h-6" active={view === 'map'} />
          <span className="text-[11px] font-extrabold leading-none">위치</span>
        </button>
      </nav>
    </div>
  );
}
