import { PakshaType } from '../types';
import { calculateSolarTimes } from './solarCalculator';

export const TITHI_NAMES_TANGLISH: string[] = [
  // Valarpirai (Shukla Paksha) 1 to 15
  'Prathamai',
  'Thuvithiyai',
  'Thirithiyai',
  'Chathurthi',
  'Panchami',
  'Sashti',
  'Sapthami',
  'Ashtami',
  'Navami',
  'Dasami',
  'Ekadhasi',
  'Thuvadhasi',
  'Thirayodhasi',
  'Chathurdhasi',
  'Pournami', // 15
  // Theipirai (Krishna Paksha) 1 to 15
  'Prathamai',
  'Thuvithiyai',
  'Thirithiyai',
  'Chathurthi',
  'Panchami',
  'Sashti',
  'Sapthami',
  'Ashtami',
  'Navami',
  'Dasami',
  'Ekadhasi',
  'Thuvadhasi',
  'Thirayodhasi',
  'Chathurdhasi',
  'Amavasai', // 30
];

export const TITHI_NAMES_TA: string[] = [
  'பிரதமை',
  'துவிதியை',
  'திருதியை',
  'சதுர்த்தி',
  'பஞ்சமி',
  'சஷ்டி',
  'சப்தமி',
  'அஷ்டமி',
  'நவமி',
  'தசமி',
  'ஏகாதசி',
  'துவாதசி',
  'திரயோதசி',
  'சதுர்த்தசி',
  'பௌர்ணமி',
  'பிரதமை',
  'துவிதியை',
  'திருதியை',
  'சதுர்த்தி',
  'பஞ்சமி',
  'சஷ்டி',
  'சப்தமி',
  'அஷ்டமி',
  'நவமி',
  'தசமி',
  'ஏகாதசி',
  'துவாதசி',
  'திரயோதசி',
  'சதுர்த்தசி',
  'அமாவாசை',
];

export interface ThithiSpecialMeta {
  deity: string;
  deityTa: string;
  significanceEn: string;
  significanceTa: string;
  isFastingDay?: boolean;
}

export const TITHI_SIGNIFICANCE: Record<number, ThithiSpecialMeta> = {
  3: {
    deity: 'Lord Ganesha (Vinayagar)',
    deityTa: 'விநாயகர் பெருமான்',
    significanceEn: 'Vinayagar Chaturthi worship; removal of obstacles',
    significanceTa: 'விநாயகர் சதுர்த்தி வழிபாடு; காரிய விக்னங்கள் நீங்கும்',
    isFastingDay: true,
  },
  5: {
    deity: 'Lord Murugan',
    deityTa: 'முருகப் பெருமான்',
    significanceEn: 'Sashti Viratham; victory over adversity, fertility & health',
    significanceTa: 'சஷ்டி விரதம்; எதிர்ப்புகள் விலகும், குழந்தைப்பேறு & ஆரோக்கியம்',
    isFastingDay: true,
  },
  7: {
    deity: 'Lord Bhairavar',
    deityTa: 'பைரவர் & துர்க்கை',
    significanceEn: 'Bhairava worship; avoid starting new travel or debt agreements',
    significanceTa: 'பைரவர் வழிபாடு; சுப பிரயாணம் மற்றும் நிதி ஒப்பந்தங்களைத் தவிர்க்கவும்',
  },
  8: {
    deity: 'Sri Rama & Goddess Durga',
    deityTa: 'ஸ்ரீ ராமர் & துர்க்கை',
    significanceEn: 'Sri Rama puja; traditional wisdom avoids housewarming on Navami',
    significanceTa: 'ராமபிரான் வழிபாடு; முக்கிய கிரகப்பிரவேசம் செய்ய மரபில் தவிர்',
  },
  10: {
    deity: 'Lord Maha Vishnu',
    deityTa: 'மகா விஷ்ணு',
    significanceEn: 'Shukla Ekadhasi Viratham; supreme spiritual merit and cleansing',
    significanceTa: 'சுக்ல ஏகாதசி விரதம்; சகல பாவ விமோசனம் & மோட்ச பலன்',
    isFastingDay: true,
  },
  11: {
    deity: 'Lord Vishnu / Tulasi',
    deityTa: 'துளசி & விஷ்ணு',
    significanceEn: 'Ekadhasi Parana & Tulasi Pooja; charitable donation day',
    significanceTa: 'ஏகாதசி பாரணை & துளசி பூஜை; அன்னதானம் செய்ய உகந்தது',
  },
  12: {
    deity: 'Lord Shiva & Nandi',
    deityTa: 'சிவபெருமான் & நந்தி',
    significanceEn: 'Valarpirai Pradosham (4:30 PM - 6:00 PM); debt relief & peace',
    significanceTa: 'வளர்பிறை பிரதோஷம் (மாலை 4:30 - 6:00); கடன் நிவர்த்தி & நல்வாழ்வு',
    isFastingDay: true,
  },
  14: {
    deity: 'Goddess Lakshmi & Lord Satyanarayana',
    deityTa: 'மகாலட்சுமி & சத்யநாராயணர்',
    significanceEn: 'Pournami (Full Moon); Girivalam, Satyanarayana Vratha & all prosperity',
    significanceTa: 'பௌர்ணமி முழு நிலவு; கிரிவலம், சத்யநாராயண பூஜை & சகல சௌபாக்கியம்',
    isFastingDay: true,
  },
  18: {
    deity: 'Sankatahara Ganapathi',
    deityTa: 'சங்கடஹர கணபதி',
    significanceEn: 'Sankatahara Chaturthi; evening moonrise fasting for distress relief',
    significanceTa: 'சங்கடஹர சதுர்த்தி விரதம்; துன்பங்கள் தீர்க்கும் சந்திர தரிசனம்',
    isFastingDay: true,
  },
  20: {
    deity: 'Lord Murugan',
    deityTa: 'முருகப் பெருமான்',
    significanceEn: 'Theipirai Sashti; dedicated prayer for courage and healing',
    significanceTa: 'தேய்பிறை சஷ்டி; மனத்துணிவு மற்றும் நோய் நிவாரணம்',
    isFastingDay: true,
  },
  22: {
    deity: 'Kala Bhairavar',
    deityTa: 'கால பைரவர்',
    significanceEn: 'Theipirai Ashtami; special worship to eliminate fear and debt',
    significanceTa: 'தேய்பிறை அஷ்டமி; கால பைரவர் வழிபாடு, பயம் & கடன் நீக்கம்',
  },
  25: {
    deity: 'Lord Maha Vishnu',
    deityTa: 'மகா விஷ்ணு',
    significanceEn: 'Krishna Ekadhasi Viratham; deep meditative fasting',
    significanceTa: 'கிருஷ்ண ஏகாதசி விரதம்; மன அமைதி மற்றும் மோட்ச பலன்',
    isFastingDay: true,
  },
  27: {
    deity: 'Lord Shiva & Nandeeshwarar',
    deityTa: 'சிவபெருமான் & நந்தீஸ்வரர்',
    significanceEn: 'Theipirai Pradosham (Evening 4:30 - 6:00 PM); ultimate Shiva worship',
    significanceTa: 'தேய்பிறை பிரதோஷம் (மாலை 4:30 - 6:00); மகத்தான சிவபூஜை',
    isFastingDay: true,
  },
  28: {
    deity: 'Lord Shiva (Lingodbhava)',
    deityTa: 'மாத சிவராத்திரி',
    significanceEn: 'Masa Shivaratri; night vigilance and archana for liberation',
    significanceTa: 'மாத சிவராத்திரி; இரவு விழிப்பு மற்றும் லிங்க பூஜை',
    isFastingDay: true,
  },
  29: {
    deity: 'Ancestors (Pitrus) & Lord Surya/Chandra',
    deityTa: 'பித்ருக்கள் & சூரிய சந்திரர்',
    significanceEn: 'Amavasai (New Moon); Pitru Tarpanam and lineage blessing',
    significanceTa: 'அமாவாசை; முன்னோர்கள் பித்ரு தர்ப்பணம் & வம்சவிருத்தி ஆசி',
    isFastingDay: true,
  },
};

