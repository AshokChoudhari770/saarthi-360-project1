import React from 'react';

export function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trendLabel,
  trendTone = 'neutral', // 'positive' | 'negative' | 'warning' | 'neutral'
  accent = 'blue', // 'blue' | 'navy' | 'emerald' | 'amber' | 'rose'
  onClick,
}) {
  const iconBgMap = {
    blue: 'bg-blue-50 text-blue-600 border-blue-100',
    navy: 'bg-slate-100 text-navy-900 border-slate-200',
    emerald: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    amber: 'bg-amber-50 text-amber-600 border-amber-100',
    rose: 'bg-rose-50 text-rose-600 border-rose-100',
  };

  const trendToneMap = {
    positive: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    negative: 'bg-rose-50 text-rose-700 border-rose-200',
    warning: 'bg-amber-50 text-amber-700 border-amber-200',
    neutral: 'bg-slate-100 text-slate-600 border-slate-200',
  };

  const Tag = onClick ? 'button' : 'div';

  return (
    <Tag
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      className={`w-full text-left bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm transition-all duration-200 ${
        onClick ? 'hover:border-blue-300 hover:shadow-md cursor-pointer' : 'hover:shadow-md'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 truncate">
            {title}
          </p>
          <p className="mt-2 text-2xl font-bold text-navy-900 tabular-nums tracking-tight">
            {value}
          </p>
        </div>
        {Icon && (
          <div className={`p-2.5 rounded-xl border shrink-0 ${iconBgMap[accent] || iconBgMap.blue}`}>
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>
      {(subtitle || trendLabel) && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          {subtitle && <p className="text-xs text-slate-500">{subtitle}</p>}
          {trendLabel && (
            <span
              className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold border ${
                trendToneMap[trendTone] || trendToneMap.neutral
              }`}
            >
              {trendLabel}
            </span>
          )}
        </div>
      )}
    </Tag>
  );
}
