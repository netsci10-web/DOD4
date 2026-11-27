import React, { useMemo, useState } from 'react';
import * as Astronomy from 'astronomy-engine';
import { motion } from 'motion/react';
import { Compass, Eye, Sparkles, Telescope, Clock, Orbit } from 'lucide-react';
import {
  PastelPlanetIllustration,
  PastelSolarSystemDoodle,
  PastelTinyMoonIcon,
  PastelTinyStarIcon,
  SolarPlanetKey,
} from './PastelIcons';
import { Location } from '../types';

interface PlanetsViewProps {
  selectedDate: Date;
  currentTime: Date;
  currentLocation: Location;
  tzOffsetHours: number;
  formatAstroTimeInTimezone: (
    date: Date | null | undefined,
    tzOffsetHours: number
  ) => { dateStr: string; timeStr: string };
}

interface PlanetMeta {
  key: SolarPlanetKey;
  body: Astronomy.Body;
  koName: string;
  enName: string;
  symbol: string;
  equatorialRadiusKm: number;
  isInner: boolean;
  cardBg: string;
  pillBg: string;
  accentColor: string;
  opticsLabel: string;
  baseTip: string;
}

const PLANET_LIST: PlanetMeta[] = [
  {
    key: 'Mercury',
    body: Astronomy.Body.Mercury,
    koName: '수성',
    enName: 'Mercury',
    symbol: '☿',
    equatorialRadiusKm: 2439.7,
    isInner: true,
    cardBg: 'bg-[#F3F1ED]',
    pillBg: 'bg-[#E7E2DA]',
    accentColor: '#64748B',
    opticsLabel: '맨눈 / 쌍안경',
    baseTip: '태양과 매우 가까워 박명 직후 서쪽 또는 일출 직전 동쪽 지평선이 탁 트인 곳에서 쌍안경으로 찾는 것이 유리합니다.',
  },
  {
    key: 'Venus',
    body: Astronomy.Body.Venus,
    koName: '금성',
    enName: 'Venus',
    symbol: '♀',
    equatorialRadiusKm: 6051.8,
    isInner: true,
    cardBg: 'bg-[#FFF5D9]',
    pillBg: 'bg-[#FFE7A3]',
    accentColor: '#D97706',
    opticsLabel: '맨눈 / 소형 망원경',
    baseTip: '밤하늘에서 달 다음으로 밝아 맨눈으로 즉시 식별됩니다. 소형 망원경으로도 초승달~반달 모양의 위상 변화를 선명히 볼 수 있습니다.',
  },
  {
    key: 'Mars',
    body: Astronomy.Body.Mars,
    koName: '화성',
    enName: 'Mars',
    symbol: '♂',
    equatorialRadiusKm: 3396.2,
    isInner: false,
    cardBg: 'bg-[#FFE8E4]',
    pillBg: 'bg-[#FFD0C7]',
    accentColor: '#DC2626',
    opticsLabel: '맨눈 / 중형 망원경',
    baseTip: '붉은 오렌지빛이 돋보이며, 시직경이 10" 이상 커지는 충 전후에 중·대구경 망원경으로 극관과 어두운 지형(대시르티스)을 관측할 수 있습니다.',
  },
  {
    key: 'Jupiter',
    body: Astronomy.Body.Jupiter,
    koName: '목성',
    enName: 'Jupiter',
    symbol: '♃',
    equatorialRadiusKm: 71492.0,
    isInner: false,
    cardBg: 'bg-[#FFF0DF]',
    pillBg: 'bg-[#FFDAB3]',
    accentColor: '#C2410C',
    opticsLabel: '맨눈 / 모든 망원경 최적',
    baseTip: '시직경이 크고 밝아 소형 망원경으로도 적도 줄무늬와 4대 갈릴레이 위성(이오·유로파·가니메데·칼리스토)의 실시간 이동을 관측할 수 있습니다.',
  },
  {
    key: 'Saturn',
    body: Astronomy.Body.Saturn,
    koName: '토성',
    enName: 'Saturn',
    symbol: '♄',
    equatorialRadiusKm: 60268.0,
    isInner: false,
    cardBg: 'bg-[#FDF4D7]',
    pillBg: 'bg-[#F8E29E]',
    accentColor: '#B45309',
    opticsLabel: '맨눈 / 소~중형 망원경',
    baseTip: '배율 60배 이상에서 아름다운 고리 구조가 뚜렷하게 드러나며, 150배 이상·양호한 시잉 조건에서는 카시니 간극과 위성 타이탄을 확인할 수 있습니다.',
  },
  {
    key: 'Uranus',
    body: Astronomy.Body.Uranus,
    koName: '천왕성',
    enName: 'Uranus',
    symbol: '♅',
    equatorialRadiusKm: 25559.0,
    isInner: false,
    cardBg: 'bg-[#E1F7FB]',
    pillBg: 'bg-[#BEEFF8]',
    accentColor: '#0284C7',
    opticsLabel: '쌍안경 / 소형 망원경',
    baseTip: '광해가 적은 어두운 하늘에서 쌍안경이나 GoTo 적도의로 찾으면 은은한 청록색 원반으로 보입니다. 고배율(150배+)에서 항성과 구분됩니다.',
  },
  {
    key: 'Neptune',
    body: Astronomy.Body.Neptune,
    koName: '해왕성',
    enName: 'Neptune',
    symbol: '♆',
    equatorialRadiusKm: 24764.0,
    isInner: false,
    cardBg: 'bg-[#E4EEFF]',
    pillBg: 'bg-[#C7DCFF]',
    accentColor: '#2563EB',
    opticsLabel: '소~중형 망원경 (GoTo 권장)',
    baseTip: '약 7.8등급의 어두운 푸른 행성으로 맨눈 관측은 어렵습니다. 적경·적위 좌표와 성도를 활용해 망원경으로 겨냥하면 짙은 코발트 블루빛을 확인할 수 있습니다.',
  },
];

const CONSTELLATION_KO: Record<string, string> = {
  Ari: '양자리',
  Tau: '황소자리',
  Gem: '쌍둥이자리',
  Cnc: '게자리',
  Leo: '사자자리',
  Vir: '처녀자리',
  Lib: '천칭자리',
  Sco: '전갈자리',
  Oph: '뱀주인자리',
  Sgr: '궁수자리',
  Cap: '염소자리',
  Aqr: '물병자리',
  Psc: '물고기자리',
  Cet: '고래자리',
  Ori: '오리온자리',
  Sex: '육분의자리',
  Aur: '마차부자리',
  Crt: '컵자리',
  Hya: '바다뱀자리',
  Ser: '뱀자리',
  Sct: '방패자리',
  Peg: '페가수스자리',
  Per: '페르세우스자리',
  CMi: '작은개자리',
  Mon: '외뿔소자리',
  Pup: '고물자리',
  Mic: '현미경자리',
  PsA: '남쪽물고기자리',
  Scul: '조각실자리',
  Scl: '조각실자리',
  Eri: '에리다누스자리',
  Lep: '토끼자리',
  Crv: '까마귀자리',
  Lup: '이리자리',
  Cen: '센타우루스자리',
  CrA: '남쪽왕관자리',
};

