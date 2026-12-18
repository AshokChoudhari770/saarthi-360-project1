import React from 'react';
import {
  Cpu,
  Store,
  Languages,
  Wallet,
  AlertTriangle,
  TrendingUp,
  Info,
  ArrowRight,
  Users,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { useSaarthi } from '../context/SaarthiContext';
import {
  computeCrossModuleIntelligence,
  computeMerchantScore,
  computeMetrics,
  formatINR,
} from '../utils/analyticsEngine';
import { StatCard } from '../components/StatCard';
import { RecommendationCard } from '../components/RecommendationCard';

export function SaarthiIntelligencePage() {
  const { state, setActivePage, toggleRecommendationApplied } = useSaarthi();
  const intel = computeCrossModuleIntelligence(state);

  const merchantComparisonData = state.merchants.map((m) => {
    const mTxns = state.transactions.filter((t) => t.merchantId === m.id);
    const mMetrics = computeMetrics(mTxns, state.feeAssumptions);
    const mScore = computeMerchantScore(m, mTxns, state.customers);
    return {
      name: m.name.split(' ')[0],
      successRate: Math.round(mMetrics.successRate),
      score: mScore.score,
      repeatPct: mScore.repeatPct,
    };
  });

  const learningProgressData = [
    {
      group: 'Hindi-First',
      avgConfidence: Math.round(
        state.customers
          .filter((c) => c.preferredLanguage === 'hi')
          .reduce((s, c, _, arr) => s + c.confidenceLevel / arr.length, 0)
      ),
    },
    {
      group: 'English-First',
      avgConfidence: Math.round(
        state.customers
          .filter((c) => c.preferredLanguage === 'en')
          .reduce((s, c, _, arr) => s + c.confidenceLevel / arr.length, 0)
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-2xl bg-navy-900 text-white p-6 shadow-lg">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-sky-300 text-xs font-bold border border-white/15">
              <Cpu className="w-4 h-4" />
              Module 4 • Saarthi Intelligence (360° Rule-Based Hub)
            </div>
            <h2 className="mt-2.5 text-2xl font-extrabold font-display">
              Connected Merchant, Trust &amp; Habit Intelligence
            </h2>
            <p className="mt-1 text-sm text-slate-300 max-w-2xl">
              Synthesizes live signals across <strong className="text-white">MerchantOS</strong>,{' '}
              <strong className="text-white">BhashaTrust</strong>, and{' '}
              <strong className="text-white">MoneyHabit</strong> using deterministic, explainable rules on simulated data.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActivePage('merchantos')}
              className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold flex items-center gap-1.5"
            >
              <Store className="w-3.5 h-3.5 text-sky-300" /> MerchantOS
            </button>
            <button
              type="button"
              onClick={() => setActivePage('bhashatrust')}
              className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold flex items-center gap-1.5"
            >
              <Languages className="w-3.5 h-3.5 text-sky-300" /> BhashaTrust
            </button>
            <button
              type="button"
              onClick={() => setActivePage('moneyhabit')}
              className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold flex items-center gap-1.5"
            >
              <Wallet className="w-3.5 h-3.5 text-emerald-300" /> MoneyHabit
            </button>
          </div>
        </div>
      </div>

      {/* Explicit Transparency Disclaimer */}
      <div className="rounded-2xl bg-blue-50/70 border border-blue-200 p-4 flex items-start gap-3 text-xs text-slate-700">
        <Info className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
        <div>
          <strong className="text-navy-900">Rule-Based Engine Disclosure:</strong> Saarthi Intelligence does not use a trained machine-learning model or live banking feeds. Every insight is computed deterministically from your simulated transactions, customer language preferences, and weekly budget inputs using transparent threshold rules.
        </div>
      </div>

      {/* Cross-Module KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Merchant Payment Health"
          value={`${intel.allMetrics.successRate.toFixed(1)}%`}
          subtitle={`${intel.allMetrics.failedCount} failures across ${intel.allMetrics.totalCount} txns`}
          icon={TrendingUp}
          accent="blue"
          onClick={() => setActivePage('merchantos')}
        />
        <StatCard
          title="BhashaTrust Confidence"
          value={`${intel.avgConfidence}%`}
          subtitle={`${intel.hindiShare}% Hindi-first users • ${state.bhashaTrust.completedSimulatedPayments} guided runs`}
          icon={Languages}
          accent="navy"
          onClick={() => setActivePage('bhashatrust')}
        />
        <StatCard
          title="Weekly Customer Activity"
          value={formatINR(intel.weeklyMetrics.successValue)}
          subtitle={`${intel.weeklyMetrics.successCount} settled txns in last 7 days`}
          icon={Users}
          accent="emerald"
          onClick={() => setActivePage('moneyhabit')}
        />
        <StatCard
          title="MoneyHabit Savings Pool"
          value={formatINR(intel.totalSaved)}
          subtitle={`Goal target: ${formatINR(intel.totalGoalTarget)}`}
          icon={Wallet}
          accent="amber"
          onClick={() => setActivePage('moneyhabit')}
        />
      </div>

      {/* Module Interconnection Flow Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-600">
              1. MerchantOS Signal
            </span>
            <Store className="w-4 h-4 text-brand-600" />
          </div>
          <h3 className="text-sm font-bold text-navy-900">Payment Failure &amp; Mix Patterns</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Top failure cause:{' '}
            <strong className="text-navy-900">
              {intel.allMetrics.failureReasons[0]?.reason || 'None'}
            </strong>
            . Non-zero illustrative fee rails contribute{' '}
            {formatINR(Math.round(intel.allMetrics.totalEstimatedCost))} in estimated handling cost.
          </p>
          <button
            type="button"
            onClick={() => setActivePage('analytics')}
            className="inline-flex items-center gap-1 text-xs font-bold text-brand-600 hover:underline pt-1"
          >
            Inspect Failure Analytics <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              2. BhashaTrust Signal
            </span>
            <Languages className="w-4 h-4 text-indigo-600" />
          </div>
          <h3 className="text-sm font-bold text-navy-900">Digital Learning Progress</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            {state.customers.filter((c) => c.confidenceLevel < 75).length} demo customers still show &lt;75% confidence. Guided Hindi QR walkthroughs directly feed live transactions into MerchantOS.
          </p>
          <button
            type="button"
            onClick={() => setActivePage('bhashatrust')}
            className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:underline pt-1"
          >
            Launch Hindi Guided Demo <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">
              3. MoneyHabit Signal
            </span>
            <Wallet className="w-4 h-4 text-emerald-600" />
          </div>
          <h3 className="text-sm font-bold text-navy-900">Weekly Engagement &amp; Retention</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Active profile <strong className="text-navy-900">{intel.activeCustomer.name}</strong> spent{' '}
            {formatINR(intel.customerWeeklySpend)} this week and has{' '}
            {state.moneyHabit.billReminders.filter((b) => !b.paid).length} upcoming bill reminders driving repeat digital visits.
          </p>
          <button
            type="button"
            onClick={() => setActivePage('moneyhabit')}
            className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 hover:underline pt-1"
          >
            Open Weekly Check-in <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm">
          <h3 className="text-base font-bold text-navy-900">
            Merchant Health &amp; Retention Comparison
          </h3>
          <p className="text-xs text-slate-500 mb-4">
            Success rate, MerchantOS score &amp; repeat customer ratio across all 3 demo shops
          </p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={merchantComparisonData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} tickFormatter={(v) => `${v}%`} />
                <Tooltip />
                <Legend />
                <Bar dataKey="successRate" name="Success Rate %" fill="#2563EB" radius={[5, 5, 0, 0]} />
                <Bar dataKey="score" name="Merchant Score" fill="#0B1F3A" radius={[5, 5, 0, 0]} />
                <Bar dataKey="repeatPct" name="Repeat Share %" fill="#10B981" radius={[5, 5, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm">
          <h3 className="text-base font-bold text-navy-900">
            BhashaTrust Digital Confidence by Language Segment
          </h3>
          <p className="text-xs text-slate-500 mb-4">
            Average simulated digital payment confidence (%) before &amp; after guided onboarding
          </p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={learningProgressData} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis type="number" domain={[0, 100]} tickFormatter={(v) => `${v}%`} />
                <YAxis type="category" dataKey="group" tick={{ fontSize: 12 }} width={95} />
                <Tooltip formatter={(val) => `${val}%`} />
                <Bar dataKey="avgConfidence" name="Avg Confidence %" fill="#0EA5E9" radius={[0, 8, 8, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Unified Rule-Based Actionable Recommendations */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-navy-900 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-500" />
              Cross-Module Rule-Based Recommendations ({intel.recommendations.length})
            </h3>
            <p className="text-xs text-slate-500">
              Actions automatically prioritize merchant acceptance fixes, cost mix, and BhashaTrust/MoneyHabit engagement.
            </p>
          </div>
        </div>

        {intel.recommendations.map((rec) => (
          <RecommendationCard
            key={rec.id}
            rec={rec}
            isApplied={state.appliedRecommendationIds.includes(rec.id)}
            onToggleApply={toggleRecommendationApplied}
            onNavigateModule={setActivePage}
          />
        ))}
      </div>
    </div>
  );
}
