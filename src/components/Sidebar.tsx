import React from 'react';
import {
  BarChart3,
  BookOpen,
  Bot,
  CheckSquare,
  ClipboardCheck,
  Database,
  FileText,
  Home,
  Scale,
  Settings,
  X,
} from 'lucide-react';
import type { AppModule } from '../types/learning';

interface SidebarProps {
  activeModule: AppModule;
  onSelectModule: (mod: AppModule) => void;
  studentName: string;
  schoolName: string;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const PRIMARY_ITEMS: Array<{
  id: AppModule;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'dashboard', label: 'Trang chủ', icon: Home },
  { id: 'library', label: 'Thư viện bài học', icon: BookOpen },
  { id: 'summary', label: 'Tóm tắt kiến thức', icon: FileText },
  { id: 'quiz', label: 'Ôn tập trắc nghiệm', icon: CheckSquare },
  { id: 'exam', label: 'Kiểm tra thử', icon: ClipboardCheck },
  { id: 'cases', label: 'Thực hành tình huống', icon: Scale },
  { id: 'results', label: 'Kết quả học tập', icon: BarChart3 },
  { id: 'assistant', label: 'Trợ lý AI học tập', icon: Bot },
];

const SECONDARY_ITEMS: Array<{
  id: AppModule;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'bank', label: 'Ngân hàng câu hỏi', icon: Database },
  { id: 'settings', label: 'Cài đặt', icon: Settings },
];

export const Sidebar: React.FC<SidebarProps> = ({
  activeModule,
  onSelectModule,
  studentName,
  schoolName,
  mobileOpen,
  onCloseMobile,
}) => {
  const renderNavButton = (item: {
    id: AppModule;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }) => {
    const Icon = item.icon;
    const isActive = activeModule === item.id;
    return (
      <button
        key={item.id}
        type="button"
        onClick={() => {
          onSelectModule(item.id);
          onCloseMobile();
        }}
        className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-[15px] transition-all duration-150 text-left ${
          isActive
            ? 'bg-gradient-to-r from-[#1A88F0] to-[#0E59B8] text-white font-bold shadow-[0_4px_14px_rgba(26,136,240,0.45)] border border-[#60B8FF]/45'
            : 'text-[#E2EEFF] hover:bg-white/10 hover:text-white font-normal'
        }`}
      >
        <Icon className={`h-4 w-4 shrink-0 ${isActive ? 'text-white' : 'text-[#7CC4FF]'}`} />
        <span className="truncate whitespace-nowrap">{item.label}</span>
      </button>
    );
  };

  const navContent = (
    <div className="relative flex h-full flex-col bg-gradient-to-b from-[#092554] via-[#0B306A] to-[#07204A] text-white select-none overflow-hidden">
      {/* Greeting Header matching mockup */}
      <div className="flex items-center justify-between px-4 py-3.5 border-b border-white/15">
        <button
          type="button"
          onClick={() => {
            onSelectModule('dashboard');
            onCloseMobile();
          }}
          className="flex items-center gap-2.5 text-left focus:outline-none min-w-0"
        >
          <Home className="h-5 w-5 text-[#7CC4FF] shrink-0" />
          <span className="text-[15px] font-bold text-white truncate">
            Xin chào, {studentName ? studentName : 'Học sinh'}!
          </span>
        </button>

        <button
          type="button"
          onClick={onCloseMobile}
          className="lg:hidden p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 shrink-0"
          aria-label="Đóng menu"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Main Navigation List */}
      <nav className="relative z-10 flex-1 overflow-y-auto px-3 py-3 space-y-1" aria-label="Menu chính">
        {PRIMARY_ITEMS.map(renderNavButton)}

        <div className="my-2.5 border-t border-white/15" />

        {SECONDARY_ITEMS.map(renderNavButton)}
      </nav>

      {/* Decorative Stacked Books + Golden Scales Illustration at bottom (matching mockup) */}
      <div className="relative px-4 pt-2 pb-4 border-t border-white/10 bg-gradient-to-t from-[#051838] to-transparent">
        <div className="flex items-end justify-between gap-2">
          <svg viewBox="0 0 130 76" className="h-16 w-28 shrink-0" fill="none" aria-hidden="true">
            <ellipse cx="65" cy="68" rx="58" ry="6" fill="#38BDF8" fillOpacity="0.22" />
            {/* Book Stack */}
            <rect x="12" y="54" width="54" height="10" rx="2.5" fill="#1D4ED8" stroke="#60A5FA" strokeWidth="1" />
            <rect x="16" y="43" width="48" height="10" rx="2.5" fill="#0EA5E9" stroke="#BAE6FD" strokeWidth="1" />
            <rect x="20" y="32" width="42" height="10" rx="2.5" fill="#2563EB" stroke="#93C5FD" strokeWidth="1" />
            <line x1="25" y1="37" x2="56" y2="37" stroke="#E0F2FE" strokeWidth="1.2" />
            <line x1="21" y1="48" x2="58" y2="48" stroke="#E0F2FE" strokeWidth="1.2" />
            {/* Golden Scales */}
            <line x1="94" y1="12" x2="94" y2="62" stroke="#FBBF24" strokeWidth="2.8" strokeLinecap="round" />
            <rect x="81" y="61" width="26" height="5" rx="2" fill="#F59E0B" />
            <line x1="72" y1="20" x2="116" y2="20" stroke="#FCD34D" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="94" cy="12" r="3" fill="#FEF08A" />
            <path d="M72 20 L65 38 M72 20 L79 38" stroke="#FDE68A" strokeWidth="1.3" />
            <path d="M63 38 Q72 45 81 38 Z" fill="#FBBF24" />
            <path d="M116 20 L109 38 M116 20 L123 38" stroke="#FDE68A" strokeWidth="1.3" />
            <path d="M107 38 Q116 45 125 38 Z" fill="#FBBF24" />
          </svg>

          <div className="text-right min-w-0">
            <div className="text-[11px] text-[#93C5FD]">Đơn vị</div>
            <div className="text-xs font-bold text-white leading-tight truncate">{schoolName}</div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-[calc(100vh-88px)] min-h-[580px] z-20 no-print">
        {navContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex no-print">
          <div
            className="fixed inset-0 bg-[#061A3E]/70 backdrop-blur-[1px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative w-72 max-w-[82vw] h-full shadow-xl z-10">
            {navContent}
          </aside>
        </div>
      )}
    </>
  );
};