function formatRA(raHours: number): string {
  const normalized = ((raHours % 24) + 24) % 24;
  const h = Math.floor(normalized);
  const mFloat = (normalized - h) * 60;
  const m = Math.floor(mFloat);
  const s = Math.round((mFloat - m) * 60);
  const carryM = s === 60 ? 1 : 0;
  const finalS = s === 60 ? 0 : s;
  const finalM = (m + carryM) % 60;
  const finalH = (h + (m + carryM >= 60 ? 1 : 0)) % 24;
  return `${String(finalH).padStart(2, '0')}h ${String(finalM).padStart(2, '0')}m ${String(finalS).padStart(2, '0')}s`;
}

function formatDec(decDeg: number): string {
  const sign = decDeg >= 0 ? '+' : '-';
  const abs = Math.abs(decDeg);
  const d = Math.floor(abs);
  const mFloat = (abs - d) * 60;
  const m = Math.floor(mFloat);
  const s = Math.round((mFloat - m) * 60);
  const carryM = s === 60 ? 1 : 0;
  const finalS = s === 60 ? 0 : s;
  const finalM = (m + carryM) % 60;
  const finalD = d + (m + carryM >= 60 ? 1 : 0);
  return `${sign}${String(finalD).padStart(2, '0')}° ${String(finalM).padStart(2, '0')}' ${String(finalS).padStart(2, '0')}"`;
}

function getCompassKo(az: number): string {
  const dirs = ['북', '북북동', '북동', '동북동', '동', '동남동', '남동', '남남동', '남', '남남서', '남서', '서남서', '서', '서북서', '북서', '북북서'];
  const idx = Math.round((((az % 360) + 360) % 360) / 22.5) % 16;
  return dirs[idx];
}

function formatShortDateKo(d: Date, tzOffsetHours: number): string {
  const shifted = new Date(d.getTime() + tzOffsetHours * 3600000);
  return `${shifted.getUTCFullYear()}.${String(shifted.getUTCMonth() + 1).padStart(2, '0')}.${String(shifted.getUTCDate()).padStart(2, '0')}`;
}

interface AltitudeSample {
  hourOffset: number; // 0..24 from 12:00 local on selectedDate
  label: string;
  planetAlt: number;
  sunAlt: number;
}

interface GalileanMoonPlot {
  nameKo: string;
  code: string;
  xRj: number; // positive = East (left in chart), negative = West (right in chart)
  yRj: number;
  inFront: boolean;
  color: string;
}

interface ComputedPlanetData {
  meta: PlanetMeta;
  altitude: number;
  azimuth: number;
  compassKo: string;
  isAboveHorizon: boolean;
  raText: string;
  decText: string;
  constellationKo: string;
  constellationSymbol: string;
  magnitude: number;
  angularDiameterArcsec: number;
  phasePercent: number;
  geoDistAu: number;
  helioDistAu: number;
  lightMinutes: number;
  elongationDeg: number;
  elongationSide: 'evening' | 'morning';
  ringTiltDeg?: number;
  riseTime: Date | null;
  transitTime: Date | null;
  transitMaxAlt: number | null;
  setTime: Date | null;
  nextEventLabel: string;
  nextEventDate: Date | null;
  nextEventExtra?: string;
  maxNightAlt: number;
  bestNightHourLabel: string;
  visibilityStatus: 'optimal' | 'good' | 'low' | 'difficult';
  visibilityLabel: string;
  windowLabel: string;
  altitudeSamples: AltitudeSample[];
  galileanMoons?: GalileanMoonPlot[];
}

