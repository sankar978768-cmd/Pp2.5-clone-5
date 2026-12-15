import React, { useMemo, useState } from 'react';
import {
  getThithiDayTimeline,
  ThithiDayTimeline,
} from '../utils/thithiCalculator';
import { useLanguage } from '../context/LanguageContext';
import {
  Clock,
  Sparkles,
  Activity,
  Layers,
  MapPin,
  Sunrise,
  Sunset,
  Compass,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

export interface ThithiTimeGraphProps {
  selectedDate: Date;
  onSelectDate?: (date: Date) => void;
  className?: string;
  compact?: boolean;
  /** Compact pinned 24-hour timeline bar mode (used pinned below Ruling & Dying Birds in 10 Jamas tab) */
  pinnedMode?: boolean;
  // Location props
  locationLat?: number | null;
  locationLng?: number | null;
  locationName?: string;
  locationTimezoneOffset?: number;
  timeDisplayMode?: 'local' | 'ist';
  tzAbbreviation?: string;
  sunriseTime?: string;
  sunsetTime?: string;
  nextSunriseTime?: string;
  /** Periodic tick value to keep live NOW marker fresh */
  liveTick?: number;
}

export const ThithiTimeGraph: React.FC<ThithiTimeGraphProps> = ({
  selectedDate,
  className = '',
  pinnedMode = false,
  locationLat,
  locationLng,
  locationName,
  locationTimezoneOffset,
  timeDisplayMode = 'local',
  tzAbbreviation,
  sunriseTime,
  sunsetTime,
  nextSunriseTime,
  liveTick,
}) => {
  const { language } = useLanguage();
  const [showPinnedDetails, setShowPinnedDetails] = useState(false);

  const isIstMode = timeDisplayMode === 'ist';

  const timeline: ThithiDayTimeline = useMemo(() => {
    return getThithiDayTimeline(selectedDate, {
      lat: locationLat !== null && locationLat !== undefined ? locationLat : 13.0827,
      lng: locationLng !== null && locationLng !== undefined ? locationLng : 80.2707,
      timezoneOffsetMinutes: locationTimezoneOffset ?? 330,
      cityName: locationName || 'Chennai',
      timeDisplayMode,
      sunriseTime,
      sunsetTime,
      nextSunriseTime,
    });
  }, [
    selectedDate,
    locationLat,
    locationLng,
    locationName,
    locationTimezoneOffset,
    timeDisplayMode,
    sunriseTime,
    sunsetTime,
    nextSunriseTime,
    liveTick,
  ]);

  const {
    currentActiveThithi,
    previousThithi,
    nextThithi,
    daySegments,
    hasTransitionToday,
    transitionFormatted,
    transitionTextEn,
    transitionTextTa,
    isToday,
    currentElapsedPercent,
    currentRemainingTimeText,
    currentElapsedTimeText,
    liveCurrentTimeFormatted,
    dayProgressPercent,
    cityName,
    lat,
    lng,
    tzLabel,
    udayaTithi,
    sunrisePercentOnBar,
    sunsetPercentOnBar,
    sunriseClockText,
    sunsetClockText,
  } = timeline;

  const activePaksha = currentActiveThithi.paksha;
  const isValarpirai = activePaksha === 'valarpirai';

  const activeTzDisplay = isIstMode
    ? 'IST (+05:30)'
    : tzAbbreviation
    ? `${tzAbbreviation} (${tzLabel})`
    : tzLabel;

  const activeTzShort = isIstMode ? 'IST' : tzAbbreviation || 'Local';

  const timelineHeading = isIstMode
    ? language === 'ta'
      ? '24 மணிநேர திதி வரைபடம் (IST)'
      : '24-Hour Day Timeline (IST)'
    : language === 'ta'
    ? `24 மணிநேர திதி வரைபடம் (${cityName} உள்ளூர் நேரம்)`
    : `24-Hour Day Timeline (${cityName} Local Time)`;

  const endsLabel = transitionFormatted
    ? `${transitionFormatted}${isIstMode ? ' IST' : ''}`
    : null;

  // Keep NOW pill inside container bounds on narrow mobile/Android viewports
  const getNowPillAlignClass = (percent: number) => {
    if (percent < 14) return 'left-0 translate-x-0';
    if (percent > 86) return 'right-0 translate-x-0';
    return 'left-1/2 -translate-x-1/2';
  };

  // Shared 24-Hour Segmented Bar renderer (used in both pinnedMode and full mode)
  const render24HourBar = (isCompactBar: boolean) => {
    const barHeightClass = isCompactBar ? 'h-6 sm:h-7' : 'h-8 sm:h-9';
    const topPadClass = isCompactBar ? 'pt-3' : 'pt-3.5';
    const bottomPadClass = isToday && dayProgressPercent !== undefined ? 'pb-4' : 'pb-0.5';
    const markerTopClass = isCompactBar ? 'top-3' : 'top-3.5';
    const markerBottomClass = isToday && dayProgressPercent !== undefined ? 'bottom-4' : 'bottom-0.5';

    return (
      <div className="space-y-0.5">
        <div className={`relative w-full ${topPadClass} ${bottomPadClass}`}>
          {/* Inner clipped segments strip */}
          <div
            className={`relative w-full ${barHeightClass} rounded-lg sm:rounded-xl overflow-hidden bg-slate-200 dark:bg-slate-800 flex border border-amber-400/40 dark:border-amber-500/20 shadow-inner`}
          >
            {daySegments.map((seg, idx) => {
              const isValar = seg.tithi.paksha === 'valarpirai';
              const bgClass =
                idx === 0
                  ? isValar
                    ? 'bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 text-slate-950'
                    : 'bg-gradient-to-r from-indigo-700 via-indigo-600 to-indigo-700 text-white'
                  : isValar
                  ? 'bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-slate-950'
                  : 'bg-gradient-to-r from-indigo-800 via-purple-700 to-indigo-900 text-white';

              return (
                <div
                  key={`thithi-seg-${idx}`}
                  style={{ width: `${seg.widthPercent}%` }}
                  className={`h-full relative flex items-center justify-between px-1.5 sm:px-2 ${
                    isCompactBar ? 'text-[9px] sm:text-[11px]' : 'text-[10px] sm:text-xs'
                  } font-black transition-all border-r last:border-r-0 border-white/30 dark:border-slate-900/40 select-none ${bgClass}`}
                  title={`${seg.tithi.nameTanglish} (${seg.tithi.nameTa}): ${seg.startClockText} - ${seg.endClockText} ${activeTzShort} (${seg.durationHoursText})`}
                >
                  <div className="flex items-center gap-1 min-w-0 truncate">
                    <span className="truncate">{seg.tithi.nameTanglish}</span>
                    <span className="opacity-75 text-[8px] sm:text-[9px] hidden sm:inline truncate">
                      ({seg.tithi.nameTa})
                    </span>
                  </div>

                  {seg.widthPercent >= 16 && (
                    <span className="text-[8px] sm:text-[9px] font-mono opacity-90 shrink-0 ml-1">
                      {seg.durationHoursText}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Sunrise Marker (unclipped) */}
          {sunrisePercentOnBar > 0 && sunrisePercentOnBar < 100 && (
            <div
              style={{ left: `${sunrisePercentOnBar}%` }}
              className={`absolute ${markerTopClass} ${markerBottomClass} w-0.5 bg-amber-400 z-10 pointer-events-none -translate-x-1/2`}
              title={`${language === 'ta' ? 'சூரிய உதயம்' : 'Sunrise'}: ${sunriseClockText} (${activeTzShort})`}
            >
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 text-[9px] leading-none">
                🌅
              </span>
            </div>
          )}

          {/* Sunset Marker (unclipped) */}
          {sunsetPercentOnBar > 0 && sunsetPercentOnBar < 100 && (
            <div
              style={{ left: `${sunsetPercentOnBar}%` }}
              className={`absolute ${markerTopClass} ${markerBottomClass} w-0.5 bg-indigo-400 z-10 pointer-events-none -translate-x-1/2`}
              title={`${language === 'ta' ? 'சூரிய மறைவு' : 'Sunset'}: ${sunsetClockText} (${activeTzShort})`}
            >
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 text-[9px] leading-none">
                🌇
              </span>
            </div>
          )}

          {/* Live Current Time Cursor (unclipped & edge-clamped) */}
          {isToday && dayProgressPercent !== undefined && (
            <div
              style={{ left: `${dayProgressPercent}%` }}
              className={`absolute ${markerTopClass} ${markerBottomClass} w-0.5 sm:w-1 bg-rose-600 z-20 pointer-events-none -translate-x-1/2 shadow-sm`}
            >
              <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-rose-600 border border-white animate-ping" />
              <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-rose-600 border border-white" />
              <span
                className={`absolute -bottom-4 ${getNowPillAlignClass(
                  dayProgressPercent
                )} px-1 py-0.2 rounded bg-rose-600 text-white text-[8px] font-black whitespace-nowrap shadow-xs leading-tight`}
              >
                NOW {liveCurrentTimeFormatted}
                {isIstMode ? ' IST' : ''}
              </span>
            </div>
          )}
        </div>

        {/* Hour Graduation Ticks */}
        <div className="flex justify-between text-[8px] sm:text-[9px] text-slate-500 dark:text-slate-400 font-mono px-0.5">
          <span>00:00</span>
          <span className="hidden sm:inline">04:00</span>
          <span>08:00</span>
          <span>12:00</span>
          <span>16:00</span>
          <span className="hidden sm:inline">20:00</span>
          <span>24:00</span>
        </div>
      </div>
    );
  };

  // ============================================================================
  // COMPACT PINNED MODE (for 10 Jamas Tab, pinned just below Ruling & Dying Birds)
  // ============================================================================
  if (pinnedMode) {
    return (
      <div
        id="pinned-thithi-timeline-card"
        className={`rounded-xl border border-amber-500/35 dark:border-amber-500/25 bg-[#FAF6EF]/95 dark:bg-slate-900/95 backdrop-blur-md px-2.5 py-1.5 sm:px-3 sm:py-2 text-xs shadow-sm select-none ${className}`}
      >
        {/* Compact Header Strip */}
        <div className="flex items-center justify-between gap-1.5 flex-wrap">
          <div className="flex items-center gap-1.5 min-w-0 flex-wrap">
            <Clock className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
            <span className="text-[10px] sm:text-[11px] font-black text-slate-800 dark:text-slate-100 truncate">
              {language === 'ta' ? '24மணி திதி:' : '24h Thithi:'}
            </span>
            <span className="text-[10px] sm:text-[11px] font-black text-amber-800 dark:text-amber-400 truncate">
              {currentActiveThithi.nameTanglish}
            </span>
            <span className="text-[9px] sm:text-[10px] font-semibold text-slate-500 dark:text-slate-400 hidden min-[420px]:inline truncate">
              ({currentActiveThithi.nameTa})
            </span>
            <span
              className={`text-[9px] font-extrabold px-1.5 py-0.2 rounded-md border shrink-0 ${
                isIstMode
                  ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-800 dark:text-emerald-300'
                  : 'bg-sky-500/10 border-sky-500/30 text-sky-800 dark:text-sky-300'
              }`}
              title={activeTzDisplay}
            >
              {isIstMode
                ? '🇮🇳 IST'
                : `📍 ${cityName} ${tzAbbreviation ? `(${tzAbbreviation})` : language === 'ta' ? 'உள்ளூர்' : 'Local'}`}
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <span
              className="hidden sm:inline-flex items-center gap-0.5 text-amber-700 dark:text-amber-400 font-mono text-[9px] font-bold"
              title={`${language === 'ta' ? 'சூரிய உதயம்' : 'Sunrise'} (${activeTzShort})`}
            >
              <Sunrise className="w-3 h-3" /> {sunriseClockText}
            </span>
            <span
              className="hidden sm:inline-flex items-center gap-0.5 text-indigo-700 dark:text-indigo-400 font-mono text-[9px] font-bold"
              title={`${language === 'ta' ? 'சூரிய மறைவு' : 'Sunset'} (${activeTzShort})`}
            >
              <Sunset className="w-3 h-3" /> {sunsetClockText}
            </span>
            {endsLabel && (
              <span className="text-[9px] sm:text-[10px] font-black text-rose-700 dark:text-rose-400 whitespace-nowrap">
                {language === 'ta' ? `முடிவு: ${endsLabel}` : `Ends: ${endsLabel}`}
              </span>
            )}
            <button
              type="button"
              onClick={() => setShowPinnedDetails((v) => !v)}
              className="w-6 h-6 rounded-lg bg-[#EFE7DA] dark:bg-slate-800 border border-[#D9CFBD] dark:border-slate-700 text-slate-600 dark:text-slate-300 flex items-center justify-center hover:text-amber-700 dark:hover:text-amber-400 transition-colors cursor-pointer touch-manipulation"
              title={
                showPinnedDetails
                  ? language === 'ta'
                    ? 'விவரங்களை மறை'
                    : 'Hide Thithi details'
                  : language === 'ta'
                  ? 'திதி விவரங்களைக் காட்டு'
                  : 'Show Thithi details'
              }
              aria-expanded={showPinnedDetails}
            >
              {showPinnedDetails ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>

        {/* 24-Hour Segmented Bar */}
        {render24HourBar(true)}

        {/* Optional Expandable Compact Breakdown */}
        {showPinnedDetails && (
          <div className="mt-2 pt-2 border-t border-amber-500/20 dark:border-slate-800 space-y-2 animate-fadeIn">
            {/* Sunrise/Sunset & Transition Row (Mobile visible too) */}
            <div className="flex items-center justify-between gap-2 flex-wrap text-[10px]">
              <div className="flex items-center gap-2 font-mono">
                <span className="inline-flex items-center gap-0.5 text-amber-700 dark:text-amber-400 font-bold">
                  <Sunrise className="w-3 h-3" /> {sunriseClockText}
                </span>
                <span className="inline-flex items-center gap-0.5 text-indigo-700 dark:text-indigo-400 font-bold">
                  <Sunset className="w-3 h-3" /> {sunsetClockText}
                </span>
                <span className="text-slate-500 dark:text-slate-400">
                  {activeTzDisplay}
                </span>
              </div>
              {hasTransitionToday && (
                <span className="text-amber-900 dark:text-amber-300 font-bold">
                  {language === 'ta' ? transitionTextTa : transitionTextEn}
                </span>
              )}
            </div>

            {/* Active Thithi Span + Remaining */}
            <div className="flex items-center justify-between gap-2 flex-wrap text-[10px] bg-amber-50/70 dark:bg-amber-950/20 px-2 py-1.5 rounded-lg border border-amber-300/60 dark:border-amber-900/40">
              <div className="font-mono text-slate-700 dark:text-slate-200">
                <strong className="text-amber-900 dark:text-amber-300 font-sans">
                  {currentActiveThithi.nameTanglish} ({currentActiveThithi.nameTa}):
                </strong>{' '}
                {currentActiveThithi.startFormatted} ➔ {currentActiveThithi.endFormatted}
                {isIstMode ? ' IST' : ''}
              </div>
              {isToday && currentElapsedPercent !== undefined && (
                <div className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400">
                  {currentElapsedPercent}% ·{' '}
                  {language === 'ta' ? 'மீதம்:' : 'Left:'} {currentRemainingTimeText}
                </div>
              )}
            </div>

            {/* 3-Step Mini Progression */}
            <div className="grid grid-cols-3 gap-1.5 text-[9px]">
              <div className="p-1.5 rounded-lg bg-[#EFE7DA]/70 dark:bg-slate-800/70 border border-[#D9CFBD] dark:border-slate-700">
                <div className="text-slate-500 dark:text-slate-400 font-bold">
                  ◀ {language === 'ta' ? 'முந்தைய' : 'Prev'}
                </div>
                <div className="font-black text-slate-800 dark:text-slate-200 truncate">
                  {previousThithi.nameTanglish}
                </div>
                <div className="font-mono text-[8px] text-slate-500 dark:text-slate-400 truncate">
                  {previousThithi.endFormatted}
                </div>
              </div>
              <div className="p-1.5 rounded-lg bg-amber-500/15 dark:bg-amber-500/20 border border-amber-500/60">
                <div className="text-amber-800 dark:text-amber-300 font-black">
                  ★ {language === 'ta' ? 'நடப்பு' : 'Current'}
                </div>
                <div className="font-black text-amber-950 dark:text-white truncate">
                  {currentActiveThithi.nameTanglish}
                </div>
                <div className="font-mono text-[8px] text-amber-800 dark:text-amber-200 truncate">
                  {currentActiveThithi.endFormatted}
                </div>
              </div>
              <div className="p-1.5 rounded-lg bg-[#EFE7DA]/70 dark:bg-slate-800/70 border border-[#D9CFBD] dark:border-slate-700">
                <div className="text-slate-500 dark:text-slate-400 font-bold">
                  {language === 'ta' ? 'அடுத்தது' : 'Next'} ▶
                </div>
                <div className="font-black text-slate-800 dark:text-slate-200 truncate">
                  {nextThithi.nameTanglish}
                </div>
                <div className="font-mono text-[8px] text-slate-500 dark:text-slate-400 truncate">
                  {nextThithi.startFormatted}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ============================================================================
  // FULL THITHI TIME GRAPH MODE (Calendar Screen & Modal)
  // ============================================================================
  return (
    <div
      id="thithi-time-graph-container"
      className={`rounded-2xl border border-amber-500/30 dark:border-amber-500/20 bg-gradient-to-br from-[#FBF8F1] via-[#F5EFE4] to-[#EFE7DA] dark:from-slate-900 dark:via-slate-900/95 dark:to-slate-950 p-3 sm:p-4 text-xs shadow-xs space-y-3 select-none ${className}`}
    >
      {/* 1. Header with Tanglish & Tamil Thithi Badge + Location / IST Indicator */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-amber-500/20 dark:border-slate-800 pb-2.5">
        <div className="flex items-center gap-2 flex-wrap">
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 text-slate-950 flex items-center justify-center font-black shadow-xs shrink-0">
            <Activity className="w-4 h-4" />
          </div>

          <div>
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[10px] font-black uppercase tracking-wider text-amber-800 dark:text-amber-400">
                {language === 'ta' ? 'திதி நேர வரைபடம்' : 'Thithi to Thithi Time Graph'}
              </span>
              <span className="text-[9px] px-2 py-0.2 rounded-full font-bold bg-amber-500/20 border border-amber-500/40 text-amber-900 dark:text-amber-300">
                Tanglish
              </span>
              {isToday && (
                <span className="text-[9px] font-black px-2 py-0.2 rounded-full bg-emerald-500 text-white flex items-center gap-1 shadow-2xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                  <span>{language === 'ta' ? 'நேரலை' : 'Live Now'}</span>
                </span>
              )}
            </div>

            <div className="text-sm sm:text-base font-black text-slate-900 dark:text-white flex items-center gap-1.5 leading-tight">
              <span className="text-amber-700 dark:text-amber-400">
                {currentActiveThithi.nameTanglish}
              </span>
              <span className="text-slate-500 dark:text-slate-400 font-semibold text-xs sm:text-sm">
                ({currentActiveThithi.nameTa})
              </span>
              <span className="text-slate-400 dark:text-slate-600">•</span>
              <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                {isValarpirai
                  ? language === 'ta'
                    ? 'வளர்பிறை'
                    : 'Valarpirai'
                  : language === 'ta'
                  ? 'தேய்பிறை'
                  : 'Theipirai'}
              </span>
            </div>
          </div>
        </div>

        {/* Location Badge & Active Timezone (IST vs Local) */}
        <div className="flex items-center gap-1.5 flex-wrap self-start sm:self-center">
          <div
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-xl border text-[10px] font-bold ${
              isIstMode
                ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-900 dark:text-emerald-300'
                : 'bg-slate-100 dark:bg-slate-800 border-slate-300/80 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            <MapPin className="w-3 h-3 text-rose-500 shrink-0" />
            <span className="truncate max-w-[120px] font-black">{cityName}</span>
            <span className="text-slate-500 dark:text-slate-400 font-mono text-[9px]">
              ({lat.toFixed(1)}°, {lng.toFixed(1)}° · {isIstMode ? '🇮🇳 IST (+05:30)' : activeTzDisplay})
            </span>
          </div>

          {hasTransitionToday && (
            <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-950 dark:text-amber-200 text-[10px] font-bold">
              <Clock className="w-3 h-3 text-amber-600 dark:text-amber-400 shrink-0" />
              <span className="truncate max-w-[220px]">
                {language === 'ta' ? transitionTextTa : transitionTextEn}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* 2. UDAYA TITHI LOCATION BANNER */}
      <div className="p-2 sm:p-2.5 rounded-xl bg-gradient-to-r from-amber-500/15 via-amber-50/70 dark:via-slate-900 to-amber-500/10 border border-amber-500/40 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-2xs">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-amber-500 text-slate-950 flex items-center justify-center shrink-0 shadow-2xs">
            <Sunrise className="w-3.5 h-3.5" />
          </div>
          <div>
            <div className="text-[10px] uppercase font-black tracking-wider text-amber-900 dark:text-amber-400 flex items-center gap-1">
              <span>{language === 'ta' ? 'சூரியோதய திதி (Udaya Tithi):' : "Today's Udaya Tithi (At Sunrise):"}</span>
              <span className="text-slate-500 font-mono font-normal">@{cityName}</span>
            </div>
            <div className="font-black text-xs sm:text-sm text-slate-900 dark:text-white leading-tight">
              <span className="text-amber-700 dark:text-amber-400">{udayaTithi.nameTanglish}</span>{' '}
              <span className="text-slate-600 dark:text-slate-300 font-semibold text-xs">({udayaTithi.nameTa})</span>{' '}
              <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono font-normal">
                ({language === 'ta' ? 'சூரிய உதயம்' : 'Sunrise'}: {sunriseClockText} · {language === 'ta' ? 'மறைவு' : 'Sunset'}: {sunsetClockText}{' '}
                {activeTzShort})
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1 self-start sm:self-center text-[10px] font-bold text-amber-800 dark:text-amber-300 bg-amber-500/20 px-2 py-0.5 rounded-lg border border-amber-500/30 shrink-0">
          <Compass className="w-3 h-3 text-amber-600 dark:text-amber-400" />
          <span>{language === 'ta' ? 'திருக்கணித பஞ்சாங்கம்' : 'Drik Ganitha (Geocentric)'}</span>
        </div>
      </div>

      {/* 3. Visual 24-Hour Day Timeline Graph Bar (00:00 to 24:00 in Active Display Time Mode) */}
      <div className="space-y-1.5 bg-[#FAF6EF]/90 dark:bg-slate-950/60 p-2.5 sm:p-3 rounded-xl border border-amber-500/20 dark:border-slate-800">
        <div className="flex items-center justify-between text-[10px] font-extrabold text-slate-600 dark:text-slate-400 flex-wrap gap-1">
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3 text-amber-600 dark:text-amber-400" />
            <span>{timelineHeading}</span>
          </span>

          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1 text-amber-700 dark:text-amber-400 font-mono text-[9px]">
              <Sunrise className="w-3 h-3" /> {sunriseClockText}
            </span>
            <span className="flex items-center gap-1 text-indigo-700 dark:text-indigo-400 font-mono text-[9px]">
              <Sunset className="w-3 h-3" /> {sunsetClockText}
            </span>
            {endsLabel && (
              <span className="text-rose-700 dark:text-rose-400 font-black">
                {language === 'ta' ? `முடிவு: ${endsLabel}` : `Ends: ${endsLabel}`}
              </span>
            )}
          </div>
        </div>

        {render24HourBar(false)}
      </div>

      {/* 4. Live Active Thithi Progress Bar (Elapsed vs Remaining) */}
      <div className="bg-amber-50/70 dark:bg-amber-950/20 p-2.5 sm:p-3 rounded-xl border border-amber-300/70 dark:border-amber-900/40 space-y-2">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[11px]">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="font-black text-amber-900 dark:text-amber-300">
              {currentActiveThithi.nameTanglish} ({currentActiveThithi.nameTa})
            </span>
            <span className="text-slate-500 dark:text-slate-400 font-mono text-[10px]">
              {currentActiveThithi.startFormatted} ➔ {currentActiveThithi.endFormatted}{' '}
              ({activeTzShort})
            </span>
          </div>

          <div className="flex items-center gap-2 font-mono text-[10px]">
            <span className="px-1.5 py-0.2 rounded bg-amber-200 dark:bg-amber-900/60 text-amber-900 dark:text-amber-200 font-extrabold">
              {language === 'ta' ? 'மொத்த காலம்:' : 'Duration:'} {currentActiveThithi.durationHoursText}
            </span>
            {isToday && currentElapsedPercent !== undefined && (
              <span className="text-emerald-700 dark:text-emerald-400 font-black">
                {currentElapsedPercent}% {language === 'ta' ? 'முடிந்தது' : 'Elapsed'}
              </span>
            )}
          </div>
        </div>

        {/* Progress Fill Bar */}
        {isToday && currentElapsedPercent !== undefined && (
          <div className="space-y-1">
            <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden relative shadow-inner">
              <div
                style={{ width: `${currentElapsedPercent}%` }}
                className="h-full bg-gradient-to-r from-amber-500 to-emerald-500 rounded-full transition-all duration-500 relative"
              />
            </div>

            <div className="flex justify-between text-[10px] text-slate-600 dark:text-slate-400 font-medium">
              <span>
                {language === 'ta' ? 'நடந்தது:' : 'Elapsed:'}{' '}
                <strong className="text-slate-900 dark:text-white">
                  {currentElapsedTimeText}
                </strong>
              </span>
              <span>
                {language === 'ta' ? 'மீதம்:' : 'Remaining:'}{' '}
                <strong className="text-amber-700 dark:text-amber-400">
                  {currentRemainingTimeText}
                </strong>
              </span>
            </div>
          </div>
        )}

        {/* Special Spiritual / Astrological Significance Note */}
        {currentActiveThithi.specialSignificance && (
          <div className="flex items-start gap-1.5 pt-1.5 border-t border-amber-200/70 dark:border-amber-900/40 text-[10px] text-amber-950 dark:text-amber-200">
            <Sparkles className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <div className="leading-snug">
              <strong className="text-amber-900 dark:text-amber-300 font-extrabold">
                {currentActiveThithi.deity}:{' '}
              </strong>
              <span>
                {language === 'ta'
                  ? currentActiveThithi.specialSignificanceTa
                  : currentActiveThithi.specialSignificance}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* 5. Sequential Thithi-to-Thithi Progression (3 Connected Step Cards) */}
      <div className="space-y-1.5">
        <div className="text-[10px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Layers className="w-3 h-3 text-amber-600 dark:text-amber-400" />
            <span>{language === 'ta' ? 'திதி வரிசை (முந்தைய ➔ நடப்பு ➔ அடுத்தது)' : 'Thithi to Thithi Progression'}</span>
          </div>
          <span className="text-[9px] font-mono text-slate-400">
            {isIstMode ? '🇮🇳 IST (+05:30)' : `${cityName} (${activeTzDisplay})`}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {/* Card 1: Previous Thithi */}
          <div className="p-2 sm:p-2.5 rounded-xl border border-[#D9CFBD] dark:border-slate-800 bg-[#FAF6EF] dark:bg-slate-900/60 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-[9px] text-slate-500 dark:text-slate-400 font-bold mb-0.5">
                <span>◀ {language === 'ta' ? 'முந்தைய திதி' : 'Previous Thithi'}</span>
                <span>{previousThithi.paksha === 'valarpirai' ? 'வளர்பிறை' : 'தேய்பிறை'}</span>
              </div>
              <div className="font-black text-xs text-slate-800 dark:text-slate-200 truncate">
                {previousThithi.nameTanglish}{' '}
                <span className="text-[10px] font-normal text-slate-500">
                  ({previousThithi.nameTa})
                </span>
              </div>
            </div>

            <div className="mt-2 text-[9px] font-mono text-slate-500 dark:text-slate-400 border-t border-[#D9CFBD]/60 dark:border-slate-800 pt-1 space-y-0.5">
              <div>{language === 'ta' ? 'தொடக்கம்:' : 'From:'} {previousThithi.startFormatted}</div>
              <div>{language === 'ta' ? 'முடிவு:' : 'To:'} {previousThithi.endFormatted}</div>
            </div>
          </div>

          {/* Card 2: Current Thithi (Active & Highlighted) */}
          <div className="p-2 sm:p-2.5 rounded-xl border-2 border-amber-500/80 dark:border-amber-400 bg-amber-500/15 dark:bg-amber-500/20 shadow-xs flex flex-col justify-between relative overflow-hidden">
            <span className="absolute -right-2 -bottom-2 text-2xl opacity-15 select-none pointer-events-none">
              ★
            </span>

            <div>
              <div className="flex items-center justify-between text-[9px] font-black text-amber-900 dark:text-amber-300 mb-0.5">
                <span className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping" />
                  <span>★ {language === 'ta' ? 'நடப்பு திதி' : 'Current Thithi'}</span>
                </span>
                <span className="px-1.5 py-0.2 rounded bg-amber-500 text-slate-950 font-black">
                  {currentActiveThithi.durationHoursText}
                </span>
              </div>
              <div className="font-black text-sm text-amber-950 dark:text-white truncate">
                {currentActiveThithi.nameTanglish}{' '}
                <span className="text-xs font-semibold text-amber-800 dark:text-amber-300">
                  ({currentActiveThithi.nameTa})
                </span>
              </div>
            </div>

            <div className="mt-2 text-[9px] font-mono text-amber-900 dark:text-amber-200 border-t border-amber-500/30 pt-1 space-y-0.5">
              <div>{language === 'ta' ? 'தொடக்கம்:' : 'From:'} {currentActiveThithi.startFormatted}</div>
              <div className="font-bold text-amber-950 dark:text-amber-300">
                {language === 'ta' ? 'முடிவு:' : 'To:'} {currentActiveThithi.endFormatted}
              </div>
            </div>
          </div>

          {/* Card 3: Next Thithi */}
          <div className="p-2 sm:p-2.5 rounded-xl border border-[#D9CFBD] dark:border-slate-800 bg-[#FAF6EF] dark:bg-slate-900/60 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-[9px] text-slate-500 dark:text-slate-400 font-bold mb-0.5">
                <span>{language === 'ta' ? 'அடுத்த திதி' : 'Next Thithi'} ▶</span>
                <span>{nextThithi.paksha === 'valarpirai' ? 'வளர்பிறை' : 'தேய்பிறை'}</span>
              </div>
              <div className="font-black text-xs text-slate-800 dark:text-slate-200 truncate">
                {nextThithi.nameTanglish}{' '}
                <span className="text-[10px] font-normal text-slate-500">
                  ({nextThithi.nameTa})
                </span>
              </div>
            </div>

            <div className="mt-2 text-[9px] font-mono text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-1 space-y-0.5">
              <div>{language === 'ta' ? 'தொடக்கம்:' : 'From:'} {nextThithi.startFormatted}</div>
              <div>{language === 'ta' ? 'முடிவு:' : 'To:'} {nextThithi.endFormatted}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