export interface LocationThithiOptions {
  lat?: number;
  lng?: number;
  timezoneOffsetMinutes?: number; // e.g. 330 for IST (+5:30)
  cityName?: string;
  cityNameTa?: string;
  timeDisplayMode?: 'local' | 'ist';
  sunriseTime?: string;
  sunsetTime?: string;
  nextSunriseTime?: string;
}

export interface ThithiSpan {
  tithiIndex: number;
  tithiNumber: number; // 1 to 15
  paksha: PakshaType;
  nameTanglish: string;
  nameTa: string;
  startTime: Date;
  endTime: Date;
  durationMs: number;
  durationHoursText: string;
  startFormatted: string; // e.g. "03 Nov, 02:15 PM"
  endFormatted: string;   // e.g. "04 Nov, 01:20 PM"
  startShortTime: string; // e.g. "02:15 PM"
  endShortTime: string;   // e.g. "01:20 PM"
  startFormattedIst?: string;
  endFormattedIst?: string;
  isSpecialAuspicious: boolean;
  specialSignificance?: string;
  specialSignificanceTa?: string;
  deity?: string;
  deityTa?: string;
}

export interface DayThithiSegment {
  tithi: ThithiSpan;
  segmentStartMs: number;
  segmentEndMs: number;
  startPercent: number; // 0 to 100 relative to 24-hour day
  widthPercent: number; // 0 to 100 width
  startClockText: string; // e.g. "00:00" or "02:15 PM"
  endClockText: string;   // e.g. "02:15 PM" or "24:00"
  durationHoursText: string;
  isMainForDay: boolean;
}

export interface ThithiDayTimeline {
  date: Date;
  selectedDateString: string;
  currentActiveThithi: ThithiSpan;
  previousThithi: ThithiSpan;
  nextThithi: ThithiSpan;
  daySegments: DayThithiSegment[];
  hasTransitionToday: boolean;
  transitionTime?: Date;
  transitionFormatted?: string;
  transitionFormattedIst?: string;
  transitionTextEn?: string;
  transitionTextTa?: string;
  isToday: boolean;
  currentElapsedPercent?: number; // 0 to 100
  currentRemainingTimeText?: string;
  currentElapsedTimeText?: string;
  liveCurrentTimeFormatted?: string;
  dayProgressPercent?: number; // 0 to 100 relative to 24-hour day
  // Location-specific information
  cityName: string;
  cityNameTa?: string;
  lat: number;
  lng: number;
  timezoneOffsetMinutes: number;
  tzLabel: string;
  isOtherThanIst: boolean;
  timeDisplayMode: 'local' | 'ist';
  // Udaya Tithi (Tithi at local sunrise)
  udayaTithi: ThithiSpan;
  udayaSunriseFormatted: string;
  sunrisePercentOnBar: number;
  sunsetPercentOnBar: number;
  sunriseClockText: string;
  sunsetClockText: string;
}

