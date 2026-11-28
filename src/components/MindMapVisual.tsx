import React from 'react';
import type { MindMapBranch } from '../types/learning';

interface MindMapVisualProps {
  centerTitle: string;
  branches: MindMapBranch[];
}

const BRANCH_COLORS = [
  { border: '#1677D2', bg: '#EFF6FF', titleBg: '#1677D2' },
  { border: '#0D9488', bg: '#F0FDFA', titleBg: '#0D9488' },
  { border: '#12345A', bg: '#F2F7FC', titleBg: '#12345A' },
  { border: '#0284C7', bg: '#F0F9FF', titleBg: '#0284C7' },
];

export const MindMapVisual: React.FC<MindMapVisualProps> = ({ centerTitle, branches }) => {
  if (!branches || branches.length === 0) {
    return (
      <div className="rounded-xl border border-[#DCE6F2] bg-[#F2F7FC] p-6 text-center text-sm text-slate-600">
        Chưa có dữ liệu sơ đồ tư duy cho bài học này.
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-[#DCE6F2] bg-white p-5 sm:p-6">
      {/* Center Root Node */}
      <div className="flex flex-col items-center">
        <div className="max-w-xl rounded-xl bg-[#12345A] px-6 py-3.5 text-center text-white shadow-sm border border-[#39A9FF]/40">
          <div className="text-xs text-[#93C5FD]">Sơ đồ tư duy trọng tâm</div>
          <div className="text-base sm:text-lg font-bold mt-0.5">{centerTitle}</div>
        </div>

        {/* Vertical connector stem */}
        <div className="h-6 w-0.5 bg-[#1677D2]/50" aria-hidden="true" />
      </div>

      {/* Horizontal distribution bar on desktop */}
      <div className="hidden md:block mx-auto w-3/4 h-0.5 bg-[#1677D2]/40 mb-0" aria-hidden="true" />

      {/* Branch Grid */}
      <div
        className={`grid gap-4 pt-0 md:pt-0 ${
          branches.length === 1
            ? 'grid-cols-1 max-w-md mx-auto'
            : branches.length === 2
            ? 'grid-cols-1 md:grid-cols-2'
            : branches.length === 3
            ? 'grid-cols-1 md:grid-cols-3'
            : 'grid-cols-1 md:grid-cols-2 xl:grid-cols-4'
        }`}
      >
        {branches.map((branch, idx) => {
          const palette = BRANCH_COLORS[idx % BRANCH_COLORS.length];
          return (
            <div key={`${branch.title}-${idx}`} className="flex flex-col items-center">
              <div
                className="hidden md:block h-5 w-0.5"
                style={{ backgroundColor: palette.border }}
                aria-hidden="true"
              />
              <div
                className="w-full h-full rounded-xl border p-4 transition-transform duration-150 hover:-translate-y-0.5"
                style={{
                  borderColor: palette.border,
                  backgroundColor: palette.bg,
                }}
              >
                <div
                  className="rounded-lg px-3 py-2 text-sm font-bold text-white mb-3"
                  style={{ backgroundColor: palette.titleBg }}
                >
                  {branch.title}
                </div>
                <ul className="space-y-2">
                  {branch.children.map((leaf, leafIdx) => (
                    <li
                      key={leafIdx}
                      className="flex items-start gap-2 rounded-lg bg-white px-3 py-2 text-sm text-[#12345A] border border-slate-200/80"
                    >
                      <span
                        className="mt-1.5 h-2 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: palette.border }}
                        aria-hidden="true"
                      />
                      <span>{leaf}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
