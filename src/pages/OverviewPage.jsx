import React, { useState } from 'react';
import {
  Store,
  ArrowLeftRight,
  IndianRupee,
  CheckCircle2,
  XCircle,
  TrendingUp,
  Sparkles,
  ArrowRight,
  Languages,
  Wallet,
  Cpu,
} from 'lucide-react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts';
import { useSaarthi } from '../context/SaarthiContext';
import { MODE_COLORS } from '../data/demoData';
import {
  buildTrendSeries,
  computeMetrics,
  filterTransactions,
  formatDateTime,
  formatINR,
  generateRuleBasedRecommendations,
} from '../utils/analyticsEngine';
import { StatCard } from '../components/StatCard';

export function OverviewPage() {
  const { state, setActivePage, setSelectedMerchantId } = useSaarthi();
  const [dateRange, setDateRange] = useState('30d');

  const scopedTxns = filterTransactions(state.transactions, {
    merchantId: state.selectedMerchantId,
    dateRange,
  });
  const metrics = computeMetrics(scopedTxns, state.feeAssumptions);
  const trendData = buildTrendSeries(scopedTxns, dateRange === '1d' ? '1d' : dateRange === '7d' ? '7d' : '30d');
  const recommendations = generateRuleBasedRecommendations(state, state.selectedMerchantId, dateRange);

  const pieData = metrics.byMode
    .filter((m) => m.count > 0)
    .map((m) => ({
      name: m.mode,
      value: m.volume > 0 ? m.volume : m.attemptedVolume,
      count: m.count,
      share: m.shareCountPct,
    }));

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-navy-900 via-navy-800 to-brand-700 text-white p-6 shadow-lg">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-sky-200 text-xs font-semibold border border-white/15">
              <Sparkles className="w-3.5 h-3.5" />
              Problem Statement 1: Payments — Win Acceptance &amp; Engagement (Simulated Sandbox)
            </div>
            <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold font-display tracking-tight">
              Smarter Payments. Stronger Merchant Relationships.
            </h2>
            <p className="mt-2 text-sm text-slate-200 leading-relaxed">
              <strong className="text-white">SAARTHI 360</strong> leads with{' '}
              <strong className="text-white">MerchantOS</strong> as the primary merchant growth &amp; payment mix engine,
              supported by <strong className="text-white">BhashaTrust</strong> for Tier 3/4 digital onboarding and{' '}
              <strong className="text-white">MoneyHabit</strong> for weekly customer engagement.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setActivePage('merchantos')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-navy-900 font-bold text-xs sm:text-sm hover:bg-sky-50 transition-colors shadow-md"
            >
              Launch MerchantOS (Primary)
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setActivePage('bhashatrust')}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-blue-500/30 hover:bg-blue-500/40 text-white border border-white/20 font-semibold text-xs sm:text-sm transition-colors"
            >
              <Languages className="w-4 h-4" />
              BhashaTrust Demo
            </button>
          </div>
        </div>
      </div>

      {/* Problem Statement 1: Three Challenges Section */}
      <section aria-labelledby="three-challenges-heading" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 id="three-challenges-heading" className="text-lg font-extrabold text-navy-900 font-display">
              How Saarthi 360 Solves Paytm&apos;s Three Challenges
            </h3>
            <p className="text-xs text-slate-500">
              Aligned to Problem Statement 1 (Payments – Win Acceptance and Engagement) using connected simulated data • Independent hackathon prototype
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Card 1: Primary Feature — MerchantOS */}
          <div className="relative rounded-2xl border-2 border-brand-500 bg-white p-5 shadow-md flex flex-col justify-between hover:shadow-lg transition-shadow">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-brand-600 text-white text-[11px] font-bold">
                  Challenge 1 • Primary Module
                </span>
                <div className="p-2 rounded-xl bg-blue-50 text-brand-600">
                  <Store className="w-4 h-4" />
                </div>
              </div>
              <h4 className="mt-3 text-base font-extrabold text-navy-900">
                1. Win the Merchant&apos;s Payment Mix
              </h4>
              <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                <strong>MerchantOS</strong> helps capture and retain merchant payment flows with real-time payment analytics, rule-based payment mix optimization, failure diagnostics, and retention recommendations.
              </p>
              <div className="mt-3 p-2.5 rounded-xl bg-blue-50/70 border border-blue-100 text-[11px] text-navy-900 font-semibold flex items-center justify-between">
                <span>Live Sandbox Acceptance</span>
                <span className="text-brand-700 tabular-nums">
                  {metrics.successRate.toFixed(1)}% ({metrics.totalCount} txns)
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setActivePage('merchantos')}
              className="mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-navy-900 hover:bg-brand-600 text-white text-xs font-bold transition-colors"
            >
              Explore MerchantOS Demo
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Card 2: Supporting Module — BhashaTrust */}
          <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm flex flex-col justify-between hover:border-blue-300 hover:shadow-md transition-all">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-sky-50 text-sky-800 border border-sky-200 text-[11px] font-bold">
                  Challenge 2 • Supporting Module
                </span>
                <div className="p-2 rounded-xl bg-sky-50 text-sky-600">
                  <Languages className="w-4 h-4" />
                </div>
              </div>
              <h4 className="mt-3 text-base font-extrabold text-navy-900">
                2. The Next 100 Million Indians Online
              </h4>
              <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                <strong>BhashaTrust</strong> empowers first-time digital users in Tier 3 &amp; Tier 4 towns through Hindi and regional-language guidance, simple payment education, voice assistance, and safe QR practice.
              </p>
              <div className="mt-3 p-2.5 rounded-xl bg-slate-50 border border-slate-200/70 text-[11px] text-slate-700 font-semibold flex items-center justify-between">
                <span>Hindi-First Users in Demo</span>
                <span className="text-navy-900 tabular-nums">
                  {state.customers.filter((c) => c.preferredLanguage === 'hi').length} of {state.customers.length} customers
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setActivePage('bhashatrust')}
              className="mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 hover:border-brand-500 hover:bg-blue-50/50 text-navy-900 text-xs font-bold transition-colors"
            >
              Open BhashaTrust Guide
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Card 3: Supporting Module — MoneyHabit */}
          <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm flex flex-col justify-between hover:border-emerald-300 hover:shadow-md transition-all">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] font-bold">
                  Challenge 3 • Supporting Module
                </span>
                <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600">
                  <Wallet className="w-4 h-4" />
                </div>
              </div>
              <h4 className="mt-3 text-base font-extrabold text-navy-900">
                3. A Reason to Open Paytm Every Week
              </h4>
              <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                <strong>MoneyHabit</strong> drives weekly customer engagement with spending summaries, bill reminders, savings goals, financial literacy, and responsible discovery of financial services.
              </p>
              <div className="mt-3 p-2.5 rounded-xl bg-slate-50 border border-slate-200/70 text-[11px] text-slate-700 font-semibold flex items-center justify-between">
                <span>Active Savings Goals &amp; Bills</span>
                <span className="text-emerald-700 tabular-nums">
                  {state.moneyHabit.savingsGoals.length} goals • {state.moneyHabit.billReminders.filter((b) => !b.paid).length} due
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setActivePage('moneyhabit')}
              className="mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 hover:border-emerald-500 hover:bg-emerald-50/50 text-navy-900 text-xs font-bold transition-colors"
            >
              Open Weekly Check-in
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white rounded-2xl border border-slate-200/80 px-4 py-3 shadow-sm">
        <div className="flex items-center gap-2 text-xs text-slate-600">
          <span className="font-semibold text-navy-900">Scope:</span>
          <span>
            {state.selectedMerchantId === 'all'
              ? `All ${state.merchants.length} Simulated Merchants`
              : state.merchants.find((m) => m.id === state.selectedMerchantId)?.name}
          </span>
          <span className="text-slate-300">•</span>
          <span>Simulated demo metrics</span>
        </div>

        <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl">
          {[
            { id: '1d', label: 'Today' },
            { id: '7d', label: 'Weekly (7D)' },
            { id: '30d', label: 'Monthly (30D)' },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setDateRange(opt.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                dateRange === opt.id
                  ? 'bg-white text-navy-900 shadow-sm'
                  : 'text-slate-600 hover:text-navy-900'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* 6 Primary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatCard
          title="Total Merchants"
          value={state.selectedMerchantId === 'all' ? state.merchants.length : 1}
          subtitle={`${state.customers.length} demo customers`}
          icon={Store}
          accent="navy"
          onClick={() => setActivePage('merchantos')}
        />
        <StatCard
          title="Total Transactions"
          value={metrics.totalCount}
          subtitle={`Avg ticket ${formatINR(metrics.avgTicket)}`}
          icon={ArrowLeftRight}
          accent="blue"
          onClick={() => setActivePage('analytics')}
        />
        <StatCard
          title="Transaction Value"
          value={formatINR(metrics.successValue)}
          subtitle="Successful volume (demo)"
          icon={IndianRupee}
          accent="blue"
        />
        <StatCard
          title="Successful Payments"
          value={metrics.successCount}
          subtitle="Settled in sandbox"
          icon={CheckCircle2}
          accent="emerald"
          trendLabel="Verified"
          trendTone="positive"
        />
        <StatCard
          title="Failed Payments"
          value={metrics.failedCount}
          subtitle={`${formatINR(metrics.failedValue)} dropped`}
          icon={XCircle}
          accent="rose"
          trendLabel={metrics.failedCount > 0 ? 'Needs attention' : 'Zero drops'}
          trendTone={metrics.failedCount > 0 ? 'negative' : 'positive'}
          onClick={() => setActivePage('analytics')}
        />
        <StatCard
          title="Success Rate"
          value={`${metrics.successRate.toFixed(1)}%`}
          subtitle="Acceptance ratio"
          icon={TrendingUp}
          accent={metrics.successRate >= 85 ? 'emerald' : 'amber'}
          trendLabel={metrics.successRate >= 85 ? 'Healthy' : 'Improvable'}
          trendTone={metrics.successRate >= 85 ? 'positive' : 'warning'}
        />
      </div>

      {/* Charts Row: Weekly Trend & Payment Mode Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div>
              <h3 className="text-base font-bold text-navy-900">
                Transaction Trend ({dateRange === '1d' ? 'Today by Hour' : dateRange === '7d' ? 'Weekly' : 'Monthly'})
              </h3>
              <p className="text-xs text-slate-500">
                Simulated successful vs. failed payment volume (₹)
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActivePage('analytics')}
              className="text-xs font-semibold text-brand-600 hover:text-brand-700"
            >
              Deep-Dive Analytics →
            </button>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="successGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="failedGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#EF4444" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#EF4444" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="label" tick={{ fontSize: 12, fill: '#64748B' }} />
                <YAxis tick={{ fontSize: 12, fill: '#64748B' }} tickFormatter={(v) => `₹${v}`} />
                <Tooltip
                  formatter={(value, name) => [
                    formatINR(value),
                    name === 'successVolume' ? 'Successful Volume' : 'Failed Volume',
                  ]}
                  contentStyle={{ borderRadius: '12px', borderColor: '#E2E8F0', fontSize: '12px' }}
                />
                <Area
                  type="monotone"
                  dataKey="successVolume"
                  stroke="#2563EB"
                  strokeWidth={2.5}
                  fill="url(#successGrad)"
                />
                <Area
                  type="monotone"
                  dataKey="failedVolume"
                  stroke="#EF4444"
                  strokeWidth={2}
                  fill="url(#failedGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Mode Distribution Pie */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm flex flex-col">
          <div>
            <h3 className="text-base font-bold text-navy-900">Payment Mode Distribution</h3>
            <p className="text-xs text-slate-500">Volume share across supported payment rails</p>
          </div>

          <div className="h-56 w-full mt-2">
            {pieData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={52}
                    outerRadius={82}
                    paddingAngle={3}
                  >
                    {pieData.map((entry) => (
                      <Cell key={entry.name} fill={MODE_COLORS[entry.name] || '#64748B'} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(val, name, item) => [
                      `${formatINR(val)} (${item.payload.count} txns)`,
                      name,
                    ]}
                    contentStyle={{ borderRadius: '12px', borderColor: '#E2E8F0', fontSize: '12px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-xs text-slate-400">
                No transactions in selected filter
              </div>
            )}
          </div>

          <div className="mt-2 space-y-2">
            {metrics.byMode.map((m) => (
              <div key={m.mode} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: MODE_COLORS[m.mode] }}
                  />
                  <span className="font-medium text-slate-700">{m.mode}</span>
                </div>
                <div className="flex items-center gap-3 tabular-nums">
                  <span className="text-slate-500">{m.shareCountPct.toFixed(0)}% txns</span>
                  <span className="font-semibold text-navy-900">{formatINR(m.volume)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI Insights Preview + Merchant Quick Cards + Connected Ecosystem */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Rule-Based Merchant Insights */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-blue-50 text-brand-600">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base font-bold text-navy-900">
                  AI-Generated Merchant Insights (Rule Engine)
                </h3>
                <p className="text-xs text-slate-500">
                  Actionable triggers computed live from simulated transactions
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setActivePage('recommendations')}
              className="text-xs font-semibold text-brand-600 hover:text-brand-700"
            >
              View All ({recommendations.length}) →
            </button>
          </div>

          <div className="space-y-3">
            {recommendations.slice(0, 3).map((rec) => (
              <div
                key={rec.id}
                className="p-4 rounded-xl border border-slate-200/80 bg-slate-50/70 hover:bg-blue-50/40 hover:border-blue-200 transition-colors"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-navy-900">{rec.title}</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      rec.priority === 'High'
                        ? 'bg-rose-100 text-rose-700'
                        : rec.priority === 'Medium'
                        ? 'bg-amber-100 text-amber-700'
                        : 'bg-blue-100 text-blue-700'
                    }`}
                  >
                    {rec.priority}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-600">{rec.reason}</p>
                <p className="mt-1.5 text-xs font-medium text-brand-700">
                  Action: {rec.suggestedAction}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Connected Modules & Merchants Quick Panel */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm">
            <h3 className="text-sm font-bold text-navy-900 mb-3">Demo Merchants Snapshot</h3>
            <div className="space-y-2.5">
              {state.merchants.map((m) => {
                const mTxns = state.transactions.filter((t) => t.merchantId === m.id);
                const mMetrics = computeMetrics(mTxns, state.feeAssumptions);
                const isSelected = state.selectedMerchantId === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      setSelectedMerchantId(m.id);
                      setActivePage('merchantos');
                    }}
                    className={`w-full text-left p-3 rounded-xl border transition-all ${
                      isSelected
                        ? 'border-brand-500 bg-blue-50/50'
                        : 'border-slate-200 hover:border-blue-300 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-navy-900">{m.name}</span>
                      <span className="text-xs font-bold text-brand-600 tabular-nums">
                        {formatINR(mMetrics.successValue)}
                      </span>
                    </div>
                    <div className="mt-1 flex items-center justify-between text-[11px] text-slate-500">
                      <span>{m.city} • {m.category}</span>
                      <span>{mMetrics.successRate.toFixed(0)}% success</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-navy-900 text-white rounded-2xl p-5 shadow-sm space-y-3">
            <h3 className="text-sm font-bold flex items-center gap-2">
              <Cpu className="w-4 h-4 text-sky-300" />
              Explore Connected Modules
            </h3>
            <div className="grid grid-cols-1 gap-2">
              <button
                type="button"
                onClick={() => setActivePage('bhashatrust')}
                className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold"
              >
                <span className="flex items-center gap-2">
                  <Languages className="w-4 h-4 text-sky-300" />
                  BhashaTrust (Hindi QR Demo)
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setActivePage('moneyhabit')}
                className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold"
              >
                <span className="flex items-center gap-2">
                  <Wallet className="w-4 h-4 text-emerald-300" />
                  MoneyHabit Check-in
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Latest Simulated Transactions Strip */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-bold text-navy-900">Recent Simulated Transactions</h3>
          <button
            type="button"
            onClick={() => setActivePage('merchantos')}
            className="text-xs font-semibold text-brand-600 hover:underline"
          >
            Open Full History in MerchantOS →
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 uppercase text-[10px] tracking-wider">
                <th className="py-2.5 pr-4">Txn ID</th>
                <th className="py-2.5 pr-4">Merchant</th>
                <th className="py-2.5 pr-4">Customer</th>
                <th className="py-2.5 pr-4">Mode</th>
                <th className="py-2.5 pr-4">Amount</th>
                <th className="py-2.5 pr-4">Status</th>
                <th className="py-2.5">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {scopedTxns.slice(0, 6).map((tx) => {
                const mName = state.merchants.find((m) => m.id === tx.merchantId)?.name || tx.merchantId;
                return (
                  <tr key={tx.id} className="hover:bg-slate-50/80">
                    <td className="py-2.5 pr-4 font-semibold text-navy-900">{tx.id}</td>
                    <td className="py-2.5 pr-4 text-slate-700">{mName}</td>
                    <td className="py-2.5 pr-4 text-slate-700">{tx.customerName}</td>
                    <td className="py-2.5 pr-4">
                      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-slate-100 font-medium text-slate-700">
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: MODE_COLORS[tx.mode] }}
                        />
                        {tx.mode}
                      </span>
                    </td>
                    <td className="py-2.5 pr-4 font-bold text-navy-900 tabular-nums">
                      {formatINR(tx.amount)}
                    </td>
                    <td className="py-2.5 pr-4">
                      <span
                        className={`px-2 py-0.5 rounded-full font-semibold ${
                          tx.status === 'Success'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-rose-50 text-rose-700'
                        }`}
                      >
                        {tx.status}
                      </span>
                    </td>
                    <td className="py-2.5 text-slate-500">{formatDateTime(tx.timestamp)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