const toRad = (deg: number) => (deg * Math.PI) / 180;
const norm360 = (deg: number) => ((deg % 360) + 360) % 360;

/**
 * Delta-T (TT - UT1) in seconds (IERS-calibrated for 2015-2030, Espenak & Meeus polynomials otherwise).
 */
function getDeltaTSeconds(year: number): number {
  if (year >= 2015 && year <= 2030) {
    return 67.6 + (year - 2015) * 0.16;
  }
  if (year >= 2005 && year < 2050) {
    const t = year - 2000;
    return 62.92 + 0.32217 * t + 0.005589 * t * t;
  }
  if (year >= 1986 && year < 2005) {
    const t = year - 2000;
    return (
      63.86 +
      0.3345 * t -
      0.060374 * t * t +
      0.0017275 * t * t * t +
      0.000651814 * t ** 4 +
      0.00002373599 * t ** 5
    );
  }
  const u = (year - 1820) / 100;
  return -20 + 32 * u * u;
}

/**
 * VSOP87D Earth heliocentric longitude periodic terms (Meeus Appendix III, units 1e-8 rad).
 * Provides sub-arcsecond Sun geocentric longitude including Venus, Jupiter, Mars, Saturn & Earth-Moon barycenter.
 */
const EARTH_L0_TERMS: readonly [number, number, number][] = [
  [175347046, 0, 0],
  [3341656, 4.6692568, 6283.07585],
  [34894, 4.6261, 12566.1517],
  [3497, 2.7441, 5753.3849],
  [3418, 2.8289, 3.5231],
  [3136, 3.6277, 77713.7715],
  [2676, 4.4181, 7860.4194],
  [2343, 6.1352, 3930.2097],
  [1324, 0.7425, 11506.7698],
  [1273, 2.0371, 529.691],
  [1199, 1.1096, 1577.3435],
  [990, 5.233, 5884.927],
  [902, 2.045, 26.298],
  [857, 3.508, 398.149],
  [780, 1.179, 5223.694],
  [753, 2.533, 5507.553],
  [505, 4.583, 18849.228],
  [492, 4.205, 775.523],
  [357, 2.92, 0.067],
  [317, 5.849, 11790.629],
  [284, 1.899, 796.298],
  [271, 0.315, 10977.079],
  [243, 0.345, 5486.778],
  [206, 4.806, 2544.314],
  [205, 1.869, 5573.143],
  [202, 2.458, 6069.777],
  [156, 0.833, 213.299],
  [132, 3.411, 2942.463],
  [126, 1.083, 20.775],
  [115, 0.645, 0.98],
];

const EARTH_L1_TERMS: readonly [number, number, number][] = [
  [628331966747, 0, 0],
  [206059, 2.678235, 6283.07585],
  [4303, 2.6351, 12566.1517],
  [425, 1.59, 3.523],
  [119, 5.796, 26.298],
  [109, 2.966, 1577.344],
];

const EARTH_L2_TERMS: readonly [number, number, number][] = [
  [52919, 0, 0],
  [8720, 1.0721, 6283.0758],
  [309, 0.867, 12566.152],
];

/**
 * Jean Meeus Chapter 47 Table 47.A (ELP-2000/82 truncated lunar longitude series):
 * [D, M, M', F, coefficient in 1e-6 degrees]
 */
const MOON_LON_TERMS: readonly [number, number, number, number, number][] = [
  [0, 0, 1, 0, 6288774],
  [2, 0, -1, 0, 1274027],
  [2, 0, 0, 0, 658314],
  [0, 0, 2, 0, 213618],
  [0, 1, 0, 0, -185116],
  [0, 0, 0, 2, -114332],
  [2, 0, -2, 0, 58793],
  [2, -1, -1, 0, 57066],
  [2, 0, 1, 0, 53322],
  [2, -1, 0, 0, 45758],
  [0, 1, -1, 0, -40923],
  [1, 0, 0, 0, -34720],
  [0, 1, 1, 0, -30383],
  [2, 0, 0, -2, 15327],
  [0, 0, 1, 2, -12528],
  [0, 0, 1, -2, 10980],
  [4, 0, -1, 0, 10675],
  [0, 0, 3, 0, 10034],
  [4, 0, -2, 0, 8548],
  [2, 1, -1, 0, -7888],
  [2, 1, 0, 0, -6766],
  [1, 0, -1, 0, -5163],
  [1, 1, 0, 0, 4987],
  [2, -1, 1, 0, 4036],
  [2, 0, 2, 0, 3994],
  [4, 0, 0, 0, 3861],
  [2, 0, -3, 0, 3665],
  [0, 1, -2, 0, -2689],
  [2, 0, -1, 2, -2602],
  [2, -1, -2, 0, 2390],
  [1, 0, 1, 0, -2348],
  [2, -2, 0, 0, 2236],
  [0, 1, 2, 0, -2120],
  [0, 2, 0, 0, -2069],
  [2, -2, -1, 0, 2048],
  [2, 0, 1, -2, -1773],
  [2, 0, 0, 2, -1595],
  [4, -1, -1, 0, 1215],
  [0, 0, 2, 2, -1110],
  [3, 0, -1, 0, -892],
  [2, 1, 1, 0, -810],
  [4, -1, -2, 0, 759],
  [0, 2, -1, 0, -713],
  [2, 2, -1, 0, -700],
  [2, 1, -2, 0, 691],
  [2, -1, 0, -2, 596],
  [4, 0, 1, 0, 549],
  [0, 0, 4, 0, 537],
  [4, -1, 0, 0, 520],
  [1, 0, -2, 0, -487],
  [2, 1, 0, -2, -399],
  [0, 0, 2, -2, -381],
  [1, 1, 1, 0, 351],
  [3, 0, -2, 0, -340],
  [4, 0, -3, 0, 330],
  [2, -1, 2, 0, 327],
  [0, 2, 1, 0, -323],
  [1, 1, -1, 0, 299],
  [2, 0, 3, 0, 294],
];

