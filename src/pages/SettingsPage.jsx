import React, { useState } from 'react';
import { Settings as SettingsIcon, RotateCcw, Sliders, Store, ShieldCheck, Save } from 'lucide-react';
import { useSaarthi } from '../context/SaarthiContext';
import { DEFAULT_FEE_ASSUMPTIONS, PAYMENT_MODES } from '../data/demoData';

export function SettingsPage() {
  const { state, updateFeeAssumptions, updateMerchantNotes, resetDemoData } = useSaarthi();
  const [fees, setFees] = useState({ ...state.feeAssumptions });

  const handleSaveFees = (e) => {
    e.preventDefault();
    const cleaned = {};
    PAYMENT_MODES.forEach((mode) => {
      cleaned[mode] = Math.max(0, Math.min(10, Number(fees[mode]) || 0));
    });
    updateFeeAssumptions(cleaned);
  };

  const handleRestoreDefaultFees = () => {
    setFees({ ...DEFAULT_FEE_ASSUMPTIONS });
    updateFeeAssumptions({ ...DEFAULT_FEE_ASSUMPTIONS });
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm flex items-start gap-3">
        <div className="w-11 h-11 rounded-2xl bg-navy-900 text-white flex items-center justify-center shrink-0">
          <SettingsIcon className="w-5 h-5 text-sky-300" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-navy-900 font-display">
            Simulation Settings &amp; Illustrative Assumptions
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Configure illustrative payment fee percentages, merchant demo profiles, or reset localStorage demo data.
          </p>
        </div>
      </div>

      {/* Configurable Illustrative Fee Assumptions */}
      <form
        onSubmit={handleSaveFees}
        className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-bold text-navy-900 flex items-center gap-2">
              <Sliders className="w-4 h-4 text-brand-600" />
              Configurable Illustrative Payment Cost Assumptions (%)
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              These numbers are strictly illustrative simulation parameters for the Payment Mix Optimizer. They are not official Paytm charges, and standard retail UPI P2M often attracts 0% MDR.
            </p>
          </div>
          <button
            type="button"
            onClick={handleRestoreDefaultFees}
            className="text-xs font-semibold text-slate-600 hover:text-navy-900 underline"
          >
            Restore Defaults
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {PAYMENT_MODES.map((mode) => (
            <div key={mode} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <label className="block text-xs font-bold text-navy-900 mb-1.5">{mode}</label>
              <div className="flex items-center gap-1">
                <input
                  type="number"
                  step="0.05"
                  min="0"
                  max="10"
                  value={fees[mode]}
                  onChange={(e) => setFees((prev) => ({ ...prev, [mode]: e.target.value }))}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-sm font-bold text-navy-900 tabular-nums"
                />
                <span className="text-xs font-bold text-slate-500">%</span>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold"
          >
            <Save className="w-4 h-4" />
            Save Illustrative Assumptions
          </button>
        </div>
      </form>

      {/* Merchant Profile Settings */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-4">
        <h3 className="text-base font-bold text-navy-900 flex items-center gap-2">
          <Store className="w-4 h-4 text-brand-600" />
          Demo Merchant Configurations
        </h3>
        <div className="space-y-3">
          {state.merchants.map((m) => (
            <div
              key={m.id}
              className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
            >
              <div>
                <p className="text-sm font-bold text-navy-900">{m.name}</p>
                <p className="text-xs text-slate-500">
                  {m.owner} • {m.city} • {m.upiHandle}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={m.soundboxActive}
                    onChange={(e) =>
                      updateMerchantNotes(m.id, { soundboxActive: e.target.checked })
                    }
                    className="rounded accent-blue-600"
                  />
                  Audio Soundbox Alert
                </label>
                <select
                  aria-label={`Primary language for ${m.name}`}
                  value={m.primaryLanguage}
                  onChange={(e) =>
                    updateMerchantNotes(m.id, { primaryLanguage: e.target.value })
                  }
                  className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold"
                >
                  <option value="hi">Hindi Preferred</option>
                  <option value="en">English Preferred</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Prototype Compliance & Reset */}
      <div className="bg-white rounded-2xl border border-rose-200 p-6 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <h3 className="text-sm font-bold text-navy-900 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-rose-600" />
            LocalStorage Sandbox &amp; Reset
          </h3>
          <p className="text-xs text-slate-600">
            Currently storing {state.transactions.length} simulated transactions locally in your browser. Resetting restores the baseline 3 merchants, 10 customers, and 30 transactions.
          </p>
        </div>
        <button
          type="button"
          onClick={resetDemoData}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shrink-0"
        >
          <RotateCcw className="w-4 h-4" />
          Reset All Demo Data
        </button>
      </div>
    </div>
  );
}
