import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Lightbulb,
  ShieldAlert,
  Sparkles,
  TrendingUp,
} from 'lucide-react';

export function RecommendationCard({ rec, isApplied, onToggleApply, onNavigateModule }) {
  const [showRuleDetails, setShowRuleDetails] = useState(false);

  const priorityStyles = {
    High: 'bg-rose-50 text-rose-700 border-rose-200',
    Medium: 'bg-amber-50 text-amber-700 border-amber-200',
    Opportunity: 'bg-blue-50 text-blue-700 border-blue-200',
  };

  const PriorityIcon =
    rec.priority === 'High' ? ShieldAlert : rec.priority === 'Medium' ? Lightbulb : TrendingUp;

  return (
    <div
      className={`rounded-2xl border p-5 transition-all duration-200 ${
        isApplied
          ? 'bg-emerald-50/40 border-emerald-200 shadow-sm'
          : 'bg-white border-slate-200/90 shadow-sm hover:shadow-md hover:border-blue-200'
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-2 flex-wrap">
          <span
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold border ${
              priorityStyles[rec.priority] || priorityStyles.Opportunity
            }`}
          >
            <PriorityIcon className="w-3.5 h-3.5" />
            {rec.priority} Priority
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700">
            <Sparkles className="w-3 h-3 text-blue-600" />
            {rec.category}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onToggleApply(rec.id)}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
            isApplied
              ? 'bg-emerald-600 text-white hover:bg-emerald-700'
              : 'bg-navy-900 text-white hover:bg-brand-600'
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          {isApplied ? 'Action Noted' : 'Mark Action Planned'}
        </button>
      </div>

      <h4 className="mt-3 text-base font-bold text-navy-900 leading-snug">{rec.title}</h4>

      <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
        <div className="rounded-xl bg-slate-50 border border-slate-100 p-3">
          <p className="font-semibold text-slate-500 uppercase tracking-wider text-[10px]">
            Observed Reason
          </p>
          <p className="mt-1 text-slate-700 leading-relaxed">{rec.reason}</p>
        </div>

        <div className="rounded-xl bg-blue-50/60 border border-blue-100 p-3">
          <p className="font-semibold text-blue-700 uppercase tracking-wider text-[10px]">
            Suggested Action
          </p>
          <p className="mt-1 text-slate-800 leading-relaxed">{rec.suggestedAction}</p>
        </div>

        <div className="rounded-xl bg-emerald-50/60 border border-emerald-100 p-3">
          <p className="font-semibold text-emerald-700 uppercase tracking-wider text-[10px]">
            Expected Benefit (Illustrative)
          </p>
          <p className="mt-1 text-slate-800 leading-relaxed">{rec.expectedBenefit}</p>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
        <button
          type="button"
          onClick={() => setShowRuleDetails((v) => !v)}
          className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-navy-900"
        >
          {showRuleDetails ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          Rule logic: <code className="text-[11px] bg-slate-100 px-1.5 py-0.5 rounded">{rec.ruleId}</code>
        </button>

        {onNavigateModule && rec.ruleId === 'RULE_BHASHATRUST_CONFIDENCE_GAP' && (
          <button
            type="button"
            onClick={() => onNavigateModule('bhashatrust')}
            className="text-xs font-semibold text-blue-600 hover:text-blue-800"
          >
            Open BhashaTrust Demo →
          </button>
        )}
        {onNavigateModule && rec.ruleId === 'RULE_REPEAT_RETENTION_LIFT' && (
          <button
            type="button"
            onClick={() => onNavigateModule('moneyhabit')}
            className="text-xs font-semibold text-blue-600 hover:text-blue-800"
          >
            View MoneyHabit Retention →
          </button>
        )}
      </div>

      {showRuleDetails && (
        <p className="mt-2 text-xs text-slate-600 bg-slate-50 rounded-lg px-3 py-2 border border-slate-200/70">
          {rec.ruleExplanation}
        </p>
      )}
    </div>
  );
}