export const PlanetsView: React.FC<PlanetsViewProps> = ({
  selectedDate,
  currentTime,
  currentLocation,
  tzOffsetHours,
  formatAstroTimeInTimezone,
}) => {
  const [timeMode, setTimeMode] = useState<'now' | 'night'>('now');
  const [selectedPlanetKey, setSelectedPlanetKey] = useState<SolarPlanetKey | null>(null);

  // Reference timestamp: either live `currentTime` or 22:00 local on `selectedDate`
  const refDate = useMemo(() => {
    if (timeMode === 'now') {
      return currentTime;
    }
    const y = selectedDate.getFullYear();
    const m = selectedDate.getMonth();
    const d = selectedDate.getDate();
    // 22:00 in observer's local timezone converted to UTC ms
    return new Date(Date.UTC(y, m, d, 22 - tzOffsetHours, 0, 0));
  }, [timeMode, currentTime, selectedDate, tzOffsetHours]);

  // Local noon on selectedDate (start of the 24h night-centered observation window: 12:00 -> next day 12:00)
  const localNoonUtc = useMemo(() => {
    const y = selectedDate.getFullYear();
    const m = selectedDate.getMonth();
    const d = selectedDate.getDate();
    return new Date(Date.UTC(y, m, d, 12 - tzOffsetHours, 0, 0));
  }, [selectedDate, tzOffsetHours]);

  const planetsData = useMemo<ComputedPlanetData[]>(() => {
    const observer = new Astronomy.Observer(currentLocation.lat, currentLocation.lng, 0);

    // Precompute Sun altitude across the 24h window (every 30 mins => 49 points)
    const sunAlts: number[] = [];
    for (let step = 0; step <= 48; step++) {
      const sampleTime = new Date(localNoonUtc.getTime() + step * 30 * 60000);
      const sunEq = Astronomy.Equator(Astronomy.Body.Sun, sampleTime, observer, true, true);
      const sunHor = Astronomy.Horizon(sampleTime, observer, sunEq.ra, sunEq.dec, 'normal');
      sunAlts.push(sunHor.altitude);
    }

    return PLANET_LIST.map((meta) => {
      const eqDate = Astronomy.Equator(meta.body, refDate, observer, true, true);
      const eqJ2000 = Astronomy.Equator(meta.body, refDate, observer, false, true);
      const hor = Astronomy.Horizon(refDate, observer, eqDate.ra, eqDate.dec, 'normal');
      const constel = Astronomy.Constellation(eqJ2000.ra, eqJ2000.dec);
      const illum = Astronomy.Illumination(meta.body, refDate);
      const elong = Astronomy.Elongation(meta.body, refDate);

      const distKm = illum.geo_dist * Astronomy.KM_PER_AU;
      const angularDiameterArcsec =
        distKm > 0 ? ((2 * Math.atan(meta.equatorialRadiusKm / distKm) * 180) / Math.PI) * 3600 : 0;
      const lightMinutes = illum.geo_dist * 8.316746397;

      // Rise / Culmination (Transit) / Set within the 24h window starting at local noon
      let riseTime: Date | null = null;
      let setTime: Date | null = null;
      let transitTime: Date | null = null;
      let transitMaxAlt: number | null = null;

      try {
        const riseRes = Astronomy.SearchRiseSet(meta.body, observer, +1, localNoonUtc, 1.0);
        riseTime = riseRes ? riseRes.date : null;
      } catch {
        riseTime = null;
      }

      try {
        const setRes = Astronomy.SearchRiseSet(meta.body, observer, -1, localNoonUtc, 1.0);
        setTime = setRes ? setRes.date : null;
      } catch {
        setTime = null;
      }

      try {
        const haRes = Astronomy.SearchHourAngle(meta.body, observer, 0, localNoonUtc, +1);
        if (haRes) {
          transitTime = haRes.time.date;
          transitMaxAlt = haRes.hor.altitude;
        }
      } catch {
        transitTime = null;
        transitMaxAlt = null;
      }

      // Next major planetary event (Greatest Elongation for inner, Opposition for outer)
      let nextEventLabel = meta.isInner ? '다음 최대이각' : '다음 충(최적기)';
      let nextEventDate: Date | null = null;
      let nextEventExtra: string | undefined;

      try {
        if (meta.isInner) {
          const maxElong = Astronomy.SearchMaxElongation(meta.body, refDate);
          nextEventDate = maxElong.time.date;
          nextEventExtra = `${maxElong.visibility === 'evening' ? '동방' : '서방'} ${maxElong.elongation.toFixed(1)}°`;
        } else {
          const opp = Astronomy.SearchRelativeLongitude(meta.body, 0, refDate);
          nextEventDate = opp.date;
        }
      } catch {
        nextEventDate = null;
      }

      // 24h altitude curve & night-sky visibility evaluation
      const altitudeSamples: AltitudeSample[] = [];
      let maxNightAlt = -90;
      let bestNightStep = 24;

      for (let step = 0; step <= 48; step++) {
        const sampleTime = new Date(localNoonUtc.getTime() + step * 30 * 60000);
        const pEq = Astronomy.Equator(meta.body, sampleTime, observer, true, true);
        const pHor = Astronomy.Horizon(sampleTime, observer, pEq.ra, pEq.dec, 'normal');
        const localHour = (12 + Math.floor(step / 2)) % 24;
        const localMin = step % 2 === 0 ? '00' : '30';
        const sunAlt = sunAlts[step];

        altitudeSamples.push({
          hourOffset: step / 2,
          label: `${String(localHour).padStart(2, '0')}:${localMin}`,
          planetAlt: pHor.altitude,
          sunAlt,
        });

        // Evaluate night observation quality when Sun is below -6° (civil twilight ended)
        if (sunAlt <= -6 && pHor.altitude > maxNightAlt) {
          maxNightAlt = pHor.altitude;
          bestNightStep = step;
        }
      }

      const bestHour = (12 + Math.floor(bestNightStep / 2)) % 24;
      const bestMin = bestNightStep % 2 === 0 ? '00' : '30';
      const bestNightHourLabel = `${String(bestHour).padStart(2, '0')}:${bestMin}`;

      let visibilityStatus: ComputedPlanetData['visibilityStatus'] = 'difficult';
      let visibilityLabel = '관측 곤란';
      if (elong.elongation < 10 || maxNightAlt <= 3) {
        visibilityStatus = 'difficult';
        visibilityLabel = elong.elongation < 10 ? '태양 근접' : '관측 곤란';
      } else if (maxNightAlt >= 35) {
        visibilityStatus = 'optimal';
        visibilityLabel = '최적 관측';
      } else if (maxNightAlt >= 15) {
        visibilityStatus = 'good';
        visibilityLabel = '관측 양호';
      } else {
        visibilityStatus = 'low';
        visibilityLabel = '저고도 관측';
      }

      let windowLabel = '태양 근접 / 주간 위치';
      if (visibilityStatus !== 'difficult') {
        if (bestNightStep <= 17) {
          windowLabel = '저녁 서쪽 하늘';
        } else if (bestNightStep >= 31) {
          windowLabel = '새벽 동쪽 하늘';
        } else {
          windowLabel = '한밤중 남중 관측';
        }
      }

      // Compute Jupiter's 4 Galilean Moons projected onto the sky plane
      let galileanMoons: GalileanMoonPlot[] | undefined;
      if (meta.key === 'Jupiter') {
        try {
          const jVec = Astronomy.GeoVector(Astronomy.Body.Jupiter, refDate, true);
          const jLen = Math.hypot(jVec.x, jVec.y, jVec.z) || 1;
          const ux = jVec.x / jLen;
          const uy = jVec.y / jLen;
          const uz = jVec.z / jLen;

          const eLen = Math.hypot(-uy, ux) || 1;
          const ex = -uy / eLen;
          const ey = ux / eLen;
          const ez = 0;

          // north = u x east
          const nx = uy * ez - uz * ey;
          const ny = uz * ex - ux * ez;
          const nz = ux * ey - uy * ex;

          const jm = Astronomy.JupiterMoons(refDate);
          const scaleToRj = Astronomy.KM_PER_AU / Astronomy.JUPITER_EQUATORIAL_RADIUS_KM;

          const toPlot = (
            sv: Astronomy.StateVector,
            nameKo: string,
            code: string,
            color: string
          ): GalileanMoonPlot => {
            const xRj = (sv.x * ex + sv.y * ey + sv.z * ez) * scaleToRj;
            const yRj = (sv.x * nx + sv.y * ny + sv.z * nz) * scaleToRj;
            const zRj = (sv.x * ux + sv.y * uy + sv.z * uz) * scaleToRj;
            return { nameKo, code, xRj, yRj, inFront: zRj < 0, color };
          };

          galileanMoons = [
            toPlot(jm.io, '이오', 'Io', '#FBBF24'),
            toPlot(jm.europa, '유로파', 'Eu', '#93C5FD'),
            toPlot(jm.ganymede, '가니메데', 'Ga', '#C4B5FD'),
            toPlot(jm.callisto, '칼리스토', 'Ca', '#6EE7B7'),
          ];
        } catch {
          galileanMoons = undefined;
        }
      }

      return {
        meta,
        altitude: hor.altitude,
        azimuth: hor.azimuth,
        compassKo: getCompassKo(hor.azimuth),
        isAboveHorizon: hor.altitude > 0,
        raText: formatRA(eqDate.ra),
        decText: formatDec(eqDate.dec),
        constellationKo: CONSTELLATION_KO[constel.symbol] || constel.name,
        constellationSymbol: constel.symbol,
        magnitude: illum.mag,
        angularDiameterArcsec,
        phasePercent: illum.phase_fraction * 100,
        geoDistAu: illum.geo_dist,
        helioDistAu: illum.helio_dist,
        lightMinutes,
        elongationDeg: elong.elongation,
        elongationSide: elong.visibility === 'morning' ? 'morning' : 'evening',
        ringTiltDeg: illum.ring_tilt,
        riseTime,
        transitTime,
        transitMaxAlt,
        setTime,
        nextEventLabel,
        nextEventDate,
        nextEventExtra,
        maxNightAlt,
        bestNightHourLabel,
        visibilityStatus,
        visibilityLabel,
        windowLabel,
        altitudeSamples,
        galileanMoons,
      };
    });
  }, [currentLocation.lat, currentLocation.lng, refDate, localNoonUtc]);

  // Default to the highest-priority observable planet (preferring bright optimal planets like Jupiter/Saturn/Venus/Mars)
  const activePlanet = useMemo(() => {
    if (selectedPlanetKey) {
      const found = planetsData.find((p) => p.meta.key === selectedPlanetKey);
      if (found) return found;
    }
    const sorted = [...planetsData].sort((a, b) => {
      const score = (p: ComputedPlanetData) =>
        (p.visibilityStatus === 'optimal' ? 100 : p.visibilityStatus === 'good' ? 60 : p.visibilityStatus === 'low' ? 20 : 0) +
        (p.isAboveHorizon ? 15 : 0) -
        p.magnitude * 4;
      return score(b) - score(a);
    });
    return sorted[0];
  }, [planetsData, selectedPlanetKey]);

  const observableCount = useMemo(
    () => planetsData.filter((p) => p.visibilityStatus === 'optimal' || p.visibilityStatus === 'good').length,
    [planetsData]
  );
  const aboveHorizonCount = useMemo(
    () => planetsData.filter((p) => p.isAboveHorizon).length,
    [planetsData]
  );

  // Current reference time's offset inside [localNoonUtc, localNoonUtc + 24h] for the altitude chart marker
  const refHourOffset = useMemo(() => {
    const diffHours = (refDate.getTime() - localNoonUtc.getTime()) / 3600000;
    if (diffHours >= 0 && diffHours <= 24) return diffHours;
    // Otherwise wrap into 0..24 local hour relative to 12:00
    const shifted = new Date(refDate.getTime() + tzOffsetHours * 3600000);
    const localH = shifted.getUTCHours() + shifted.getUTCMinutes() / 60;
    return (localH - 12 + 24) % 24;
  }, [refDate, localNoonUtc, tzOffsetHours]);

  const statusBadgeClass = (status: ComputedPlanetData['visibilityStatus']) => {
    switch (status) {
      case 'optimal':
        return 'bg-[#6EE7B7] text-[#122646] border-[#1E2433]';
      case 'good':
        return 'bg-[#93C5FD] text-[#122646] border-[#1E2433]';
      case 'low':
        return 'bg-[#FDE68A] text-[#122646] border-[#1E2433]';
      default:
        return 'bg-[#FFD2C4] text-[#7F1D1D] border-[#1E2433]';
    }
  };

  // Build SVG path for active planet's 24h altitude curve
  const chartGeom = useMemo(() => {
    const W = 620;
    const H = 190;
    const padL = 38;
    const padR = 16;
    const padT = 16;
    const padB = 28;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const xOf = (hourOffset: number) => padL + (hourOffset / 24) * plotW;
    // Altitude range: -20° to +90°
    const minAlt = -20;
    const maxAlt = 90;
    const yOf = (alt: number) => {
      const clamped = Math.max(minAlt, Math.min(maxAlt, alt));
      return padT + ((maxAlt - clamped) / (maxAlt - minAlt)) * plotH;
    };

    const samples = activePlanet.altitudeSamples;
    const linePath = samples
      .map((s, idx) => `${idx === 0 ? 'M' : 'L'} ${xOf(s.hourOffset).toFixed(1)} ${yOf(s.planetAlt).toFixed(1)}`)
      .join(' ');

    const horizonY = yOf(0);
    const optimalY = yOf(30);

    // Night shading segments where Sun <= -6° and astronomical night Sun <= -18°
    const civilStart = samples.find((s) => s.sunAlt <= -6);
    const civilEnd = [...samples].reverse().find((s) => s.sunAlt <= -6);
    const astroStart = samples.find((s) => s.sunAlt <= -18);
    const astroEnd = [...samples].reverse().find((s) => s.sunAlt <= -18);

    // Peak point above horizon
    const peakSample = samples.reduce((best, cur) => (cur.planetAlt > best.planetAlt ? cur : best), samples[0]);

    return {
      W,
      H,
      padL,
      padR,
      padT,
      padB,
      plotW,
      plotH,
      xOf,
      yOf,
      linePath,
      horizonY,
      optimalY,
      civilBand: civilStart && civilEnd ? { x1: xOf(civilStart.hourOffset), x2: xOf(civilEnd.hourOffset) } : null,
      astroBand: astroStart && astroEnd ? { x1: xOf(astroStart.hourOffset), x2: xOf(astroEnd.hourOffset) } : null,
      peakSample,
    };
  }, [activePlanet]);

  return (
    <motion.div
      key="planets"
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.2 }}
      className="space-y-6 flex-1 flex flex-col"
    >
      {/* SECTION 1: HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h2 className="text-2xl sm:text-[28px] font-black tracking-tight text-[#122646] leading-tight">
            태양계 행성 정밀 관측 예보
          </h2>
          <div className="inline-flex flex-wrap items-center gap-2 mt-2.5 px-4 py-2 rounded-2xl bg-[#FFF4D6] border-[2px] border-[#1E2433] shadow-[0_3px_0_rgba(30,36,51,0.1)]">
            <span className="text-base sm:text-lg leading-none shrink-0">🪐</span>
            <span className="text-sm sm:text-base font-black text-[#122646] tracking-tight leading-snug">
              <span className="text-[#524FB8] mr-1">관측 기준:</span>
              {selectedDate.getFullYear()}년 {selectedDate.getMonth() + 1}월 {selectedDate.getDate()}일 · {currentLocation.name}
            </span>
          </div>
          <p className="text-xs sm:text-sm font-bold text-[#334155] mt-2">
            수성부터 해왕성까지 출몰 시각, 고도·방위각, 적경·적위, 겉보기 등급, 시직경과 위상을 정밀 계산합니다.
          </p>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
          <PastelSolarSystemDoodle className="w-28 h-12 shrink-0 hidden sm:block -mb-1" />
          {/* Live vs Tonight 22:00 toggle */}
          <div className="inline-flex items-center p-1 rounded-full bg-white border-[2px] border-[#1E2433] shadow-[0_3px_0_rgba(30,36,51,0.1)]">
            <button
              onClick={() => setTimeMode('now')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-black transition-all cursor-pointer ${
                timeMode === 'now'
                  ? 'bg-[#7E70E8] text-white shadow-sm'
                  : 'text-[#475569] hover:text-[#122646]'
              }`}
            >
              실시간 ({formatAstroTimeInTimezone(currentTime, tzOffsetHours).timeStr})
            </button>
            <button
              onClick={() => setTimeMode('night')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-black transition-all cursor-pointer ${
                timeMode === 'night'
                  ? 'bg-[#7E70E8] text-white shadow-sm'
                  : 'text-[#475569] hover:text-[#122646]'
              }`}
            >
              대상일 22:00
            </button>
          </div>
        </div>
      </div>

      {/* SECTION 2: TONIGHT PLANET SUMMARY + SELECTOR BAR (Sky-blue hero card) */}
      <div className="rounded-[28px] bg-[#D4F0FF] border-[2.5px] border-[#1E2433] p-5 sm:p-6 shadow-[0_5px_0_rgba(30,36,51,0.08)] space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div>
            <span className="text-[11px] font-extrabold text-[#1E2433] tracking-wider uppercase block">
              VSOP87 EPHEMERIS · SOLAR SYSTEM OBSERVATION BOARD
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-[#122646] mt-0.5 tracking-tight">
              오늘 밤 태양계 행성 가시성 한눈에 보기
            </h3>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <div className="px-3.5 py-1.5 rounded-2xl bg-white border-[2px] border-[#1E2433] shadow-[0_2px_0_rgba(30,36,51,0.08)] flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
              <span className="text-xs font-extrabold text-[#334155]">오늘 밤 관측 가능</span>
              <span className="text-sm font-black font-mono text-[#122646]">{observableCount}개</span>
            </div>
            <div className="px-3.5 py-1.5 rounded-2xl bg-white border-[2px] border-[#1E2433] shadow-[0_2px_0_rgba(30,36,51,0.08)] flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#7E70E8]" />
              <span className="text-xs font-extrabold text-[#334155]">기준시 지평선 위</span>
              <span className="text-sm font-black font-mono text-[#122646]">{aboveHorizonCount}개</span>
            </div>
          </div>
        </div>

        {/* 7-Planet Interactive Pill Selector */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
          {planetsData.map((p) => {
            const isSelected = activePlanet.meta.key === p.meta.key;
            return (
              <button
                key={p.meta.key}
                onClick={() => setSelectedPlanetKey(p.meta.key)}
                className={`p-2.5 rounded-2xl border-[2px] transition-all cursor-pointer text-left flex flex-col items-center gap-1 ${
                  isSelected
                    ? 'bg-white border-[#1E2433] ring-2 ring-[#7E70E8] -translate-y-0.5 shadow-[0_4px_0_rgba(30,36,51,0.14)]'
                    : 'bg-[#F2FBFF] border-[#9FD2EC] hover:bg-white hover:border-[#1E2433]'
                }`}
              >
                <PastelPlanetIllustration
                  planet={p.meta.key}
                  className={p.meta.key === 'Saturn' ? 'w-14 h-11' : 'w-11 h-11'}
                />
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1">
                    <span className="text-sm font-black text-[#122646]">{p.meta.koName}</span>
                    <span className="text-[11px] font-mono font-extrabold text-[#475569]">
                      {p.magnitude >= 0 ? `+${p.magnitude.toFixed(1)}` : p.magnitude.toFixed(1)}
                    </span>
                  </div>
                  <span
                    className={`inline-block mt-1 px-2 py-0.5 rounded-full text-[10px] font-black border ${statusBadgeClass(
                      p.visibilityStatus
                    )}`}
                  >
                    {p.visibilityLabel}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* SECTION 3: SELECTED PLANET DETAILED SPOTLIGHT DASHBOARD */}
      <div
        className={`rounded-[28px] ${activePlanet.meta.cardBg} border-[2.5px] border-[#1E2433] p-5 sm:p-6 shadow-[0_5px_0_rgba(30,36,51,0.08)] space-y-5`}
      >
        {/* Top Row: Identity + Status + Quick Badges */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-[22px] bg-white border-[2px] border-[#1E2433] flex items-center justify-center shadow-[0_3px_0_rgba(30,36,51,0.1)] shrink-0">
              <PastelPlanetIllustration
                planet={activePlanet.meta.key}
                className={activePlanet.meta.key === 'Saturn' ? 'w-[72px] h-14' : 'w-16 h-16'}
              />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-2xl sm:text-[26px] font-black text-[#122646] tracking-tight leading-none">
                  {activePlanet.meta.koName}
                </h3>
                <span className="text-sm font-extrabold text-[#475569]">
                  {activePlanet.meta.enName} ({activePlanet.meta.symbol})
                </span>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-black border-[1.6px] ${statusBadgeClass(
                    activePlanet.visibilityStatus
                  )}`}
                >
                  {activePlanet.visibilityLabel}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2 mt-2">
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white border-[1.5px] border-[#1E2433] text-xs font-extrabold text-[#122646]">
                  <Sparkles className="w-3.5 h-3.5 text-[#7E70E8]" />
                  위치 별자리: {activePlanet.constellationKo} ({activePlanet.constellationSymbol})
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white border-[1.5px] border-[#1E2433] text-xs font-extrabold text-[#122646]">
                  <Telescope className="w-3.5 h-3.5 text-[#0284C7]" />
                  권장 장비: {activePlanet.meta.opticsLabel}
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white border-[1.5px] border-[#1E2433] text-xs font-extrabold text-[#122646]">
                  <Clock className="w-3.5 h-3.5 text-[#D97706]" />
                  {activePlanet.windowLabel}
                </span>
              </div>
            </div>
          </div>

          {/* Live Horizon Indicator Box */}
          <div className="px-4 py-2.5 rounded-2xl bg-white border-[2px] border-[#1E2433] shadow-[0_3px_0_rgba(30,36,51,0.08)] flex items-center gap-3 self-stretch md:self-auto justify-between md:justify-start">
            <div>
              <span className="text-[11px] font-extrabold text-[#475569] block">
                {timeMode === 'now' ? '현재 하늘 상태' : '대상일 22:00 상태'}
              </span>
              <span
                className={`text-base font-black ${
                  activePlanet.isAboveHorizon ? 'text-[#059669]' : 'text-[#DC2626]'
                }`}
              >
                {activePlanet.isAboveHorizon ? '지평선 위 관측 가능' : '지평선 아래 위치'}
              </span>
            </div>
            <div className="text-right border-l border-[#E2E8F0] pl-3">
              <span className="text-[11px] font-extrabold text-[#475569] block">현재 고도</span>
              <span className="text-xl font-black font-mono tabular-nums text-[#122646]">
                {activePlanet.altitude >= 0 ? `+${activePlanet.altitude.toFixed(1)}°` : `${activePlanet.altitude.toFixed(1)}°`}
              </span>
            </div>
          </div>
        </div>

        {/* 6 Precision Astronomy Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {/* 1. Brightness & Apparent Size */}
          <div className="rounded-2xl bg-white border-[2px] border-[#1E2433] p-4 shadow-[0_2px_0_rgba(30,36,51,0.08)] space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-[#475569]">겉보기 등급 & 시직경</span>
              <Eye className="w-4 h-4 text-[#7E70E8]" />
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-2xl font-black font-mono tabular-nums text-[#122646]">
                {activePlanet.magnitude >= 0 ? `+${activePlanet.magnitude.toFixed(2)}` : activePlanet.magnitude.toFixed(2)}
                <span className="text-xs font-extrabold text-[#475569] ml-1">mag</span>
              </span>
              <span className="text-lg font-black font-mono tabular-nums text-[#524FB8]">
                {activePlanet.angularDiameterArcsec.toFixed(1)}"
              </span>
            </div>
            <div className="flex items-center justify-between text-[11px] font-bold text-[#475569] pt-1 border-t border-[#F1F5F9]">
              <span>위상 밝기 (조명률)</span>
              <span className="font-mono font-black text-[#122646]">{activePlanet.phasePercent.toFixed(1)}%</span>
            </div>
            {activePlanet.ringTiltDeg !== undefined && (
              <div className="flex items-center justify-between text-[11px] font-bold text-[#B45309]">
                <span>토성 고리 기울기</span>
                <span className="font-mono font-black">{activePlanet.ringTiltDeg.toFixed(1)}°</span>
              </div>
            )}
          </div>

          {/* 2. Horizon Coordinates (Alt / Az) */}
          <div className="rounded-2xl bg-white border-[2px] border-[#1E2433] p-4 shadow-[0_2px_0_rgba(30,36,51,0.08)] space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-[#475569]">지평좌표 (방위각 · 고도)</span>
              <Compass className="w-4 h-4 text-[#0284C7]" />
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-xl font-black text-[#122646]">
                {activePlanet.compassKo}{' '}
                <span className="font-mono tabular-nums text-lg">{activePlanet.azimuth.toFixed(1)}°</span>
              </span>
              <span className="text-base font-black font-mono tabular-nums text-[#0284C7]">
                고도 {activePlanet.altitude.toFixed(1)}°
              </span>
            </div>
            <div className="flex items-center justify-between text-[11px] font-bold text-[#475569] pt-1 border-t border-[#F1F5F9]">
              <span>오늘 밤 최고 고도 (박명 후)</span>
              <span className="font-mono font-black text-[#122646]">
                {activePlanet.maxNightAlt > 0
                  ? `${activePlanet.maxNightAlt.toFixed(1)}° (${activePlanet.bestNightHourLabel})`
                  : '지평선 아래'}
              </span>
            </div>
          </div>

          {/* 3. Equatorial Coordinates (RA / Dec for GoTo) */}
          <div className="rounded-2xl bg-white border-[2px] border-[#1E2433] p-4 shadow-[0_2px_0_rgba(30,36,51,0.08)] space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-[#475569]">적도좌표 (적도의 GoTo용)</span>
              <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-[#E8DEFF] text-[#524FB8]">
                시춘분점
              </span>
            </div>
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-extrabold text-[#475569]">적경 (RA)</span>
                <span className="font-mono tabular-nums text-sm font-black text-[#122646]">{activePlanet.raText}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="font-extrabold text-[#475569]">적위 (Dec)</span>
                <span className="font-mono tabular-nums text-sm font-black text-[#122646]">{activePlanet.decText}</span>
              </div>
            </div>
          </div>

          {/* 4. Rise / Culmination / Set */}
          <div className="rounded-2xl bg-white border-[2px] border-[#1E2433] p-4 shadow-[0_2px_0_rgba(30,36,51,0.08)] space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-[#475569]">출 · 남중 · 몰 시각</span>
              <Clock className="w-4 h-4 text-[#D97706]" />
            </div>
            <div className="grid grid-cols-3 gap-1.5 text-center pt-0.5">
              <div className="rounded-xl bg-[#FFF6E5] border border-[#F2D59B] py-1.5 px-1">
                <span className="text-[10px] font-extrabold text-[#92400E] block">출 (Rise)</span>
                <span className="text-sm font-black font-mono tabular-nums text-[#122646]">
                  {formatAstroTimeInTimezone(activePlanet.riseTime, tzOffsetHours).timeStr}
                </span>
              </div>
              <div className="rounded-xl bg-[#E8F8FF] border border-[#A8D6ED] py-1.5 px-1">
                <span className="text-[10px] font-extrabold text-[#0369A1] block">남중 (최고)</span>
                <span className="text-sm font-black font-mono tabular-nums text-[#122646]">
                  {formatAstroTimeInTimezone(activePlanet.transitTime, tzOffsetHours).timeStr}
                </span>
                {activePlanet.transitMaxAlt !== null && (
                  <span className="text-[10px] font-mono font-bold text-[#0369A1] block leading-none mt-0.5">
                    {activePlanet.transitMaxAlt.toFixed(0)}°
                  </span>
                )}
              </div>
              <div className="rounded-xl bg-[#F3EEFF] border border-[#C9B8F5] py-1.5 px-1">
                <span className="text-[10px] font-extrabold text-[#5B21B6] block">몰 (Set)</span>
                <span className="text-sm font-black font-mono tabular-nums text-[#122646]">
                  {formatAstroTimeInTimezone(activePlanet.setTime, tzOffsetHours).timeStr}
                </span>
              </div>
            </div>
          </div>

          {/* 5. Distance & Light Travel Time */}
          <div className="rounded-2xl bg-white border-[2px] border-[#1E2433] p-4 shadow-[0_2px_0_rgba(30,36,51,0.08)] space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-[#475569]">지구 거리 & 광행 시간</span>
              <Orbit className="w-4 h-4 text-[#059669]" />
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-xl font-black font-mono tabular-nums text-[#122646]">
                {activePlanet.geoDistAu.toFixed(3)} <span className="text-xs font-extrabold text-[#475569]">AU</span>
              </span>
              <span className="text-xs font-black font-mono tabular-nums text-[#059669]">
                약 {(activePlanet.geoDistAu * 1.496).toFixed(2)}억 km
              </span>
            </div>
            <div className="flex items-center justify-between text-[11px] font-bold text-[#475569] pt-1 border-t border-[#F1F5F9]">
              <span>빛 도달 시간 / 태양 거리</span>
              <span className="font-mono font-black text-[#122646]">
                {activePlanet.lightMinutes.toFixed(1)}분 · {activePlanet.helioDistAu.toFixed(2)} AU
              </span>
            </div>
          </div>

          {/* 6. Solar Elongation & Next Major Event */}
          <div className="rounded-2xl bg-white border-[2px] border-[#1E2433] p-4 shadow-[0_2px_0_rgba(30,36,51,0.08)] space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-[#475569]">태양 이각 & 주요 천문 이벤트</span>
              <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-[#FFE4C4] text-[#9A3412]">
                {activePlanet.elongationSide === 'evening' ? '동방 (저녁)' : '서방 (새벽)'}
              </span>
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-xl font-black font-mono tabular-nums text-[#122646]">
                {activePlanet.elongationDeg.toFixed(1)}°
              </span>
              <span className="text-xs font-extrabold text-[#475569]">
                {activePlanet.elongationDeg >= 150
                  ? '충 근접 (최적)'
                  : activePlanet.elongationDeg >= 45
                    ? '태양과 충분히 이격'
                    : activePlanet.elongationDeg >= 15
                      ? '박명 관측권'
                      : '태양 근접 주의'}
              </span>
            </div>
            <div className="flex items-center justify-between text-[11px] font-bold text-[#475569] pt-1 border-t border-[#F1F5F9]">
              <span>{activePlanet.nextEventLabel}</span>
              <span className="font-mono font-black text-[#524FB8]">
                {activePlanet.nextEventDate ? formatShortDateKo(activePlanet.nextEventDate, tzOffsetHours) : '—'}
                {activePlanet.nextEventExtra ? ` (${activePlanet.nextEventExtra})` : ''}
              </span>
            </div>
          </div>
        </div>

        {/* 24-Hour Altitude Curve Chart */}
        <div className="rounded-2xl bg-white border-[2px] border-[#1E2433] p-4 shadow-[0_2px_0_rgba(30,36,51,0.08)] space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h4 className="text-sm sm:text-base font-black text-[#122646]">
                24시간 고도 변화 곡선 ({activePlanet.meta.koName})
              </h4>
              <p className="text-[11px] font-bold text-[#64748B]">
                정오(12:00)부터 다음날 정오까지 · 진한 남색 구간이 천문박명 이후 어두운 밤입니다.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-[11px] font-extrabold text-[#475569]">
              <span className="inline-flex items-center gap-1">
                <span className="w-3 h-2 rounded-sm bg-[#CBD8FF] border border-[#94A3B8]" />
                야간(박명후)
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-3 h-0.5 bg-[#10B981]" />
                권장 고도 30°
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
                기준 시각
              </span>
            </div>
          </div>

          <div className="w-full overflow-x-auto">
            <svg
              viewBox={`0 0 ${chartGeom.W} ${chartGeom.H}`}
              className="w-full min-w-[460px] h-auto"
              role="img"
              aria-label={`${activePlanet.meta.koName} 24시간 고도 변화 그래프`}
            >
              {/* Chart Plot Background */}
              <rect
                x={chartGeom.padL}
                y={chartGeom.padT}
                width={chartGeom.plotW}
                height={chartGeom.plotH}
                rx="10"
                fill="#F8FAFC"
                stroke="#CBD5E1"
                strokeWidth="1.2"
              />

              {/* Civil twilight to dawn band */}
              {chartGeom.civilBand && (
                <rect
                  x={chartGeom.civilBand.x1}
                  y={chartGeom.padT}
                  width={Math.max(0, chartGeom.civilBand.x2 - chartGeom.civilBand.x1)}
                  height={chartGeom.plotH}
                  fill="#E0E7FF"
                  opacity="0.7"
                />
              )}

              {/* Astronomical dark night band */}
              {chartGeom.astroBand && (
                <rect
                  x={chartGeom.astroBand.x1}
                  y={chartGeom.padT}
                  width={Math.max(0, chartGeom.astroBand.x2 - chartGeom.astroBand.x1)}
                  height={chartGeom.plotH}
                  fill="#C7D2FE"
                  opacity="0.7"
                />
              )}

              {/* Horizontal Grid Lines (60°, 30°, 0°) */}
              {[60, 30, 0].map((deg) => {
                const y = chartGeom.yOf(deg);
                return (
                  <g key={deg}>
                    <line
                      x1={chartGeom.padL}
                      y1={y}
                      x2={chartGeom.W - chartGeom.padR}
                      y2={y}
                      stroke={deg === 0 ? '#1E2433' : deg === 30 ? '#10B981' : '#CBD5E1'}
                      strokeWidth={deg === 0 ? '1.6' : '1.2'}
                      strokeDasharray={deg === 0 ? undefined : '4 4'}
                    />
                    <text
                      x={chartGeom.padL - 6}
                      y={y + 3.5}
                      textAnchor="end"
                      className="fill-[#475569] text-[10px] font-bold font-mono"
                    >
                      {deg}°
                    </text>
                  </g>
                );
              })}

              {/* Vertical Time Labels (12, 15, 18, 21, 00, 03, 06, 09, 12) */}
              {[0, 3, 6, 9, 12, 15, 18, 21, 24].map((hOff) => {
                const x = chartGeom.xOf(hOff);
                const lbl = `${String((12 + hOff) % 24).padStart(2, '0')}시`;
                return (
                  <g key={hOff}>
                    <line
                      x1={x}
                      y1={chartGeom.padT}
                      x2={x}
                      y2={chartGeom.H - chartGeom.padB}
                      stroke="#CBD5E1"
                      strokeWidth="0.8"
                      strokeDasharray="2 3"
                    />
                    <text
                      x={x}
                      y={chartGeom.H - 10}
                      textAnchor="middle"
                      className="fill-[#334155] text-[10px] font-extrabold font-mono"
                    >
                      {lbl}
                    </text>
                  </g>
                );
              })}

              {/* Planet Altitude Curve */}
              <path
                d={chartGeom.linePath}
                fill="none"
                stroke={activePlanet.meta.accentColor}
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Peak Marker */}
              {chartGeom.peakSample.planetAlt > 0 && (
                <g>
                  <circle
                    cx={chartGeom.xOf(chartGeom.peakSample.hourOffset)}
                    cy={chartGeom.yOf(chartGeom.peakSample.planetAlt)}
                    r="4.5"
                    fill="#FFE07D"
                    stroke="#1E2433"
                    strokeWidth="1.6"
                  />
                  <text
                    x={chartGeom.xOf(chartGeom.peakSample.hourOffset)}
                    y={Math.max(chartGeom.padT + 11, chartGeom.yOf(chartGeom.peakSample.planetAlt) - 9)}
                    textAnchor="middle"
                    className="fill-[#122646] text-[10px] font-black font-mono"
                  >
                    최고 {chartGeom.peakSample.planetAlt.toFixed(0)}° ({chartGeom.peakSample.label})
                  </text>
                </g>
              )}

              {/* Reference Time Vertical Line + Dot */}
              <line
                x1={chartGeom.xOf(refHourOffset)}
                y1={chartGeom.padT}
                x2={chartGeom.xOf(refHourOffset)}
                y2={chartGeom.H - chartGeom.padB}
                stroke="#EF4444"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />
              <circle
                cx={chartGeom.xOf(refHourOffset)}
                cy={chartGeom.yOf(activePlanet.altitude)}
                r="5"
                fill="#EF4444"
                stroke="#FFFFFF"
                strokeWidth="1.8"
              />
            </svg>
          </div>
        </div>

        {/* Jupiter Special Feature: Live Galilean Moons Configuration */}
        {activePlanet.meta.key === 'Jupiter' && activePlanet.galileanMoons && (
          <div className="rounded-2xl bg-[#182038] border-[2px] border-[#1E2433] p-4 text-white space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-base">✨</span>
                <h4 className="text-sm sm:text-base font-black text-[#FFE07D]">
                  목성 4대 갈릴레이 위성 실시간 배치도
                </h4>
              </div>
              <span className="text-[11px] font-bold text-[#CBD5E1]">
                좌측: 동(E) · 우측: 서(W) · 목성 반지름(Rj) 기준
              </span>
            </div>

            <div className="relative h-20 rounded-xl bg-[#0F1528] border border-white/15 flex items-center justify-center overflow-hidden px-4">
              {/* Equatorial guide line */}
              <div className="absolute left-6 right-6 h-[1px] bg-white/15" />
              <span className="absolute left-3 top-2 text-[10px] font-black text-[#94A3B8]">E (동)</span>
              <span className="absolute right-3 top-2 text-[10px] font-black text-[#94A3B8]">W (서)</span>

              {/* Central Jupiter disc */}
              <div className="relative z-10 w-8 h-8 rounded-full bg-gradient-to-b from-[#FDE6C4] via-[#D98B62] to-[#C97B55] border-[1.8px] border-[#FFE07D] shadow-[0_0_14px_rgba(253,230,196,0.45)] flex items-center justify-center">
                <span className="text-[9px] font-black text-[#122646]">목</span>
              </div>

              {/* Moons plotted proportionally (max Callisto ~26.5 Rj -> ±44% width) */}
              {activePlanet.galileanMoons.map((m) => {
                // Positive xRj = East => left side (<50%), Negative xRj = West => right side (>50%)
                const clampedRj = Math.max(-28, Math.min(28, m.xRj));
                const leftPct = 50 - (clampedRj / 29) * 44;
                const topOffsetPx = Math.max(-18, Math.min(18, -m.yRj * 4));
                return (
                  <div
                    key={m.code}
                    style={{ left: `${leftPct}%`, transform: `translate(-50%, ${topOffsetPx}px)` }}
                    className="absolute top-1/2 -mt-2 flex flex-col items-center z-20"
                  >
                    <span
                      style={{ backgroundColor: m.color }}
                      className="w-2.5 h-2.5 rounded-full border border-[#0F1528] shadow-[0_0_8px_rgba(255,255,255,0.75)]"
                    />
                    <span className="text-[10px] font-black font-mono text-white mt-1 leading-none whitespace-nowrap">
                      {m.code}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
              {activePlanet.galileanMoons.map((m) => (
                <div
                  key={m.code}
                  className="flex items-center justify-between px-2.5 py-1.5 rounded-xl bg-white/10 border border-white/10"
                >
                  <span className="flex items-center gap-1.5 font-extrabold">
                    <span style={{ backgroundColor: m.color }} className="w-2 h-2 rounded-full shrink-0" />
                    {m.nameKo} ({m.code})
                  </span>
                  <span className="font-mono font-black text-[#FFE07D]">
                    {m.xRj >= 0 ? `E ${Math.abs(m.xRj).toFixed(1)}` : `W ${Math.abs(m.xRj).toFixed(1)}`}Rj
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Planet Observation Advice Banner */}
        <div className="rounded-2xl bg-[#FFF6C7] border-[1.8px] border-[#E4C25B] px-4 py-3 flex items-start gap-2.5 text-xs sm:text-[13px] font-bold text-[#122646] leading-relaxed">
          <span className="text-base leading-none mt-0.5 shrink-0">💡</span>
          <div>
            <span className="font-black">행성 관측·촬영 가이드: </span>
            {activePlanet.meta.baseTip}
            {activePlanet.visibilityStatus === 'optimal'
              ? ` 오늘은 박명 이후 최고 ${activePlanet.maxNightAlt.toFixed(0)}°까지 상승하므로 ${activePlanet.bestNightHourLabel} 전후 대기 안정도가 좋을 때 고배율 안시 관측이나 럭키 이미징(행성 동영상 촬영)을 강력 추천합니다.`
              : activePlanet.visibilityStatus === 'difficult'
                ? ' 현재 태양과 각거리가 가깝거나 야간 고도가 낮아 관측이 어렵습니다. 다음 천문 이벤트 시기를 기다려 보세요.'
                : ` ${activePlanet.bestNightHourLabel} 전후(${activePlanet.windowLabel}) 시야가 트인 방위에서 관측하는 것이 가장 유리합니다.`}
          </div>
        </div>
      </div>

      {/* SECTION 4: ALL 7 PLANETS COMPARISON CARDS GRID */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xl sm:text-2xl font-black text-[#122646] tracking-tight">
            태양계 7대 행성 전체 관측표
          </h3>
          <span className="text-xs font-extrabold text-[#475569]">
            카드를 눌러 상세 고도 그래프 확인
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {planetsData.map((p) => {
            const isSelected = activePlanet.meta.key === p.meta.key;
            return (
              <button
                key={p.meta.key}
                onClick={() => setSelectedPlanetKey(p.meta.key)}
                className={`text-left rounded-[24px] ${p.meta.cardBg} border-[2.5px] p-4 transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                  isSelected
                    ? 'border-[#1E2433] ring-[3px] ring-[#7E70E8] shadow-[0_5px_0_rgba(126,112,232,0.22)]'
                    : 'border-[#1E2433] hover:-translate-y-0.5 shadow-[0_4px_0_rgba(30,36,51,0.08)]'
                }`}
              >
                {/* Card Header */}
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-13 h-13 rounded-2xl bg-white border-[2px] border-[#1E2433] flex items-center justify-center shrink-0">
                      <PastelPlanetIllustration
                        planet={p.meta.key}
                        className={p.meta.key === 'Saturn' ? 'w-12 h-10' : 'w-10 h-10'}
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-lg font-black text-[#122646] leading-tight">{p.meta.koName}</span>
                        <span className="text-xs font-extrabold text-[#475569]">{p.meta.enName}</span>
                      </div>
                      <span className="text-[11px] font-bold text-[#475569] block mt-0.5">
                        {p.constellationKo} · 이각 {p.elongationDeg.toFixed(0)}°
                      </span>
                    </div>
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-black border-[1.5px] shrink-0 ${statusBadgeClass(
                      p.visibilityStatus
                    )}`}
                  >
                    {p.visibilityLabel}
                  </span>
                </div>

                {/* Key Stats Pill Strip */}
                <div className="grid grid-cols-3 gap-1.5 bg-white/90 rounded-2xl border-[1.5px] border-[#1E2433]/20 p-2.5 text-center">
                  <div>
                    <span className="text-[10px] font-extrabold text-[#64748B] block">등급</span>
                    <span className="text-sm font-black font-mono tabular-nums text-[#122646]">
                      {p.magnitude >= 0 ? `+${p.magnitude.toFixed(1)}` : p.magnitude.toFixed(1)}
                    </span>
                  </div>
                  <div className="border-x border-[#E2E8F0]">
                    <span className="text-[10px] font-extrabold text-[#64748B] block">시직경</span>
                    <span className="text-sm font-black font-mono tabular-nums text-[#524FB8]">
                      {p.angularDiameterArcsec.toFixed(1)}"
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold text-[#64748B] block">현재 고도</span>
                    <span
                      className={`text-sm font-black font-mono tabular-nums ${
                        p.isAboveHorizon ? 'text-[#059669]' : 'text-[#DC2626]'
                      }`}
                    >
                      {p.altitude.toFixed(0)}°
                    </span>
                  </div>
                </div>

                {/* Rise / Transit / Set + Azimuth Footer */}
                <div className="space-y-1.5 text-xs pt-0.5">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 font-extrabold text-[#334155]">
                      <PastelTinyMoonIcon className="w-3.5 h-3.5" />
                      출 · 남중 · 몰
                    </span>
                    <span className="font-mono tabular-nums font-black text-[#122646]">
                      {formatAstroTimeInTimezone(p.riseTime, tzOffsetHours).timeStr} /{' '}
                      {formatAstroTimeInTimezone(p.transitTime, tzOffsetHours).timeStr} /{' '}
                      {formatAstroTimeInTimezone(p.setTime, tzOffsetHours).timeStr}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 font-extrabold text-[#334155]">
                      <PastelTinyStarIcon className="w-3.5 h-3.5" />
                      방위 · 위상
                    </span>
                    <span className="font-mono tabular-nums font-black text-[#122646]">
                      {p.compassKo} ({p.azimuth.toFixed(0)}°) · {p.phasePercent.toFixed(0)}%
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};
