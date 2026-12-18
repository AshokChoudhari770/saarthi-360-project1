import React, { useState } from 'react';
import {
  Wallet,
  CalendarCheck,
  PiggyBank,
  Bell,
  CheckCircle2,
  Plus,
  BookOpen,
  Shield,
  Award,
  Sparkles,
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
} from 'recharts';
import { useSaarthi } from '../context/SaarthiContext';
import { filterTransactions, formatINR } from '../utils/analyticsEngine';
import { StatCard } from '../components/StatCard';

const CATEGORY_COLORS = ['#2563EB', '#0EA5E9', '#10B981', '#F59E0B', '#6366F1'];

export function MoneyHabitPage() {
  const {
    state,
    setActiveMoneyCustomer,
    updateWeeklyBudget,
    toggleBillPaid,
    addBillReminder,
    contributeToGoal,
    addSavingsGoal,
    toggleChallenge,
  } = useSaarthi();

  const [newBillTitle, setNewBillTitle] = useState('');
  const [newBillAmount, setNewBillAmount] = useState('');
  const [newGoalTitle, setNewGoalTitle] = useState('');
  const [newGoalTarget, setNewGoalTarget] = useState('');

  const activeCustomer =
    state.customers.find((c) => c.id === state.moneyHabit.activeCustomerId) || state.customers[0];

  const weeklyTxns = filterTransactions(state.transactions, {
    merchantId: 'all',
    dateRange: '7d',
    status: 'Success',
  }).filter((t) => t.customerId === activeCustomer.id);

  const monthlyTxns = filterTransactions(state.transactions, {
    merchantId: 'all',
    dateRange: '30d',
    status: 'Success',
  }).filter((t) => t.customerId === activeCustomer.id);

  const weeklySpend = weeklyTxns.reduce((s, t) => s + t.amount, 0);
  const monthlySpend = monthlyTxns.reduce((s, t) => s + t.amount, 0);

  // Category aggregation (from monthly + weekly)
  const catSource = monthlyTxns.length > 0 ? monthlyTxns : filterTransactions(state.transactions, { dateRange: '30d', status: 'Success' });
  const catMap = {};
  catSource.forEach((t) => {
    catMap[t.category] = (catMap[t.category] || 0) + t.amount;
  });
  const categoryData = Object.entries(catMap)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);

  const topCategory = categoryData[0] || { name: 'Groceries', value: 0 };

  // Weekly vs Budget comparison chart
  const budgetChart = [
    { name: 'This Week', Spent: weeklySpend, Budget: state.moneyHabit.weeklyBudget },
    { name: '30-Day View', Spent: monthlySpend, Budget: state.moneyHabit.monthlyBudget },
  ];

  const totalSaved = state.moneyHabit.savingsGoals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.moneyHabit.savingsGoals.reduce((s, g) => s + g.target, 0);
  const savingsPct = totalTarget > 0 ? Math.round((totalSaved / totalTarget) * 100) : 0;

  const unpaidBills = state.moneyHabit.billReminders.filter((b) => !b.paid);
  const nearestBill = unpaidBills.sort((a, b) => a.dueInDays - b.dueInDays)[0];

  // Dynamic "One Useful Financial Action for the Week"
  const weeklyBudgetRemaining = state.moneyHabit.weeklyBudget - weeklySpend;
  const recommendedWeeklyAction = nearestBill
    ? {
        title: `Set aside ${formatINR(nearestBill.amount)} for ${nearestBill.title}`,
        detail: `Due in ${nearestBill.dueInDays} days. Keeping this aside before weekend shopping prevents late-fee stress.`,
        ctaLabel: 'Mark Bill Paid in Demo',
        onAct: () => toggleBillPaid(nearestBill.id),
      }
    : {
        title: `Add ₹250 to ${state.moneyHabit.savingsGoals[0]?.title || 'Emergency Cushion'}`,
        detail: 'All upcoming bills are covered! Building a small weekly buffer strengthens household resilience.',
        ctaLabel: 'Save ₹250 Now',
        onAct: () => contributeToGoal(state.moneyHabit.savingsGoals[0].id, 250),
      };

  const handleAddBill = (e) => {
    e.preventDefault();
    if (!newBillTitle.trim() || !newBillAmount) return;
    addBillReminder({
      title: newBillTitle,
      amount: newBillAmount,
      dueInDays: 6,
      category: 'Utilities & Bills',
    });
    setNewBillTitle('');
    setNewBillAmount('');
  };

  const handleAddGoal = (e) => {
    e.preventDefault();
    if (!newGoalTitle.trim() || !newGoalTarget) return;
    addSavingsGoal({
      title: newGoalTitle,
      target: newGoalTarget,
      weeklyTarget: 300,
    });
    setNewGoalTitle('');
    setNewGoalTarget('');
  };

  return (
    <div className="space-y-6">
      {/* Header & Customer Switcher */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-11 h-11 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
            <Wallet className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
              Supporting Module • Challenge 3: A Reason to Open Every Week (Simulated)
            </span>
            <h2 className="text-xl font-bold text-navy-900 font-display">
              MoneyHabit — {activeCustomer.name}&apos;s Weekly Companion
            </h2>
            <p className="text-xs text-slate-500">
              Tracks simulated spending across Saarthi 360 merchants, bill reminders &amp; savings habits.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div>
            <label htmlFor="mh-customer-select" className="block text-[10px] font-bold uppercase text-slate-500 mb-1">
              Customer Profile
            </label>
            <select
              id="mh-customer-select"
              value={activeCustomer.id}
              onChange={(e) => setActiveMoneyCustomer(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold bg-slate-50"
            >
              {state.customers.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.segment})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="mh-budget-input" className="block text-[10px] font-bold uppercase text-slate-500 mb-1">
              Weekly Budget (₹)
            </label>
            <input
              id="mh-budget-input"
              type="number"
              min="500"
              step="100"
              value={state.moneyHabit.weeklyBudget}
              onChange={(e) => updateWeeklyBudget(e.target.value)}
              className="w-28 px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold text-navy-900 tabular-nums"
            />
          </div>
        </div>
      </div>

      {/* WEEKLY MONEY CHECK-IN HERO */}
      <div className="rounded-2xl bg-gradient-to-br from-navy-900 via-navy-800 to-emerald-900 text-white p-6 shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-emerald-300 text-xs font-bold border border-white/15">
            <CalendarCheck className="w-4 h-4" />
            Weekly Money Check-in
          </div>
          <span className="text-xs text-slate-300">
            Updated automatically from {weeklyTxns.length} weekly simulated payments
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="p-4 rounded-xl bg-white/10 border border-white/10">
            <p className="text-[11px] uppercase tracking-wider text-sky-200 font-semibold">
              1. Spent This Week
            </p>
            <p className="text-2xl font-extrabold mt-1 tabular-nums">{formatINR(weeklySpend)}</p>
            <p className="text-xs text-slate-300 mt-1">
              {weeklyBudgetRemaining >= 0
                ? `${formatINR(weeklyBudgetRemaining)} left in weekly budget`
                : `${formatINR(Math.abs(weeklyBudgetRemaining))} over weekly budget`}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-white/10 border border-white/10">
            <p className="text-[11px] uppercase tracking-wider text-sky-200 font-semibold">
              2. Where Money Went
            </p>
            <p className="text-lg font-extrabold mt-1">{topCategory.name}</p>
            <p className="text-xs text-slate-300 mt-1">
              Top category ({formatINR(topCategory.value)} in 30D)
            </p>
          </div>

          <div className="p-4 rounded-xl bg-white/10 border border-white/10">
            <p className="text-[11px] uppercase tracking-wider text-sky-200 font-semibold">
              3. Savings Progress
            </p>
            <p className="text-2xl font-extrabold mt-1 tabular-nums">{savingsPct}%</p>
            <p className="text-xs text-slate-300 mt-1">
              {formatINR(totalSaved)} of {formatINR(totalTarget)} saved
            </p>
          </div>

          <div className="p-4 rounded-xl bg-white/10 border border-white/10">
            <p className="text-[11px] uppercase tracking-wider text-sky-200 font-semibold">
              4. Upcoming Reminders
            </p>
            <p className="text-2xl font-extrabold mt-1 tabular-nums">{unpaidBills.length} Due</p>
            <p className="text-xs text-slate-300 mt-1">
              {nearestBill ? `Next: ${nearestBill.title} (${nearestBill.dueInDays}d)` : 'All bills paid!'}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex flex-col justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-wider text-emerald-300 font-bold">
                5. One Action This Week
              </p>
              <p className="text-xs font-bold text-white mt-1 leading-snug">
                {recommendedWeeklyAction.title}
              </p>
            </div>
            <button
              type="button"
              onClick={recommendedWeeklyAction.onAct}
              className="mt-3 px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-navy-950 text-xs font-extrabold transition-colors"
            >
              {recommendedWeeklyAction.ctaLabel}
            </button>
          </div>
        </div>
      </div>

      {/* Spending Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Weekly Spending"
          value={formatINR(weeklySpend)}
          subtitle={`Budget: ${formatINR(state.moneyHabit.weeklyBudget)}`}
          icon={Wallet}
          accent="blue"
        />
        <StatCard
          title="Monthly Spending"
          value={formatINR(monthlySpend)}
          subtitle={`${monthlyTxns.length} transactions in 30 days`}
          icon={CalendarCheck}
          accent="navy"
        />
        <StatCard
          title="Total Saved (Demo)"
          value={formatINR(totalSaved)}
          subtitle={`${state.moneyHabit.savingsGoals.length} active goals`}
          icon={PiggyBank}
          accent="emerald"
        />
        <StatCard
          title="Pending Bills"
          value={unpaidBills.length}
          subtitle={`${formatINR(unpaidBills.reduce((s, b) => s + b.amount, 0))} total due`}
          icon={Bell}
          accent="amber"
        />
      </div>

      {/* Charts: Spending Categories + Weekly/Monthly Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm">
          <h3 className="text-base font-bold text-navy-900">Weekly vs. Monthly Budget Overview</h3>
          <p className="text-xs text-slate-500 mb-4">Simulated spending compared against personal targets</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={budgetChart}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `₹${v}`} />
                <Tooltip formatter={(val) => formatINR(val)} />
                <Bar dataKey="Spent" fill="#2563EB" radius={[6, 6, 0, 0]} />
                <Bar dataKey="Budget" fill="#CBD5E1" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm">
          <h3 className="text-base font-bold text-navy-900">Spending Categories</h3>
          <p className="text-xs text-slate-500 mb-2">Where simulated digital spending went over 30 days</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={42}
                    outerRadius={72}
                    paddingAngle={3}
                  >
                    {categoryData.map((entry, idx) => (
                      <Cell key={entry.name} fill={CATEGORY_COLORS[idx % CATEGORY_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(val) => formatINR(val)} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2">
              {categoryData.map((cat, idx) => (
                <div key={cat.name} className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-2 text-slate-700 font-medium">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: CATEGORY_COLORS[idx % CATEGORY_COLORS.length] }}
                    />
                    {cat.name}
                  </span>
                  <span className="font-bold text-navy-900 tabular-nums">{formatINR(cat.value)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Savings Goals + Bill Reminders */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Savings Goals Tracker */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-navy-900 flex items-center gap-2">
                <PiggyBank className="w-4 h-4 text-emerald-600" />
                Savings Goals Tracker
              </h3>
              <p className="text-xs text-slate-500">Practice saving small weekly amounts</p>
            </div>
          </div>

          <div className="space-y-3">
            {state.moneyHabit.savingsGoals.map((g) => {
              const pct = Math.min(100, Math.round((g.saved / g.target) * 100));
              return (
                <div key={g.id} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-navy-900">{g.title}</span>
                    <span className="text-xs font-bold text-emerald-700 tabular-nums">
                      {formatINR(g.saved)} / {formatINR(g.target)} ({pct}%)
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-slate-200 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[11px] text-slate-500">Weekly target: {formatINR(g.weeklyTarget)}</span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => contributeToGoal(g.id, 200)}
                        className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold"
                      >
                        +₹200
                      </button>
                      <button
                        type="button"
                        onClick={() => contributeToGoal(g.id, 500)}
                        className="px-2.5 py-1 rounded-lg bg-navy-900 hover:bg-brand-600 text-white text-[11px] font-bold"
                      >
                        +₹500
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <form onSubmit={handleAddGoal} className="pt-2 border-t border-slate-100 flex flex-wrap gap-2">
            <input
              type="text"
              placeholder="New savings goal..."
              value={newGoalTitle}
              onChange={(e) => setNewGoalTitle(e.target.value)}
              className="flex-1 min-w-[140px] px-3 py-2 rounded-xl border border-slate-200 text-xs"
            />
            <input
              type="number"
              placeholder="Target ₹"
              value={newGoalTarget}
              onChange={(e) => setNewGoalTarget(e.target.value)}
              className="w-28 px-3 py-2 rounded-xl border border-slate-200 text-xs"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-navy-900 text-white text-xs font-bold hover:bg-brand-600"
            >
              <Plus className="w-3.5 h-3.5" /> Add Goal
            </button>
          </form>
        </div>

        {/* Upcoming Bill Reminders & Weekly Challenges */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-navy-900 flex items-center gap-2">
              <Bell className="w-4 h-4 text-amber-500" />
              Upcoming Bill Reminders
            </h3>
            <div className="space-y-2.5">
              {state.moneyHabit.billReminders.map((bill) => (
                <div
                  key={bill.id}
                  className={`p-3 rounded-xl border flex items-center justify-between gap-3 ${
                    bill.paid ? 'bg-slate-50 border-slate-200 opacity-75' : 'bg-amber-50/40 border-amber-200'
                  }`}
                >
                  <div>
                    <p className={`text-xs font-bold ${bill.paid ? 'line-through text-slate-500' : 'text-navy-900'}`}>
                      {bill.title}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {bill.paid ? 'Marked Paid' : `Due in ${bill.dueInDays} days`} • {formatINR(bill.amount)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleBillPaid(bill.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                      bill.paid
                        ? 'bg-slate-200 text-slate-700'
                        : 'bg-emerald-600 text-white hover:bg-emerald-700'
                    }`}
                  >
                    {bill.paid ? 'Paid ✓' : 'Mark Paid'}
                  </button>
                </div>
              ))}
            </div>

            <form onSubmit={handleAddBill} className="pt-2 border-t border-slate-100 flex flex-wrap gap-2">
              <input
                type="text"
                placeholder="Bill name (e.g. Water)..."
                value={newBillTitle}
                onChange={(e) => setNewBillTitle(e.target.value)}
                className="flex-1 min-w-[140px] px-3 py-2 rounded-xl border border-slate-200 text-xs"
              />
              <input
                type="number"
                placeholder="Amount ₹"
                value={newBillAmount}
                onChange={(e) => setNewBillAmount(e.target.value)}
                className="w-28 px-3 py-2 rounded-xl border border-slate-200 text-xs"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-navy-900 text-white text-xs font-bold hover:bg-brand-600"
              >
                <Plus className="w-3.5 h-3.5" /> Add Bill
              </button>
            </form>
          </div>

          {/* Weekly Savings Challenges */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm space-y-3">
            <h3 className="text-base font-bold text-navy-900 flex items-center gap-2">
              <Award className="w-4 h-4 text-brand-600" />
              Weekly Savings Challenges
            </h3>
            <div className="space-y-2">
              {state.moneyHabit.challenges.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => toggleChallenge(ch.id)}
                  className={`w-full text-left p-3 rounded-xl border flex items-center justify-between gap-2 transition-colors ${
                    ch.completed
                      ? 'bg-emerald-50 border-emerald-200'
                      : 'bg-slate-50 border-slate-200 hover:border-blue-300'
                  }`}
                >
                  <span className="flex items-center gap-2.5 text-xs font-semibold text-navy-900">
                    <CheckCircle2
                      className={`w-4 h-4 ${ch.completed ? 'text-emerald-600' : 'text-slate-300'}`}
                    />
                    {ch.title}
                  </span>
                  <span className="text-[11px] font-bold text-brand-700">{ch.rewardText}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Financial Education & Credit / Insurance / Investment Awareness */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-bold text-navy-900 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-brand-600" />
              Financial Education &amp; Responsible Discovery of Financial Services
            </h3>
            <p className="text-xs text-slate-500">
              Educational awareness only — Saarthi 360 does not promise investment returns or push unsuitable financial products.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
            <p className="text-xs font-bold text-navy-900 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-blue-600" />
              Credit Discipline Basics
            </p>
            <p className="text-xs text-slate-600 leading-relaxed">
              Paying utility bills and credit dues on time helps build a clean repayment history and avoids compounding late charges.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
            <p className="text-xs font-bold text-navy-900 flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-emerald-600" />
              Protection &amp; Insurance Awareness
            </p>
            <p className="text-xs text-slate-600 leading-relaxed">
              An emergency cushion paired with basic health or term coverage protects small-business families from sudden medical shocks.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
            <p className="text-xs font-bold text-navy-900 flex items-center gap-1.5">
              <Info className="w-4 h-4 text-amber-600" />
              Investment Risk Awareness
            </p>
            <p className="text-xs text-slate-600 leading-relaxed">
              Market-linked instruments carry risk and returns are never guaranteed. Always build an emergency fund first and consult licensed advisors before investing.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