/**
 * High-precision Drik Ganitha geocentric apparent elongation (Moon - Sun longitude in degrees [0, 360)).
 * Uses VSOP87D (Sun) + ELP-2000/82 Meeus Ch. 47 (Moon) + Delta-T + light-time aberration.
 * In authentic Hindu Panchangam (Drik Panchang / Swiss Ephemeris / Lahiri), Tithi is strictly geocentric:
 * a Tithi begins and ends at the same universal instant worldwide, displayed in each location's timezone.
 */
export function calculateGeocentricElongation(utcDate: Date): number {
  const jdUT = utcDate.getTime() / 86400000 + 2440587.5;
  const approxYear = utcDate.getUTCFullYear() + (utcDate.getUTCMonth() + 0.5) / 12;
  const deltaT = getDeltaTSeconds(approxYear);
  const jde = jdUT + deltaT / 86400;
  const T = (jde - 2451545.0) / 36525.0;
  const T2 = T * T;
  const T3 = T2 * T;
  const T4 = T3 * T;

  // 1. Apparent geocentric Sun longitude via VSOP87D (mean equinox of date + aberration)
  const tau = T / 10;
  let l0 = 0;
  for (let i = 0; i < EARTH_L0_TERMS.length; i++) {
    const [A, B, C] = EARTH_L0_TERMS[i];
    l0 += A * Math.cos(B + C * tau);
  }
  let l1 = 0;
  for (let i = 0; i < EARTH_L1_TERMS.length; i++) {
    const [A, B, C] = EARTH_L1_TERMS[i];
    l1 += A * Math.cos(B + C * tau);
  }
  let l2 = 0;
  for (let i = 0; i < EARTH_L2_TERMS.length; i++) {
    const [A, B, C] = EARTH_L2_TERMS[i];
    l2 += A * Math.cos(B + C * tau);
  }
  const earthLRad = (l0 + l1 * tau + l2 * tau * tau) / 1e8;
  // FK5 adjustment (-0.09033") + solar aberration (-20.4898")
  const sunApparentLong = norm360((earthLRad * 180) / Math.PI + 180 - 20.58013 / 3600);

  // 2. Apparent geocentric Moon longitude via ELP-2000/82 (Meeus Ch. 47)
  const Lp = norm360(
    218.3164477 +
      481267.88123421 * T -
      0.0015786 * T2 +
      T3 / 538841 -
      T4 / 65194000
  );
  const D = norm360(
    297.8501921 +
      445267.1114034 * T -
      0.0018819 * T2 +
      T3 / 545868 -
      T4 / 113065000
  );
  const M = norm360(
    357.5291092 +
      35999.0502909 * T -
      0.0001536 * T2 +
      T3 / 24490000
  );
  const Mp = norm360(
    134.9633964 +
      477198.8675055 * T +
      0.0087414 * T2 +
      T3 / 69699 -
      T4 / 14712000
  );
  const F = norm360(
    93.272095 +
      483202.0175233 * T -
      0.0036539 * T2 -
      T3 / 3526000 +
      T4 / 863310000
  );

  const A1 = norm360(119.75 + 131.849 * T);
  const A2 = norm360(53.09 + 479264.29 * T);
  const E = 1 - 0.002516 * T - 0.0000074 * T2;
  const E2 = E * E;

  let sumL = 0;
  for (let i = 0; i < MOON_LON_TERMS.length; i++) {
    const [cD, cM, cMp, cF, coeff] = MOON_LON_TERMS[i];
    let term = coeff * Math.sin(toRad(cD * D + cM * M + cMp * Mp + cF * F));
    const absM = Math.abs(cM);
    if (absM === 1) term *= E;
    else if (absM === 2) term *= E2;
    sumL += term;
  }
  // Additive Venus, Jupiter & Earth-flattening terms
  sumL +=
    3958 * Math.sin(toRad(A1)) +
    1962 * Math.sin(toRad(Lp - F)) +
    318 * Math.sin(toRad(A2));

  // Lunar light-time (-0.70"); nutation cancels identically in (Moon - Sun)
  const moonApparentLong = norm360(Lp + sumL / 1000000 - 0.7 / 3600);

  return norm360(moonApparentLong - sunApparentLong);
}

/**
 * Backwards-compatible alias that delegates to authentic geocentric Drik Ganitha elongation.
 */
export function calculateTopocentricElongation(
  utcDate: Date,
  _lat: number = 13.0827,
  _lng: number = 80.2707
): number {
  return calculateGeocentricElongation(utcDate);
}

/**
 * Returns signed angular difference in [-180, 180]
 */
