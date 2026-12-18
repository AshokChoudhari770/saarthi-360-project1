import React, { useState } from 'react';
import {
  Store,
  Sparkles,
  TrendingUp,
  Users,
  Award,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  PlusCircle,
  IndianRupee,
  SlidersHorizontal,
  Info,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import { useSaarthi } from '../context/SaarthiContext';
import { MODE_COLORS, PAYMENT_MODES } from '../data/demoData';
import {
  buildTrendSeries,
  computeMerchantScore,
  computeMetrics,
  filterTransactions,
  formatDateTime,
  formatINR,
  generateRuleBasedRecommendations,
} from '../utils/analyticsEngine';
import { RecommendationCard } from '../components/RecommendationCard';
import { StatCard } from '../components/StatCard';

export function MerchantOSPage() {
  const {
    state,
    setSelectedMerchantId,
    toggleRecommendationApplied,
    setActivePage,
    addSimulatedTransaction,
    showToast,
  } = useSaarthi();

  const [activeTab, setActiveTab] = useState('mix'); // 'mix' | 'optimizer' | 'performance' | 'retention'
  const [dateRange, setDateRange] = useState('30d');
  const [modeFilter, setModeFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');

  // Quick sandbox transaction simulator inside MerchantOS
  const [simAmount, setSimAmount] = useState('450');
  const [simMode, setSimMode] = useState('UPI');
  const [simStatus, setSimStatus] = useState('Success');

  const activeMerchant =
    state.selectedMerchantId === 'all'
      ? null
      : state.merchants.find((m) => m.id === state.selectedMerchantId);

  const scopedTxns = filterTransactions(state.transactions, {
    merchantId: state.selectedMerchantId,
    dateRange,
    mode: modeFilter,
    status: statusFilter,
  });

  const unfilteredMerchantTxns = filterTransactions(state.transactions, {
    merchantId: state.selectedMerchantId,
    dateRange,
  });

  const metrics = computeMetrics(unfilteredMerchantTxns, state.feeAssumptions);
  const trendSeries = buildTrendSeries(unfilteredMerchantTxns, dateRange);
  const recommendations = generateRuleBasedRecommendations(state, state.selectedMerchantId, dateRange);
  const scoreData = computeMerchantScore(activeMerchant, unfilteredMerchantTxns, state.customers);

  // Retention calculations
  const linkedCustomers = state.customers.filter(
    (c) => state.selectedMerchantId === 'all' || c.primaryMerchantId === state.selectedMerchantId
  );
  const customerSpendMap = {};
  unfilteredMerchantTxns.forEach((t) => {
    if (!customerSpendMap[t.customerId]) {
      customerSpendMap[t.customerId] = { txns: 0, successTxns: 0, volume: 0 };
    }
    customerSpendMap[t.customerId].txns += 1;
    if (t.status === 'Success') {
      customerSpendMap[t.customerId].successTxns += 1;
      customerSpendMap[t.customerId].volume += t.amount;
    }
  });

  const handleQuickSimSubmit = (e) => {
    e.preventDefault();
    const targetMerchantId = activeMerchant ? activeMerchant.id : state.merchants[0].id;
    const customer = linkedCustomers[0] || state.customers[0];
    const txn = addSimulatedTransaction({
      merchantId: targetMerchantId,
      customerId: customer.id,
      amount: simAmount,
      mode: simMode,
      status: simStatus,
      failureReason: simStatus === 'Failed' ? 'Simulated Gateway Timeout' : null,
      category: activeMerchant?.category.includes('Food') ? 'Food & Dining' : 'Groceries',
      channel: simMode === 'UPI' ? 'Soundbox QR' : 'POS Terminal',
    });
    showToast(`Recorded simulated ${txn.status} ${txn.mode} txn (${formatINR(txn.amount)})!`);
  };

  return (
    <div className="space-y-6">
      {/* MerchantOS Header & Merchant Selector */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-navy-900 text-white flex items-center justify-center shrink-0 shadow-sm">
              <Store className="w-6 h-6 text-sky-300" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-md bg-brand-600 text-white text-[10px] font-bold uppercase tracking-wider">
                  Primary Feature • Challenge 1: Win the Merchant&apos;s Payment Mix
                </span>
                <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 border border-amber-200 text-[10px] font-semibold">
                  Simulated Merchant Sandbox
                </span>
              </div>
              <h2 className="mt-1.5 text-xl font-bold text-navy-900 font-display">
                MerchantOS — {activeMerchant ? activeMerchant.name : 'All 3 Demo Merchants'}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {activeMerchant
                  ? `Owner: ${activeMerchant.owner} • ${activeMerchant.city} • ${activeMerchant.category} • Handle: ${activeMerchant.upiHandle}`
                  : 'Capture & retain merchant payment flows via live mix analytics, rule-based optimization, and retention insights.'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: 'All Merchants' },
              ...state.merchants.map((m) => ({ id: m.id, label: m.name.split(' ')[0] + ' ' + (m.name.split(' ')[1] || '') })),
            ].map((chip) => (
              <button
                key={chip.id}
                type="button"
                onClick={() => setSelectedMerchantId(chip.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                  state.selectedMerchantId === chip.id
                    ? 'bg-navy-900 text-white border-navy-900 shadow-sm'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-blue-300'
                }`}
              >
                {chip.label}
              </button>
            ))}
          </div>
        </div>

        {/* Sub-navigation Tabs + Date Range */}
        <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: 'mix', label: 'A. Payment Mix Analytics', icon: TrendingUp },
              { id: 'optimizer', label: `B. AI Payment Mix Optimizer (${recommendations.length})`, icon: Sparkles },
              { id: 'performance', label: 'C. Merchant Performance', icon: Award },
              { id: 'retention', label: 'D. Merchant Retention', icon: Users },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                    activeTab === tab.id
                      ? 'bg-brand-600 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70 hover:text-navy-900'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl">
            {[
              { id: '1d', label: 'Daily' },
              { id: '7d', label: 'Weekly' },
              { id: '30d', label: 'Monthly' },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setDateRange(opt.id)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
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
      </div>

      {/* MerchantOS Interactive Demo Spotlight Bar */}
      <div className="rounded-2xl bg-gradient-to-r from-navy-900 to-navy-800 text-white p-4 shadow-sm flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        <div className="flex items-start sm:items-center gap-3">
          <div className="px-2.5 py-1 rounded-lg bg-brand-600 text-[11px] font-bold uppercase tracking-wider shrink-0">
            Live Demo Triggers
          </div>
          <p className="text-xs text-slate-200 leading-snug">
            Test how <strong className="text-white">MerchantOS</strong> captures flows &amp; triggers rule insights in real time (simulated):
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              const targetId = activeMerchant ? activeMerchant.id : state.merchants[0].id;
              const cust = linkedCustomers[0] || state.customers[0];
              const txn = addSimulatedTransaction({
                merchantId: targetId,
                customerId: cust.id,
                amount: 1450,
                mode: 'Debit Card',
                status: 'Failed',
                failureReason: '3DS OTP Expired',
                category: activeMerchant?.category.includes('Food') ? 'Food & Dining' : 'Groceries',
                channel: 'POS Terminal',
              });
              setActiveTab('optimizer');
              showToast(`Simulated Card 3DS drop (${txn.id}, ₹1,450) — Optimizer updated!`, 'info');
            }}
            className="px-3 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-400/40 text-rose-100 text-xs font-bold transition-colors"
          >
            Simulate Card Drop (₹1,450)
          </button>
          <button
            type="button"
            onClick={() => {
              const targetId = activeMerchant ? activeMerchant.id : state.merchants[0].id;
              const cust = linkedCustomers[0] || state.customers[0];
              const txn = addSimulatedTransaction({
                merchantId: targetId,
                customerId: cust.id,
                amount: 620,
                mode: 'UPI',
                status: 'Success',
                failureReason: null,
                category: activeMerchant?.category.includes('Food') ? 'Food & Dining' : 'Groceries',
                channel: 'Soundbox QR Fallback',
              });
              showToast(`Captured UPI QR fallback sale (${txn.id}, ₹620) — Acceptance lifted!`);
            }}
            className="px-3 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-emerald-100 text-xs font-bold transition-colors"
          >
            Capture UPI Fallback (₹620)
          </button>
          <button
            type="button"
            onClick={() => setActivePage('bhashatrust')}
            className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-sky-200 text-xs font-semibold transition-colors"
          >
            Run BhashaTrust Flow →
          </button>
        </div>
      </div>

      {/* Top KPI Summary Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Successful Volume"
          value={formatINR(metrics.successValue)}
          subtitle={`${metrics.successCount} settled of ${metrics.totalCount} attempts`}
          icon={IndianRupee}
          accent="blue"
        />
        <StatCard
          title="Acceptance Rate"
          value={`${metrics.successRate.toFixed(1)}%`}
          subtitle={`${metrics.failedCount} failed transactions`}
          icon={metrics.successRate >= 85 ? CheckCircle2 : AlertTriangle}
          accent={metrics.successRate >= 85 ? 'emerald' : 'amber'}
        />
        <StatCard
          title="Merchant Score"
          value={`${scoreData.score}/100`}
          subtitle={`Repeat rate ${scoreData.repeatPct}% • ${scoreData.activeModes}/5 modes`}
          icon={Award}
          accent="navy"
        />
        <StatCard
          title="Est. Mix Cost (Illustrative)"
          value={formatINR(Math.round(metrics.totalEstimatedCost))}
          subtitle="Configurable rate assumptions"
          icon={SlidersHorizontal}
          accent="amber"
          onClick={() => setActivePage('settings')}
        />
      </div>

      {/* TAB A: PAYMENT MIX ANALYTICS */}
      {activeTab === 'mix' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Bar Chart: Daily/Weekly/Monthly Volume */}
            <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-base font-bold text-navy-900">
                    {dateRange === '1d' ? 'Daily (4h Buckets)' : dateRange === '7d' ? 'Weekly (7 Days)' : 'Monthly (4 Weeks)'} Transaction Chart
                  </h3>
                  <p className="text-xs text-slate-500">
                    Successful vs. failed volume across selected period (simulated)
                  </p>
                </div>
              </div>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={trendSeries}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="label" tick={{ fontSize: 12, fill: '#64748B' }} />
                    <YAxis tick={{ fontSize: 12, fill: '#64748B' }} tickFormatter={(v) => `₹${v}`} />
                    <Tooltip
                      formatter={(val, name) => [
                        formatINR(val),
                        name === 'successVolume' ? 'Success Volume' : 'Failed Volume',
                      ]}
                      contentStyle={{ borderRadius: '12px', fontSize: '12px' }}
                    />
                    <Legend />
                    <Bar dataKey="successVolume" name="Success Volume" fill="#2563EB" radius={[6, 6, 0, 0]} />
                    <Bar dataKey="failedVolume" name="Failed Volume" fill="#EF4444" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Pie Chart: Percentage Distribution of Payment Modes */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm">
              <h3 className="text-base font-bold text-navy-900">Payment Mode Share (%)</h3>
              <p className="text-xs text-slate-500">UPI, Cards, Wallet &amp; Other rails</p>
              <div className="h-56 mt-2">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={metrics.byMode.filter((m) => m.count > 0)}
                      dataKey="count"
                      nameKey="mode"
                      cx="50%"
                      cy="50%"
                      innerRadius={48}
                      outerRadius={78}
                      paddingAngle={3}
                    >
                      {metrics.byMode
                        .filter((m) => m.count > 0)
                        .map((entry) => (
                          <Cell key={entry.mode} fill={MODE_COLORS[entry.mode]} />
                        ))}
                    </Pie>
                    <Tooltip
                      formatter={(val, name, item) => [
                        `${val} txns (${item.payload.shareCountPct.toFixed(1)}%)`,
                        name,
                      ]}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2 mt-2">
                {metrics.byMode.map((m) => (
                  <div key={m.mode} className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-2 font-medium text-slate-700">
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: MODE_COLORS[m.mode] }}
                      />
                      {m.mode}
                    </span>
                    <span className="tabular-nums font-semibold text-navy-900">
                      {m.shareCountPct.toFixed(1)}% ({m.count})
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Mode Breakdown Table + Illustrative Fee Notice */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div>
                <h3 className="text-base font-bold text-navy-900">
                  Payment Mode Matrix &amp; Illustrative Cost Assumptions
                </h3>
                <p className="text-xs text-slate-500">
                  Note: Standard retail UPI does not necessarily attract MDR; fee % shown below are configurable illustrative estimates only.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActivePage('settings')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-navy-900"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                Configure Rate Assumptions
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 uppercase text-[10px] tracking-wider">
                    <th className="py-2.5 pr-4">Payment Mode</th>
                    <th className="py-2.5 pr-4">Attempts</th>
                    <th className="py-2.5 pr-4">Success / Failed</th>
                    <th className="py-2.5 pr-4">Success Rate</th>
                    <th className="py-2.5 pr-4">Settled Volume</th>
                    <th className="py-2.5 pr-4">Assumed Rate (Illustrative)</th>
                    <th className="py-2.5">Est. Cost (Illustrative)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {metrics.byMode.map((m) => (
                    <tr key={m.mode} className="hover:bg-slate-50">
                      <td className="py-3 pr-4 font-bold text-navy-900 flex items-center gap-2">
                        <span
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: MODE_COLORS[m.mode] }}
                        />
                        {m.mode}
                      </td>
                      <td className="py-3 pr-4 tabular-nums">{m.count}</td>
                      <td className="py-3 pr-4 tabular-nums">
                        <span className="text-emerald-700 font-semibold">{m.successCount}</span> /{' '}
                        <span className="text-rose-600 font-semibold">{m.failedCount}</span>
                      </td>
                      <td className="py-3 pr-4">
                        <span
                          className={`px-2 py-0.5 rounded-full font-semibold ${
                            m.successRate >= 85
                              ? 'bg-emerald-50 text-emerald-700'
                              : m.successRate >= 65
                              ? 'bg-amber-50 text-amber-700'
                              : 'bg-rose-50 text-rose-700'
                          }`}
                        >
                          {m.count > 0 ? `${m.successRate.toFixed(1)}%` : '—'}
                        </span>
                      </td>
                      <td className="py-3 pr-4 font-bold text-navy-900 tabular-nums">
                        {formatINR(m.volume)}
                      </td>
                      <td className="py-3 pr-4 text-slate-600 tabular-nums">
                        {m.feePct.toFixed(2)}%
                      </td>
                      <td className="py-3 font-semibold text-navy-900 tabular-nums">
                        {formatINR(Math.round(m.estimatedCost))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB B: AI PAYMENT MIX OPTIMIZER */}
      {activeTab === 'optimizer' && (
        <div className="space-y-5">
          <div className="rounded-2xl bg-blue-50/70 border border-blue-200 p-4 flex items-start gap-3">
            <Info className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
            <div className="text-xs text-slate-700 leading-relaxed">
              <strong className="text-navy-900">Transparent Rule-Based Optimizer:</strong> Recommendations below are generated dynamically from your active simulated transactions and configurable illustrative fee assumptions. They do not represent official Paytm tariffs or a trained neural ML model.
            </div>
          </div>

          <div className="space-y-4">
            {recommendations.map((rec) => (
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
      )}

      {/* TAB C: MERCHANT PERFORMANCE & TRANSACTION HISTORY */}
      {activeTab === 'performance' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Merchant Performance Score Card */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm">
              <h3 className="text-base font-bold text-navy-900">Merchant Performance Score</h3>
              <p className="text-xs text-slate-500">Weighted from acceptance, repeat buyers &amp; mode breadth</p>
              <div className="mt-5 flex items-center gap-4">
                <div className="w-24 h-24 rounded-full border-8 border-brand-600 flex flex-col items-center justify-center bg-blue-50">
                  <span className="text-2xl font-extrabold text-navy-900 tabular-nums">
                    {scoreData.score}
                  </span>
                  <span className="text-[10px] font-semibold text-slate-500">out of 100</span>
                </div>
                <div className="space-y-1.5 text-xs flex-1">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Success Rate (45%)</span>
                    <span className="font-bold text-navy-900">{metrics.successRate.toFixed(0)}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Repeat Buyers (25%)</span>
                    <span className="font-bold text-navy-900">{scoreData.repeatPct}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Active Rails (15%)</span>
                    <span className="font-bold text-navy-900">{scoreData.activeModes}/5</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Sandbox Transaction Injector */}
            <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm">
              <h3 className="text-base font-bold text-navy-900 flex items-center gap-2">
                <PlusCircle className="w-4 h-4 text-brand-600" />
                Quick Simulated Transaction Test
              </h3>
              <p className="text-xs text-slate-500 mb-4">
                Test how MerchantOS charts and AI Optimizer react immediately to a new payment or failure.
              </p>
              <form onSubmit={handleQuickSimSubmit} className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Amount (₹)
                  </label>
                  <input
                    type="number"
                    min="10"
                    max="50000"
                    value={simAmount}
                    onChange={(e) => setSimAmount(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold focus:outline-none focus:border-brand-500"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Payment Mode
                  </label>
                  <select
                    value={simMode}
                    onChange={(e) => setSimMode(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold focus:outline-none focus:border-brand-500"
                  >
                    {PAYMENT_MODES.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Outcome
                  </label>
                  <select
                    value={simStatus}
                    onChange={(e) => setSimStatus(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold focus:outline-none focus:border-brand-500"
                  >
                    <option value="Success">Success</option>
                    <option value="Failed">Failed (Test Alert)</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-navy-900 hover:bg-brand-600 text-white text-xs font-bold transition-colors"
                >
                  Simulate Txn
                </button>
              </form>
            </div>
          </div>

          {/* Filterable Transaction History */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div>
                <h3 className="text-base font-bold text-navy-900">
                  Transaction History ({scopedTxns.length})
                </h3>
                <p className="text-xs text-slate-500">
                  Includes live transactions completed via BhashaTrust &amp; quick simulations
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <select
                  aria-label="Filter by payment mode"
                  value={modeFilter}
                  onChange={(e) => setModeFilter(e.target.value)}
                  className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold bg-slate-50"
                >
                  <option value="ALL">All Modes</option>
                  {PAYMENT_MODES.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
                <select
                  aria-label="Filter by status"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold bg-slate-50"
                >
                  <option value="ALL">All Statuses</option>
                  <option value="Success">Success Only</option>
                  <option value="Failed">Failed Only</option>
                </select>
              </div>
            </div>

            {scopedTxns.length === 0 ? (
              <div className="py-10 text-center text-xs text-slate-500">
                No simulated transactions match the current filter combination.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500 uppercase text-[10px] tracking-wider">
                      <th className="py-2.5 pr-4">Txn ID</th>
                      <th className="py-2.5 pr-4">Customer</th>
                      <th className="py-2.5 pr-4">Mode &amp; Channel</th>
                      <th className="py-2.5 pr-4">Amount</th>
                      <th className="py-2.5 pr-4">Status</th>
                      <th className="py-2.5 pr-4">Details / Failure Reason</th>
                      <th className="py-2.5">Timestamp</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {scopedTxns.map((tx) => (
                      <tr key={tx.id} className="hover:bg-slate-50">
                        <td className="py-2.5 pr-4 font-bold text-navy-900">{tx.id}</td>
                        <td className="py-2.5 pr-4 text-slate-700 font-medium">{tx.customerName}</td>
                        <td className="py-2.5 pr-4">
                          <span className="font-semibold text-navy-900">{tx.mode}</span>
                          <span className="text-slate-400"> • {tx.channel}</span>
                        </td>
                        <td className="py-2.5 pr-4 font-bold text-navy-900 tabular-nums">
                          {formatINR(tx.amount)}
                        </td>
                        <td className="py-2.5 pr-4">
                          {tx.status === 'Success' ? (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold">
                              <CheckCircle2 className="w-3 h-3" /> Success
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 font-semibold">
                              <XCircle className="w-3 h-3" /> Failed
                            </span>
                          )}
                        </td>
                        <td className="py-2.5 pr-4 text-slate-600">
                          {tx.failureReason || tx.category}
                        </td>
                        <td className="py-2.5 text-slate-500">{formatDateTime(tx.timestamp)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB D: MERCHANT RETENTION */}
      {activeTab === 'retention' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm">
            <h3 className="text-base font-bold text-navy-900">
              Repeat Customer Activity &amp; Digital Confidence
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Customers linked to {activeMerchant ? activeMerchant.name : 'all demo merchants'} across BhashaTrust &amp; MoneyHabit
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 uppercase text-[10px] tracking-wider">
                    <th className="py-2.5 pr-4">Customer</th>
                    <th className="py-2.5 pr-4">Language</th>
                    <th className="py-2.5 pr-4">Monthly Visits</th>
                    <th className="py-2.5 pr-4">Period Spend</th>
                    <th className="py-2.5">Digital Confidence</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {linkedCustomers.map((c) => {
                    const stats = customerSpendMap[c.id] || { volume: 0, successTxns: 0 };
                    return (
                      <tr key={c.id} className="hover:bg-slate-50">
                        <td className="py-3 pr-4">
                          <p className="font-bold text-navy-900">{c.name}</p>
                          <p className="text-[11px] text-slate-500">{c.segment}</p>
                        </td>
                        <td className="py-3 pr-4">
                          <span
                            className={`px-2 py-0.5 rounded-full font-semibold ${
                              c.preferredLanguage === 'hi'
                                ? 'bg-amber-50 text-amber-700'
                                : 'bg-blue-50 text-blue-700'
                            }`}
                          >
                            {c.preferredLanguage === 'hi' ? 'Hindi (हिन्दी)' : 'English'}
                          </span>
                        </td>
                        <td className="py-3 pr-4 font-semibold text-navy-900 tabular-nums">
                          {c.visitsThisMonth} visits
                        </td>
                        <td className="py-3 pr-4 font-bold text-navy-900 tabular-nums">
                          {formatINR(stats.volume)}
                        </td>
                        <td className="py-3">
                          <div className="flex items-center gap-2">
                            <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full ${
                                  c.confidenceLevel >= 80
                                    ? 'bg-emerald-500'
                                    : c.confidenceLevel >= 60
                                    ? 'bg-blue-500'
                                    : 'bg-amber-500'
                                }`}
                                style={{ width: `${c.confidenceLevel}%` }}
                              />
                            </div>
                            <span className="font-semibold text-slate-700 tabular-nums">
                              {c.confidenceLevel}%
                            </span>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm space-y-3">
              <h3 className="text-sm font-bold text-navy-900">
                Suggested Loyalty &amp; Growth Nudges
              </h3>
              <div className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-100 text-xs space-y-1">
                <p className="font-bold text-navy-900">1. 5-Visit Digital Stamp Milestone</p>
                <p className="text-slate-600">
                  Offer a ₹25 bill-discount voucher after 5 successful QR payments at the counter.
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-100 text-xs space-y-1">
                <p className="font-bold text-navy-900">2. Hindi Counter QR Onboarding</p>
                <p className="text-slate-600">
                  {scoreData.hindiCustomers} of {scoreData.totalLinkedCustomers} linked customers prefer Hindi. Place a BhashaTrust audio guide sticker near the POS.
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-100 text-xs space-y-1">
                <p className="font-bold text-navy-900">3. Weekly Repeat Reminder</p>
                <p className="text-slate-600">
                  Pair weekly essentials reminders in MoneyHabit so recurring customers restock digitally every Sunday.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
