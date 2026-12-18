import React, { useState } from 'react';
import {
  BarChart3,
  Filter,
  AlertCircle,
  CheckCircle2,
  Sliders,
  ArrowUpRight,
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
  ComposedChart,
  Line,
} from 'recharts';
import { useSaarthi } from '../context/SaarthiContext';
import { PAYMENT_MODES } from '../data/demoData';
import {
  buildTrendSeries,
  computeMetrics,
  filterTransactions,
  formatDateTime,
  formatINR,
} from '../utils/analyticsEngine';
import { StatCard } from '../components/StatCard';

export function PaymentAnalyticsPage() {
  const { state, setActivePage } = useSaarthi();
  const [dateRange, setDateRange] = useState('30d');
  const [modeFilter, setModeFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [shiftPct, setShiftPct] = useState(25); // Interactive "what-if" mix shift slider

  const filtered = filterTransactions(state.transactions, {
    merchantId: state.selectedMerchantId,
    dateRange,
    mode: modeFilter,
    status: statusFilter,
  });

  const allScoped = filterTransactions(state.transactions, {
    merchantId: state.selectedMerchantId,
    dateRange,
  });

  const metrics = computeMetrics(filtered, state.feeAssumptions);
  const fullMetrics = computeMetrics(allScoped, state.feeAssumptions);
  const trendData = buildTrendSeries(filtered, dateRange);

  const nonUpiCost = fullMetrics.byMode
    .filter((m) => m.mode !== 'UPI')
    .reduce((s, m) => s + m.estimatedCost, 0);
  const upiRate = Number(state.feeAssumptions.UPI || 0);
  const nonUpiVolume = fullMetrics.byMode
    .filter((m) => m.mode !== 'UPI')
    .reduce((s, m) => s + m.volume, 0);
  const shiftedVolume = (nonUpiVolume * shiftPct) / 100;
  const currentAfterShiftCost =
    nonUpiCost * (1 - shiftPct / 100) + (shiftedVolume * upiRate) / 100;
  const illustrativeSavings = Math.max(0, Math.round(nonUpiCost - currentAfterShiftCost));

  return (
    <div className="space-y-6">
      {/* Filter Header */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-blue-50 text-brand-600 flex items-center justify-center border border-blue-100">
              <BarChart3 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-navy-900 font-display">
                Payment Analytics &amp; Failure Diagnostics
              </h2>
              <p className="text-xs text-slate-500">
                Inspect acceptance rates by payment rail, failure causes, and illustrative mix cost simulations.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
              {[
                { id: '1d', label: 'Today' },
                { id: '7d', label: '7 Days' },
                { id: '30d', label: '30 Days' },
              ].map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setDateRange(d.id)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                    dateRange === d.id
                      ? 'bg-white text-navy-900 shadow-sm'
                      : 'text-slate-600 hover:text-navy-900'
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>

            <select
              aria-label="Payment mode filter"
              value={modeFilter}
              onChange={(e) => setModeFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold bg-white"
            >
              <option value="ALL">All Payment Modes</option>
              {PAYMENT_MODES.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>

            <select
              aria-label="Status filter"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold bg-white"
            >
              <option value="ALL">All Statuses</option>
              <option value="Success">Success</option>
              <option value="Failed">Failed</option>
            </select>
          </div>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Filtered Transactions"
          value={metrics.totalCount}
          subtitle={`${metrics.successCount} success • ${metrics.failedCount} failed`}
          icon={Filter}
          accent="blue"
        />
        <StatCard
          title="Settled Volume"
          value={formatINR(metrics.successValue)}
          subtitle={`Avg ticket ${formatINR(metrics.avgTicket)}`}
          icon={CheckCircle2}
          accent="emerald"
        />
        <StatCard
          title="Dropped Volume"
          value={formatINR(metrics.failedValue)}
          subtitle="Recoverable opportunity"
          icon={AlertCircle}
          accent="rose"
        />
        <StatCard
          title="Est. Handling Cost"
          value={formatINR(Math.round(metrics.totalEstimatedCost))}
          subtitle="Based on illustrative assumptions"
          icon={Sliders}
          accent="amber"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm">
          <h3 className="text-base font-bold text-navy-900">Mode Volume &amp; Success Rate</h3>
          <p className="text-xs text-slate-500 mb-4">
            Compare settled volume (bars) against acceptance percentage (line)
          </p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={fullMetrics.byMode}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="mode" tick={{ fontSize: 12, fill: '#64748B' }} />
                <YAxis
                  yAxisId="left"
                  tick={{ fontSize: 12, fill: '#64748B' }}
                  tickFormatter={(v) => `₹${v}`}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  domain={[0, 100]}
                  tick={{ fontSize: 12, fill: '#64748B' }}
                  tickFormatter={(v) => `${v}%`}
                />
                <Tooltip
                  formatter={(value, name) =>
                    name === 'Success Rate %'
                      ? [`${Number(value).toFixed(1)}%`, name]
                      : [formatINR(value), name]
                  }
                  contentStyle={{ borderRadius: '12px', fontSize: '12px' }}
                />
                <Legend />
                <Bar yAxisId="left" dataKey="volume" name="Settled Volume (₹)" fill="#2563EB" radius={[6, 6, 0, 0]} />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="successRate"
                  name="Success Rate %"
                  stroke="#10B981"
                  strokeWidth={2.5}
                  dot={{ r: 4 }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm">
          <h3 className="text-base font-bold text-navy-900">Period Volume Trend</h3>
          <p className="text-xs text-slate-500 mb-4">
            Filtered successful vs. failed volume across selected window
          </p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="label" tick={{ fontSize: 12, fill: '#64748B' }} />
                <YAxis tick={{ fontSize: 12, fill: '#64748B' }} tickFormatter={(v) => `₹${v}`} />
                <Tooltip
                  formatter={(val, name) => [
                    formatINR(val),
                    name === 'successVolume' ? 'Success' : 'Failed',
                  ]}
                  contentStyle={{ borderRadius: '12px', fontSize: '12px' }}
                />
                <Legend />
                <Bar dataKey="successVolume" name="Success" fill="#0EA5E9" radius={[6, 6, 0, 0]} />
                <Bar dataKey="failedVolume" name="Failed" fill="#F43F5E" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Failure Reasons & Interactive Cost Mix Simulator */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm">
          <h3 className="text-base font-bold text-navy-900">Root-Cause Failure Breakdown</h3>
          <p className="text-xs text-slate-500 mb-4">
            Simulated drop-off reasons observed in the current scope
          </p>

          {fullMetrics.failureReasons.length === 0 ? (
            <div className="p-6 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800">
              Zero failed transactions in this selected filter!
            </div>
          ) : (
            <div className="space-y-3">
              {fullMetrics.failureReasons.map((item) => (
                <div
                  key={item.reason}
                  className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-xs font-bold text-navy-900">{item.reason}</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Affected modes: {item.modes}
                    </p>
                  </div>
                  <div className="text-right tabular-nums">
                    <p className="text-xs font-bold text-rose-600">{item.count} failures</p>
                    <p className="text-[11px] text-slate-500">{formatINR(item.value)} at risk</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Interactive What-If Mix Cost Estimator */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-bold text-navy-900">
                Illustrative Payment Cost Simulator
              </h3>
              <button
                type="button"
                onClick={() => setActivePage('settings')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 hover:underline"
              >
                Edit Fee Assumptions <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Simulate shifting a percentage of higher-fee card/wallet volume toward lower-assumption rails (e.g., UPI at {upiRate.toFixed(2)}%). Illustrative only; not official Paytm pricing.
            </p>

            <div className="mt-5 p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div className="flex items-center justify-between text-xs font-semibold text-navy-900 mb-2">
                <span>Simulated Mix Shift to Lowest-Assumed Rail</span>
                <span className="text-brand-600 text-sm font-bold">{shiftPct}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="75"
                step="5"
                value={shiftPct}
                onChange={(e) => setShiftPct(Number(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
              <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-white border border-slate-200">
                  <p className="text-slate-500">Current Est. Cost</p>
                  <p className="text-lg font-bold text-navy-900 tabular-nums mt-0.5">
                    {formatINR(Math.round(fullMetrics.totalEstimatedCost))}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                  <p className="text-emerald-700">Illustrative Monthly Saving</p>
                  <p className="text-lg font-bold text-emerald-700 tabular-nums mt-0.5">
                    {formatINR(illustrativeSavings)}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-3 text-[11px] text-slate-400">
            Disclaimer: Standard retail UPI transactions typically have 0% MDR in many categories; card &amp; wallet percentages here are configurable demo placeholders.
          </p>
        </div>
      </div>

      {/* Filtered Transactions List */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm">
        <h3 className="text-base font-bold text-navy-900 mb-3">
          Matching Simulated Transactions ({filtered.length})
        </h3>
        {filtered.length === 0 ? (
          <p className="text-xs text-slate-500 py-6 text-center">
            No transactions match the selected filters. Try expanding the date range or resetting filters.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 uppercase text-[10px]">
                  <th className="py-2 pr-4">ID</th>
                  <th className="py-2 pr-4">Customer</th>
                  <th className="py-2 pr-4">Mode</th>
                  <th className="py-2 pr-4">Amount</th>
                  <th className="py-2 pr-4">Status</th>
                  <th className="py-2">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.slice(0, 15).map((tx) => (
                  <tr key={tx.id}>
                    <td className="py-2.5 pr-4 font-semibold text-navy-900">{tx.id}</td>
                    <td className="py-2.5 pr-4">{tx.customerName}</td>
                    <td className="py-2.5 pr-4">{tx.mode}</td>
                    <td className="py-2.5 pr-4 font-bold tabular-nums">{formatINR(tx.amount)}</td>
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
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
