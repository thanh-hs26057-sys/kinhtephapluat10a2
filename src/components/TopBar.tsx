import React from 'react';
import { FileSearch, Menu } from 'lucide-react';
import type { AppModule, AppSettings } from '../types/learning';

interface TopBarProps {
  activeModule: AppModule;
  settings: AppSettings;
  onOpenMobileMenu: () => void;
  onOpenPdfModal: () => void;
  onNavigateDashboard: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  settings,
  onOpenMobileMenu,
  onOpenPdfModal,
  onNavigateDashboard,
}) => {
  return (
    <header className="relative overflow-hidden bg-gradient-to-r from-[#061A3E] via-[#0B3574] to-[#0E4FA0] text-white border-b border-[#39A9FF]/30 shadow-md no-print">
      {/* Subtle Digital Globe & Tech Wave Decorative Background */}
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="hdrGlobeGlow" cx="88%" cy="48%" r="28%">
            <stop offset="0%" stopColor="#39A9FF" stopOpacity="0.45" />
            <stop offset="60%" stopColor="#1677D2" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#061A3E" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="hdrWave" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#39A9FF" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#67E8F9" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#39A9FF" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <rect width="1440" height="120" fill="url(#hdrGlobeGlow)" />
        <path
          d="M0,104 C280,122 540,86 820,96 C1060,104 1250,74 1440,56"
          fill="none"
          stroke="url(#hdrWave)"
          strokeWidth="2"
        />
        <path
          d="M0,114 C340,95 660,115 980,92 C1180,78 1330,62 1440,42"
          fill="none"
          stroke="#67E8F9"
          strokeOpacity="0.28"
          strokeWidth="1.2"
        />
        {/* Stylized Tech Globe Wireframe on Right */}
        <g transform="translate(1270, 56)" stroke="#7DD3FC" strokeOpacity="0.35" fill="none">
          <circle r="64" strokeWidth="1.2" />
          <ellipse rx="64" ry="22" strokeWidth="0.9" />
          <ellipse rx="64" ry="44" strokeWidth="0.8" />
          <ellipse rx="24" ry="64" strokeWidth="0.9" />
          <ellipse rx="46" ry="64" strokeWidth="0.8" />
          <circle cx="-26" cy="-14" r="2.2" fill="#BAE6FD" />
          <circle cx="18" cy="-22" r="2.2" fill="#BAE6FD" />
          <circle cx="32" cy="12" r="2.2" fill="#BAE6FD" />
          <circle cx="-10" cy="24" r="2.2" fill="#BAE6FD" />
        </g>
      </svg>

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 py-3">
        {/* Left: Emblem + Brand Title */}
        <div className="flex items-center gap-3 sm:gap-4 min-w-0">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="lg:hidden p-2 rounded-lg border border-white/25 bg-white/10 text-white hover:bg-white/20 shrink-0"
            aria-label="Mở menu điều hướng"
          >
            <Menu className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={onNavigateDashboard}
            className="flex items-center gap-3 sm:gap-4 text-left focus:outline-none min-w-0"
          >
            {/* Golden Scales of Justice + Open Book + Laurel Wreath Emblem */}
            <div className="hidden xs:flex sm:flex h-14 w-16 shrink-0 items-center justify-center">
              <svg viewBox="0 0 84 68" className="h-full w-full drop-shadow" fill="none" aria-hidden="true">
                {/* Laurel Left & Right */}
                <path
                  d="M17 50 C8 40, 7 24, 17 14 M13 42 C9 35, 10 26, 15 20"
                  stroke="#FDE68A"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <path
                  d="M67 50 C76 40, 77 24, 67 14 M71 42 C75 35, 74 26, 69 20"
                  stroke="#FDE68A"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                {/* Scales Beam & Pillar */}
                <line x1="42" y1="8" x2="42" y2="44" stroke="#FCD34D" strokeWidth="2.6" strokeLinecap="round" />
                <line x1="22" y1="15" x2="62" y2="15" stroke="#FCD34D" strokeWidth="2.4" strokeLinecap="round" />
                <circle cx="42" cy="8" r="2.8" fill="#FEF08A" />
                {/* Left Pan */}
                <path d="M22 15 L15 30 M22 15 L29 30" stroke="#FDE68A" strokeWidth="1.5" />
                <path d="M13 30 Q22 36 31 30 Z" fill="#FDE68A" />
                {/* Right Pan */}
                <path d="M62 15 L55 30 M62 15 L69 30" stroke="#FDE68A" strokeWidth="1.5" />
                <path d="M53 30 Q62 36 71 30 Z" fill="#FDE68A" />
                {/* Open Glowing Book */}
                <path
                  d="M18 47 Q30 41 42 48 Q54 41 66 47 L69 57 Q54 51 42 58 Q30 51 15 57 Z"
                  fill="#E0F2FE"
                  stroke="#60A5FA"
                  strokeWidth="1.5"
                />
                <path d="M42 48 V58" stroke="#1D4ED8" strokeWidth="1.6" />
              </svg>
            </div>

            <div className="hidden sm:block h-11 w-px bg-white/30 shrink-0" aria-hidden="true" />

            <div className="min-w-0">
              <div className="text-xl sm:text-2xl lg:text-[26px] font-bold tracking-wider text-white leading-tight truncate">
                SMART LEARNING
              </div>
              <div className="text-xs sm:text-sm lg:text-base font-bold tracking-wide text-[#E0F2FE] leading-snug truncate">
                {settings.subjectName}
              </div>
            </div>
          </button>
        </div>

        {/* Right: Teacher / Author / School Info Block + PDF Quick Action */}
        <div className="flex items-center gap-4 ml-auto">
          <div className="hidden md:block h-11 w-px bg-white/30 shrink-0" aria-hidden="true" />

          <div className="text-xs sm:text-sm leading-relaxed text-[#E0F2FE]">
            <div className="truncate max-w-[340px]">
              <span className="font-bold text-white">Giáo viên hướng dẫn:</span>{' '}
              <span>{settings.teacherName}</span>
            </div>
            <div className="truncate max-w-[340px]">
              <span className="font-bold text-white">Người thực hiện:</span>{' '}
              <span className="italic text-[#BAE6FD]">{settings.authorName}</span>
            </div>
            <div className="truncate max-w-[340px]">
              <span className="font-bold text-white">Trường:</span> {settings.schoolName}
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenPdfModal}
            className="hidden xl:inline-flex items-center gap-1.5 rounded-lg border border-[#39A9FF]/50 bg-white/10 hover:bg-white/20 px-3 py-2 text-xs font-bold text-white transition-colors whitespace-nowrap shrink-0 backdrop-blur-xs"
          >
            <FileSearch className="h-4 w-4 text-[#7DD3FC]" />
            <span>Tài liệu SGK PDF</span>
          </button>
        </div>
      </div>
    </header>
  );
};