function signedAngleDiff(angle: number, target: number): number {
  let diff = (angle - target) % 360;
  if (diff < -180) diff += 360;
  if (diff > 180) diff -= 360;
  return diff;
}

/**
 * Finds exact geocentric Tithi transition timestamp using bisection root-finding (sub-second precision)
 */
function findExactTransition(
  targetAngle: number,
  startTime: Date,
  endTime: Date
): Date {
  let low = startTime.getTime();
  let high = endTime.getTime();

  for (let iter = 0; iter < 32; iter++) {
    const mid = (low + high) / 2;
    const elong = calculateGeocentricElongation(new Date(mid));
    const diff = signedAngleDiff(elong, targetAngle);

    if (diff <= 0) {
      low = mid;
    } else {
      high = mid;
    }
  }

  return new Date((low + high) / 2);
}

/**
 * Formats a Date in the target location's local time (using timezone offset in minutes)
 */
export function formatLocationTime(
  utcDate: Date,
  offsetMinutes: number,
  hour12: boolean = true
): string {
  const locMs = utcDate.getTime() + offsetMinutes * 60000;
  const locDate = new Date(locMs);
  const hours = locDate.getUTCHours();
  const minutes = locDate.getUTCMinutes();

  if (!hour12) {
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
  }

  const ampm = hours >= 12 ? 'PM' : 'AM';
  const h12 = hours % 12 === 0 ? 12 : hours % 12;
  return `${String(h12).padStart(2, '0')}:${String(minutes).padStart(2, '0')} ${ampm}`;
}

export function formatLocationDateTime(
  utcDate: Date,
  offsetMinutes: number,
  language: string = 'en'
): string {
  const locMs = utcDate.getTime() + offsetMinutes * 60000;
  const locDate = new Date(locMs);
  const day = locDate.getUTCDate();
  const monthIdx = locDate.getUTCMonth();
  const monthNamesEn = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthNamesTa = ['ஜன', 'பிப்', 'மார்', 'ஏப்', 'மே', 'ஜூன்', 'ஜூலை', 'ஆக', 'செப்', 'அக்', 'நவ', 'டிச'];
  const monthStr = language === 'ta' ? monthNamesTa[monthIdx] : monthNamesEn[monthIdx];
  const timeStr = formatLocationTime(utcDate, offsetMinutes, true);
  return `${day} ${monthStr}, ${timeStr}`;
}

function formatDuration(ms: number): string {
  const totalMinutes = Math.max(0, Math.floor(ms / (1000 * 60)));
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (hours === 0) return `${minutes}m`;
  if (minutes === 0) return `${hours}h`;
  return `${hours}h ${minutes}m`;
}

function createThithiSpan(
  tithiIndex: number,
  startTime: Date,
  endTime: Date,
  offsetMinutes: number
): ThithiSpan {
  const normIndex = ((tithiIndex % 30) + 30) % 30;
  const paksha: PakshaType = normIndex < 15 ? 'valarpirai' : 'theipirai';
  const tithiNumber = (normIndex % 15) + 1;
  const nameTanglish = TITHI_NAMES_TANGLISH[normIndex] || 'Prathamai';
  const nameTa = TITHI_NAMES_TA[normIndex] || 'பிரதமை';
  const durationMs = Math.max(0, endTime.getTime() - startTime.getTime());
  const meta = TITHI_SIGNIFICANCE[normIndex];

  return {
    tithiIndex: normIndex,
    tithiNumber,
    paksha,
    nameTanglish,
    nameTa,
    startTime,
    endTime,
    durationMs,
    durationHoursText: formatDuration(durationMs),
    startFormatted: formatLocationDateTime(startTime, offsetMinutes, 'en'),
    endFormatted: formatLocationDateTime(endTime, offsetMinutes, 'en'),
    startShortTime: formatLocationTime(startTime, offsetMinutes, true),
    endShortTime: formatLocationTime(endTime, offsetMinutes, true),
    startFormattedIst: formatLocationDateTime(startTime, 330, 'en'),
    endFormattedIst: formatLocationDateTime(endTime, 330, 'en'),
    isSpecialAuspicious: !!meta,
    specialSignificance: meta?.significanceEn,
    specialSignificanceTa: meta?.significanceTa,
    deity: meta?.deity,
    deityTa: meta?.deityTa,
  };
}

/**
 * Computes location-based Thithi timeline, transitions, and 24-hour visual day segments.
 * Fully location-aware: uses observer coordinates for topocentric elongation,
 * local timezone offsets for clock times, and local sunrise for Udaya Tithi.
 */
