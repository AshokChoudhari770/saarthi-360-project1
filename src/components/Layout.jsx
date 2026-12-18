import React, { useState } from 'react';
import {
  LayoutDashboard,
  Store,
  BarChart3,
  Sparkles,
  Languages,
  Wallet,
  Cpu,
  Settings,
  Menu,
  X,
  RotateCcw,
  Compass,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react';
import { useSaarthi } from '../context/SaarthiContext';

export const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard, badge: null },
  { id: 'merchantos', label: 'MerchantOS', icon: Store, badge: 'Primary' },
  { id: 'analytics', label: 'Payment Analytics', icon: BarChart3, badge: null },
  { id: 'recommendations', label: 'AI Recommendations', icon: Sparkles, badge: 'Rules' },
  { id: 'bhashatrust', label: 'BhashaTrust', icon: Languages, badge: 'Support' },
  { id: 'moneyhabit', label: 'MoneyHabit', icon: Wallet, badge: 'Support' },
  { id: 'intelligence', label: 'Saarthi Intelligence', icon: Cpu, badge: '360°' },
  { id: 'settings', label: 'Settings', icon: Settings, badge: null },
];

const DEMO_JOURNEY_STEPS = [
  { step: 1, title: 'Overview Dashboard', desc: 'Inspect simulated total merchants, transactions, mix & trends.', page: 'overview' },
  { step: 2, title: 'MerchantOS & Optimizer', desc: 'Explore Payment Mix Analytics, failure diagnostics & rule recommendations.', page: 'merchantos' },
  { step: 3, title: 'BhashaTrust (Hindi Demo)', desc: 'Switch to Hindi and complete a simulated QR payment with voice guidance.', page: 'bhashatrust' },
  { step: 4, title: 'Verify Live Sync in MerchantOS', desc: 'Confirm the newly simulated transaction updated charts & score.', page: 'merchantos' },
  { step: 5, title: 'MoneyHabit Weekly Check-in', desc: 'Review spending breakdown, savings goals & weekly check-in action.', page: 'moneyhabit' },
  { step: 6, title: 'Saarthi Intelligence Hub', desc: 'See all 3 modules connected via transparent rule-based insights.', page: 'intelligence' },
];

