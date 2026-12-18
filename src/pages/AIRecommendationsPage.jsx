import React, { useState } from 'react';
import { Sparkles, Filter, CheckCircle2, Info } from 'lucide-react';
import { useSaarthi } from '../context/SaarthiContext';
import { generateRuleBasedRecommendations } from '../utils/analyticsEngine';
import { RecommendationCard } from '../components/RecommendationCard';

export function AIRecommendationsPage() {
  const { state, toggleRecommendationApplied, setActivePage } = useSaarthi();
  const [priorityFilter, setPriorityFilter] = useState('ALL');

  const recommendations = generateRuleBasedRecommendations(state, state.selectedMerchantId, '30d');
  const visible = recommendations.filter(
    (r) => priorityFilter === 'ALL' || r.priority === priorityFilter
  );

  const appliedCount = recommendations.filter((r) =>
    state.appliedRecommendationIds.includes(r.id)
  ).length;

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-2xl bg-navy-900 text-white flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5 text-sky-300" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-navy-900 font-display">
                AI Payment Mix Optimizer &amp; Rule Recommendations
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Deterministic rule-based recommendations computed from live simulated transactions ({appliedCount}/{recommendations.length} marked planned).
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <Filter className="w-4 h-4 text-slate-400" />
            {['ALL', 'High', 'Medium', 'Opportunity'].map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPriorityFilter(p)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                  priorityFilter === p
                    ? 'bg-navy-900 text-white border-navy-900'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-blue-300'
                }`}
              >
                {p === 'ALL' ? 'All Priorities' : p}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 p-3.5 rounded-xl bg-blue-50/70 border border-blue-200 flex items-start gap-2.5 text-xs text-slate-700">
          <Info className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
          <span>
            <strong>Transparency Note:</strong> Saarthi 360 uses explicit, auditable rule thresholds (not a black-box trained ML model) on simulated merchant &amp; customer data. Cost figures use your configurable illustrative assumptions in Settings.
          </span>
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-sm text-slate-500">
          <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
          No recommendations match the selected priority filter.
        </div>
      ) : (
        <div className="space-y-4">
          {visible.map((rec) => (
            <RecommendationCard
              key={rec.id}
              rec={rec}
              isApplied={state.appliedRecommendationIds.includes(rec.id)}
              onToggleApply={toggleRecommendationApplied}
              onNavigateModule={setActivePage}
            />
          ))}
        </div>
      )}
    </div>
  );
}