export function getThithiDayTimeline(
  inputDate: Date,
  options?: LocationThithiOptions
): ThithiDayTimeline {
  const lat = options?.lat ?? 13.0827; // Default Chennai
  const lng = options?.lng ?? 80.2707;
  const offsetMinutes = options?.timezoneOffsetMinutes ?? 330; // Location's local timezone offset
  const cityName = options?.cityName || 'Chennai';
  const cityNameTa = options?.cityNameTa;
  const timeDisplayMode = options?.timeDisplayMode || 'local';
  const isIstMode = timeDisplayMode === 'ist';
  const displayOffsetMinutes = isIstMode ? 330 : offsetMinutes;
  const isOtherThanIst = Math.abs(offsetMinutes - 330) > 1;

  // Format Active Display Timezone Label (IST when toggle ON, Local GMT±HH:MM when OFF)
  const tzSign = displayOffsetMinutes >= 0 ? '+' : '-';
  const absOffset = Math.abs(displayOffsetMinutes);
  const tzH = String(Math.floor(absOffset / 60)).padStart(2, '0');
  const tzM = String(absOffset % 60).padStart(2, '0');
  const tzLabel = isIstMode ? 'IST (+05:30)' : `GMT${tzSign}${tzH}:${tzM}`;

  // Use the selected calendar date's Gregorian Y/M/D directly so calendar selections never drift across midnight
  const year = inputDate.getFullYear();
  const month = inputDate.getMonth();
  const dateNum = inputDate.getDate();

  const totalDayMs = 24 * 60 * 60 * 1000;

  // 24-hour day bounds in the ACTIVE display timezone (IST when IST toggle ON, Local Time when OFF)
  const dayStartMs = Date.UTC(year, month, dateNum, 0, 0, 0, 0) - displayOffsetMinutes * 60000;
  const dayEndMs = Date.UTC(year, month, dateNum, 23, 59, 59, 999) - displayOffsetMinutes * 60000;
  const noonMs = Date.UTC(year, month, dateNum, 12, 0, 0, 0) - displayOffsetMinutes * 60000;
  const noonTime = new Date(noonMs);

  // Compute physical UTC Sunrise & Sunset for this observer's location on this local calendar date
  const localDayStartMs = Date.UTC(year, month, dateNum, 0, 0, 0, 0) - offsetMinutes * 60000;
  const localNoonTime = new Date(Date.UTC(year, month, dateNum, 12, 0, 0, 0) - offsetMinutes * 60000);
  const solarTimes = calculateSolarTimes(lat, lng, localNoonTime, offsetMinutes);
  const sunriseStr = options?.sunriseTime || solarTimes.sunrise || '06:00';
  const sunsetStr = options?.sunsetTime || solarTimes.sunset || '18:00';

  const [srH, srM] = sunriseStr.split(':').map(Number);
  const [ssH, ssM] = sunsetStr.split(':').map(Number);
  const sunriseLocalDayMs = ((isNaN(srH) ? 6 : srH) * 60 + (isNaN(srM) ? 0 : srM)) * 60 * 1000;
  const sunsetLocalDayMs = ((isNaN(ssH) ? 18 : ssH) * 60 + (isNaN(ssM) ? 0 : ssM)) * 60 * 1000;

  const sunriseUtcMs = localDayStartMs + sunriseLocalDayMs;
  const sunsetUtcMs = localDayStartMs + sunsetLocalDayMs;

  // Position sunrise & sunset markers on the 00:00–24:00 bar in the active display timezone
  const srDisplayDate = new Date(sunriseUtcMs + displayOffsetMinutes * 60000);
  const ssDisplayDate = new Date(sunsetUtcMs + displayOffsetMinutes * 60000);
  const srDisplayMinutes = srDisplayDate.getUTCHours() * 60 + srDisplayDate.getUTCMinutes();
  const ssDisplayMinutes = ssDisplayDate.getUTCHours() * 60 + ssDisplayDate.getUTCMinutes();
  const sunrisePercentOnBar = Math.round((srDisplayMinutes / 1440) * 100);
  const sunsetPercentOnBar = Math.round((ssDisplayMinutes / 1440) * 100);

  // Search window from 36 hours before dayStart to 36 hours after dayEnd
  const searchStart = new Date(dayStartMs - 36 * 60 * 60 * 1000);
  const searchEnd = new Date(dayEndMs + 36 * 60 * 60 * 1000);

  // Sample in 30-minute intervals to find transition boundaries
  const stepMs = 30 * 60 * 1000;
  const transitions: { time: Date; fromIndex: number; toIndex: number }[] = [];

  let prevTime = searchStart;
  let prevIndex = Math.floor(calculateGeocentricElongation(prevTime) / 12) % 30;

  for (let t = searchStart.getTime() + stepMs; t <= searchEnd.getTime(); t += stepMs) {
    const curTime = new Date(t);
    const curIndex = Math.floor(calculateGeocentricElongation(curTime) / 12) % 30;

    if (curIndex !== prevIndex) {
      const targetAngle = (curIndex * 12) % 360;
      const exactTime = findExactTransition(targetAngle, prevTime, curTime);
      transitions.push({
        time: exactTime,
        fromIndex: prevIndex,
        toIndex: curIndex,
      });
      prevIndex = curIndex;
      prevTime = curTime;
    } else {
      prevTime = curTime;
    }
  }

  // Live current moment check in active display timezone
  const now = new Date();
  const nowMs = now.getTime();
  const displayNowMs = nowMs + displayOffsetMinutes * 60000;
  const displayNowDate = new Date(displayNowMs);

  const isDisplayToday =
    year === displayNowDate.getUTCFullYear() &&
    month === displayNowDate.getUTCMonth() &&
    dateNum === displayNowDate.getUTCDate();
  const isBrowserToday =
    year === now.getFullYear() &&
    month === now.getMonth() &&
    dateNum === now.getDate();
  const isToday = isDisplayToday || isBrowserToday;

  // Anchor active Thithi around live `now` if viewing today (and now falls in day window), else 12:00 PM
  const anchorTime = nowMs >= dayStartMs && nowMs <= dayEndMs ? now : noonTime;
  const anchorElong = calculateGeocentricElongation(anchorTime);
  const anchorIndex = Math.floor(anchorElong / 12) % 30;

  // Find start and end transition for anchorIndex
  let activeStart = new Date(dayStartMs - 12 * 60 * 60 * 1000);
  for (let i = 0; i < transitions.length; i++) {
    if (
      transitions[i].toIndex === anchorIndex &&
      transitions[i].time.getTime() <= anchorTime.getTime()
    ) {
      activeStart = transitions[i].time;
    }
  }

  let activeEnd = new Date(dayEndMs + 12 * 60 * 60 * 1000);
  for (let i = 0; i < transitions.length; i++) {
    if (
      transitions[i].fromIndex === anchorIndex &&
      transitions[i].time.getTime() > anchorTime.getTime()
    ) {
      activeEnd = transitions[i].time;
      break;
    }
  }

  const currentActiveThithi = createThithiSpan(
    anchorIndex,
    activeStart,
    activeEnd,
    displayOffsetMinutes
  );

  // Previous Thithi
  const prevIndexVal = (anchorIndex - 1 + 30) % 30;
  let prevStart = new Date(activeStart.getTime() - 23.5 * 60 * 60 * 1000);
  for (let i = 0; i < transitions.length; i++) {
    if (
      transitions[i].toIndex === prevIndexVal &&
      transitions[i].time.getTime() < activeStart.getTime()
    ) {
      prevStart = transitions[i].time;
    }
  }
  const previousThithi = createThithiSpan(
    prevIndexVal,
    prevStart,
    activeStart,
    displayOffsetMinutes
  );

  // Next Thithi
  const nextIndexVal = (anchorIndex + 1) % 30;
  let nextEnd = new Date(activeEnd.getTime() + 23.5 * 60 * 60 * 1000);
  for (let i = 0; i < transitions.length; i++) {
    if (
      transitions[i].fromIndex === nextIndexVal &&
      transitions[i].time.getTime() > activeEnd.getTime()
    ) {
      nextEnd = transitions[i].time;
      break;
    }
  }
  const nextThithi = createThithiSpan(
    nextIndexVal,
    activeEnd,
    nextEnd,
    displayOffsetMinutes
  );

  // Calculate UDAYA TITHI (Tithi prevailing at local Sunrise at this specific location)
  const sunriseDate = new Date(sunriseUtcMs);
  const sunriseElong = calculateGeocentricElongation(sunriseDate);
  const udayaIndex = Math.floor(sunriseElong / 12) % 30;

  let udayaSpan: ThithiSpan;
  if (udayaIndex === anchorIndex) {
    udayaSpan = currentActiveThithi;
  } else if (udayaIndex === prevIndexVal) {
    udayaSpan = previousThithi;
  } else {
    let uStart = new Date(sunriseUtcMs - 12 * 3600000);
    let uEnd = new Date(sunriseUtcMs + 12 * 3600000);
    for (let i = 0; i < transitions.length; i++) {
      if (transitions[i].toIndex === udayaIndex && transitions[i].time.getTime() <= sunriseUtcMs) {
        uStart = transitions[i].time;
      }
      if (transitions[i].fromIndex === udayaIndex && transitions[i].time.getTime() > sunriseUtcMs) {
        uEnd = transitions[i].time;
      }
    }
    udayaSpan = createThithiSpan(udayaIndex, uStart, uEnd, displayOffsetMinutes);
  }

  // Transitions within the active 24-hour window (dayStartMs to dayEndMs in displayOffsetMinutes)
  const todayTransitions = transitions.filter(
    (tr) => tr.time.getTime() >= dayStartMs && tr.time.getTime() <= dayEndMs
  );

  const daySegments: DayThithiSegment[] = [];

  if (todayTransitions.length === 0) {
    daySegments.push({
      tithi: currentActiveThithi,
      segmentStartMs: dayStartMs,
      segmentEndMs: dayEndMs,
      startPercent: 0,
      widthPercent: 100,
      startClockText: '00:00',
      endClockText: '24:00',
      durationHoursText: '24h',
      isMainForDay: true,
    });
  } else {
    let currentSegmentStart = dayStartMs;

    for (let idx = 0; idx < todayTransitions.length; idx++) {
      const tr = todayTransitions[idx];
      const trTimeMs = tr.time.getTime();

      const segmentTithi =
        tr.fromIndex === anchorIndex
          ? currentActiveThithi
          : tr.fromIndex === prevIndexVal
          ? previousThithi
          : createThithiSpan(
              tr.fromIndex,
              new Date(trTimeMs - 23.5 * 3600000),
              tr.time,
              displayOffsetMinutes
            );

      const widthPct = Math.max(1, ((trTimeMs - currentSegmentStart) / totalDayMs) * 100);
      const startPct = ((currentSegmentStart - dayStartMs) / totalDayMs) * 100;

      daySegments.push({
        tithi: segmentTithi,
        segmentStartMs: currentSegmentStart,
        segmentEndMs: trTimeMs,
        startPercent: Math.round(startPct * 10) / 10,
        widthPercent: Math.round(widthPct * 10) / 10,
        startClockText:
          currentSegmentStart === dayStartMs
            ? '00:00'
            : formatLocationTime(new Date(currentSegmentStart), displayOffsetMinutes, true),
        endClockText: formatLocationTime(tr.time, displayOffsetMinutes, true),
        durationHoursText: formatDuration(trTimeMs - currentSegmentStart),
        isMainForDay: tr.fromIndex === anchorIndex,
      });

      currentSegmentStart = trTimeMs;
    }

    const lastTr = todayTransitions[todayTransitions.length - 1];
    const finalSegmentTithi =
      lastTr.toIndex === anchorIndex
        ? currentActiveThithi
        : lastTr.toIndex === nextIndexVal
        ? nextThithi
        : createThithiSpan(
            lastTr.toIndex,
            lastTr.time,
            new Date(lastTr.time.getTime() + 23.5 * 3600000),
            displayOffsetMinutes
          );

    const finalWidthPct = Math.max(1, ((dayEndMs - currentSegmentStart) / totalDayMs) * 100);
    const finalStartPct = ((currentSegmentStart - dayStartMs) / totalDayMs) * 100;

    daySegments.push({
      tithi: finalSegmentTithi,
      segmentStartMs: currentSegmentStart,
      segmentEndMs: dayEndMs,
      startPercent: Math.round(finalStartPct * 10) / 10,
      widthPercent: Math.round(finalWidthPct * 10) / 10,
      startClockText: formatLocationTime(new Date(currentSegmentStart), displayOffsetMinutes, true),
      endClockText: '24:00',
      durationHoursText: formatDuration(dayEndMs - currentSegmentStart),
      isMainForDay: lastTr.toIndex === anchorIndex,
    });
  }

  let currentElapsedPercent: number | undefined;
  let currentRemainingTimeText: string | undefined;
  let currentElapsedTimeText: string | undefined;
  let liveCurrentTimeFormatted: string | undefined;
  let dayProgressPercent: number | undefined;

  if (isToday) {
    liveCurrentTimeFormatted = formatLocationTime(now, displayOffsetMinutes, true);
    const activeStartMs = currentActiveThithi.startTime.getTime();
    const activeEndMs = currentActiveThithi.endTime.getTime();
    const elapsed = Math.max(0, nowMs - activeStartMs);
    const remaining = Math.max(0, activeEndMs - nowMs);

    currentElapsedTimeText = formatDuration(elapsed);
    currentRemainingTimeText = formatDuration(remaining);

    if (currentActiveThithi.durationMs > 0) {
      currentElapsedPercent = Math.min(
        100,
        Math.max(0, Math.round((elapsed / currentActiveThithi.durationMs) * 100))
      );
    }

    // Current time-of-day percentage in the active display timezone (IST when ON, Local when OFF)
    const displayNowMinutes =
      displayNowDate.getUTCHours() * 60 +
      displayNowDate.getUTCMinutes() +
      displayNowDate.getUTCSeconds() / 60;
    dayProgressPercent = Math.min(
      100,
      Math.max(0, Math.round((displayNowMinutes / 1440) * 1000) / 10)
    );
  }

  const hasTransitionToday = todayTransitions.length > 0;
  const primaryTransition = todayTransitions[0];

  let transitionFormatted: string | undefined;
  let transitionFormattedIst: string | undefined;
  let transitionTextEn: string | undefined;
  let transitionTextTa: string | undefined;

  if (primaryTransition) {
    transitionFormatted = formatLocationTime(primaryTransition.time, displayOffsetMinutes, true);
    transitionFormattedIst = formatLocationTime(primaryTransition.time, 330, true);

    const fromTanglish = TITHI_NAMES_TANGLISH[primaryTransition.fromIndex];
    const toTanglish = TITHI_NAMES_TANGLISH[primaryTransition.toIndex];
    const fromTa = TITHI_NAMES_TA[primaryTransition.fromIndex];
    const toTa = TITHI_NAMES_TA[primaryTransition.toIndex];

    const timeWithModeSuffix = isIstMode ? `${transitionFormatted} IST` : transitionFormatted;

    transitionTextEn = `${fromTanglish} ends at ${timeWithModeSuffix}, then ${toTanglish} begins`;
    transitionTextTa = `${fromTa} (${fromTanglish}) ${timeWithModeSuffix} வரை; பிறகு ${toTa} (${toTanglish})`;
  }

  const selectedDateString = `${year}-${String(month + 1).padStart(2, '0')}-${String(dateNum).padStart(2, '0')}`;

  const sunriseClockText = formatLocationTime(new Date(sunriseUtcMs), displayOffsetMinutes, true);
  const sunsetClockText = formatLocationTime(new Date(sunsetUtcMs), displayOffsetMinutes, true);

  const udayaSunriseFormatted = `${udayaSpan.nameTanglish} (${udayaSpan.nameTa}) at ${sunriseClockText}`;

  return {
    date: new Date(dayStartMs),
    selectedDateString,
    currentActiveThithi,
    previousThithi,
    nextThithi,
    daySegments,
    hasTransitionToday,
    transitionTime: primaryTransition?.time,
    transitionFormatted,
    transitionFormattedIst,
    transitionTextEn,
    transitionTextTa,
    isToday,
    currentElapsedPercent,
    currentRemainingTimeText,
    currentElapsedTimeText,
    liveCurrentTimeFormatted,
    dayProgressPercent,
    cityName,
    cityNameTa,
    lat,
    lng,
    timezoneOffsetMinutes: displayOffsetMinutes,
    tzLabel,
    isOtherThanIst,
    timeDisplayMode,
    udayaTithi: udayaSpan,
    udayaSunriseFormatted,
    sunrisePercentOnBar,
    sunsetPercentOnBar,
    sunriseClockText,
    sunsetClockText,
  };
}