export function Layout({ children }) {
  const {
    state,
    activePage,
    setActivePage,
    setSelectedMerchantId,
    resetDemoData,
    toast,
  } = useSaarthi();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [demoModalOpen, setDemoModalOpen] = useState(false);

  const currentNav = NAV_ITEMS.find((n) => n.id === activePage) || NAV_ITEMS[0];

  const handleNav = (id) => {
    setActivePage(id);
    setMobileOpen(false);
  };

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-900">
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-navy-950/60 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 bg-navy-900 text-white flex flex-col transition-transform duration-200 ease-out lg:static lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-5 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-sky-400 flex items-center justify-center shadow-lg shadow-blue-950/40 font-display font-extrabold text-white text-lg">
              S3
            </div>
            <div>
              <h1 className="font-display font-bold text-lg tracking-tight text-white leading-none">
                Saarthi 360
              </h1>
              <p className="text-[11px] text-sky-300 mt-1 font-medium">
                Payments: Acceptance &amp; Engagement
              </p>
            </div>
          </div>
          <button
            type="button"
            className="lg:hidden p-1.5 rounded-lg text-slate-300 hover:bg-white/10"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Prototype disclaimer pill */}
        <div className="mx-4 mt-4 px-3 py-2 rounded-xl bg-navy-800/90 border border-white/10">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-sky-300">
            <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
            <span>Independent Hackathon Prototype</span>
          </div>
          <p className="text-[10px] text-slate-300 mt-0.5 leading-snug">
            All transactions &amp; rates are simulated demo data. Not an official Paytm product.
          </p>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto" aria-label="Main Navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
                  isActive
                    ? 'bg-brand-600 text-white shadow-md shadow-blue-950/40'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-sky-300'}`} />
                  <span>{item.label}</span>
                </span>
                {item.badge && (
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-navy-800 text-sky-300 border border-white/10'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom Demo Controls */}
        <div className="p-4 border-t border-white/10 space-y-2">
          <button
            type="button"
            onClick={() => setDemoModalOpen(true)}
            className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold text-white transition-colors"
          >
            <span className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-sky-300" />
              Hackathon Demo Guide
            </span>
            <ChevronRight className="w-4 h-4 text-slate-300" />
          </button>

          <button
            type="button"
            onClick={resetDemoData}
            className="w-full flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl border border-white/15 hover:bg-rose-500/20 hover:border-rose-400/40 text-xs font-semibold text-slate-200 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Demo Data
          </button>
        </div>
      </aside>

      {/* Main Content Shell */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200 px-4 sm:px-6 lg:px-8 py-3.5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                className="lg:hidden p-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg sm:text-xl font-bold text-navy-900 font-display">
                    {currentNav.label}
                  </h2>
                  <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-700 border border-amber-200">
                    Simulated Demo Data
                  </span>
                </div>
                <p className="text-xs text-slate-500 hidden sm:block">
                  Smarter Payments. Stronger Merchant Relationships.
                </p>
              </div>
            </div>

            {/* Global Merchant Switcher & Reset */}
            <div className="flex items-center gap-2.5 flex-wrap">
              <div className="flex items-center gap-2 bg-slate-100 rounded-xl px-3 py-1.5 border border-slate-200">
                <Store className="w-4 h-4 text-brand-600 shrink-0" />
                <label htmlFor="global-merchant-select" className="sr-only">
                  Active Merchant Scope
                </label>
                <select
                  id="global-merchant-select"
                  value={state.selectedMerchantId}
                  onChange={(e) => setSelectedMerchantId(e.target.value)}
                  className="bg-transparent text-xs sm:text-sm font-semibold text-navy-900 focus:outline-none cursor-pointer"
                >
                  <option value="all">All 3 Demo Merchants</option>
                  {state.merchants.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                onClick={resetDemoData}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition-colors"
                title="Reset simulated demo data to initial baseline"
              >
                <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
                <span className="hidden md:inline">Reset Demo</span>
              </button>
            </div>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 max-w-[1440px] w-full mx-auto">
          {children}
        </main>

        {/* Footer */}
        <footer className="border-t border-slate-200 bg-white px-6 py-3.5 text-xs text-slate-500 flex flex-wrap items-center justify-between gap-2">
          <span>
            <strong className="text-navy-900">Saarthi 360</strong> — Independent Hackathon Prototype • AI-powered FinTech &amp; Merchant Technology
          </span>
          <span>
            Simulated localStorage sandbox ({state.transactions.length} transactions • {state.merchants.length} merchants • {state.customers.length} customers)
          </span>
        </footer>
      </div>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 max-w-sm bg-navy-900 text-white px-4 py-3 rounded-2xl shadow-xl border border-white/10 flex items-center gap-3 animate-fade-in">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shrink-0" />
          <p className="text-xs font-medium leading-snug">{toast.message}</p>
        </div>
      )}

      {/* Hackathon Demo Journey Modal */}
      {demoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-600">
                  Live Judge Walkthrough
                </span>
                <h3 className="text-xl font-bold text-navy-900 mt-0.5">
                  Saarthi 360 Hackathon Demo Journey
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setDemoModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 space-y-2.5">
              {DEMO_JOURNEY_STEPS.map((item) => (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => {
                    handleNav(item.page);
                    setDemoModalOpen(false);
                  }}
                  className="w-full text-left flex items-center justify-between gap-3 p-3 rounded-xl border border-slate-200 hover:border-blue-300 hover:bg-blue-50/40 transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <span className="w-7 h-7 rounded-lg bg-navy-900 text-white text-xs font-bold flex items-center justify-center shrink-0">
                      {item.step}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-navy-900">{item.title}</p>
                      <p className="text-xs text-slate-600 mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-brand-600 shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
