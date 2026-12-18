import React, { createContext, useContext, useEffect, useState } from 'react';
import { createInitialState, STORAGE_KEY } from '../data/demoData';

const SaarthiContext = createContext(null);

function loadPersistedState() {
  const fallback = createInitialState();
  try {
    if (typeof window === 'undefined' || !window.localStorage) return fallback;
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (
      !parsed ||
      parsed.version !== 1 ||
      !Array.isArray(parsed.transactions) ||
      !Array.isArray(parsed.merchants) ||
      !Array.isArray(parsed.customers)
    ) {
      return fallback;
    }
    return {
      ...fallback,
      ...parsed,
      feeAssumptions: { ...fallback.feeAssumptions, ...(parsed.feeAssumptions || {}) },
      moneyHabit: { ...fallback.moneyHabit, ...(parsed.moneyHabit || {}) },
      bhashaTrust: { ...fallback.bhashaTrust, ...(parsed.bhashaTrust || {}) },
      appliedRecommendationIds: Array.isArray(parsed.appliedRecommendationIds)
        ? parsed.appliedRecommendationIds
        : [],
    };
  } catch {
    return fallback;
  }
}

export function SaarthiProvider({ children }) {
  const [state, setState] = useState(() => loadPersistedState());
  const [activePage, setActivePage] = useState('overview');
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in sandboxed browsers
    }
  }, [state]);

  const showToast = (message, type = 'success') => {
    const id = Date.now();
    setToast({ id, message, type });
    setTimeout(() => {
      setToast((prev) => (prev && prev.id === id ? null : prev));
    }, 4200);
  };

  const setSelectedMerchantId = (merchantId) => {
    setState((prev) => ({
      ...prev,
      selectedMerchantId: merchantId,
    }));
  };

  const addSimulatedTransaction = ({
    merchantId,
    customerId,
    amount,
    mode = 'UPI',
    status = 'Success',
    failureReason = null,
    category = 'Groceries',
    channel = 'BhashaTrust QR',
    fromBhashaTrust = false,
  }) => {
    const numericAmount = Math.max(1, Math.round(Number(amount) || 0));
    const customer = state.customers.find((c) => c.id === customerId) || state.customers[0];
    const newId = `TXN-${3001 + state.transactions.length}`;
    const newTxn = {
      id: newId,
      merchantId: merchantId || state.merchants[0].id,
      customerId: customer.id,
      customerName: customer.name,
      amount: numericAmount,
      mode,
      status,
      category,
      timestamp: new Date().toISOString(),
      failureReason: status === 'Failed' ? failureReason || 'Simulated Gateway Timeout' : null,
      channel,
    };

    setState((prev) => ({
      ...prev,
      transactions: [newTxn, ...prev.transactions],
      customers: prev.customers.map((c) => {
        if (c.id !== customer.id) return c;
        return {
          ...c,
          visitsThisMonth: status === 'Success' ? c.visitsThisMonth + 1 : c.visitsThisMonth,
          confidenceLevel:
            fromBhashaTrust && status === 'Success'
              ? Math.min(100, c.confidenceLevel + 6)
              : c.confidenceLevel,
        };
      }),
      bhashaTrust: fromBhashaTrust
        ? {
            ...prev.bhashaTrust,
            completedSimulatedPayments:
              status === 'Success'
                ? prev.bhashaTrust.completedSimulatedPayments + 1
                : prev.bhashaTrust.completedSimulatedPayments,
            lastSimulatedTxnId: newId,
          }
        : prev.bhashaTrust,
      lastUpdated: new Date().toISOString(),
    }));

    return newTxn;
  };

  const toggleRecommendationApplied = (recId) => {
    setState((prev) => {
      const exists = prev.appliedRecommendationIds.includes(recId);
      const nextIds = exists
        ? prev.appliedRecommendationIds.filter((id) => id !== recId)
        : [...prev.appliedRecommendationIds, recId];
      return {
        ...prev,
        appliedRecommendationIds: nextIds,
        lastUpdated: new Date().toISOString(),
      };
    });
  };

  const updateFeeAssumptions = (updatedFees) => {
    setState((prev) => ({
      ...prev,
      feeAssumptions: { ...prev.feeAssumptions, ...updatedFees },
      lastUpdated: new Date().toISOString(),
    }));
    showToast('Illustrative fee assumptions updated across all calculators.');
  };

  const setBhashaLanguage = (language) => {
    setState((prev) => ({
      ...prev,
      bhashaTrust: { ...prev.bhashaTrust, language },
    }));
  };

  const setVoiceEnabled = (voiceEnabled) => {
    setState((prev) => ({
      ...prev,
      bhashaTrust: { ...prev.bhashaTrust, voiceEnabled },
    }));
  };

  const markTipRead = (tipId) => {
    setState((prev) => {
      if (prev.bhashaTrust.safetyTipsRead.includes(tipId)) return prev;
      return {
        ...prev,
        bhashaTrust: {
          ...prev.bhashaTrust,
          safetyTipsRead: [...prev.bhashaTrust.safetyTipsRead, tipId],
        },
      };
    });
  };

  // MoneyHabit mutations
  const setActiveMoneyCustomer = (customerId) => {
    const cust = state.customers.find((c) => c.id === customerId);
    setState((prev) => ({
      ...prev,
      moneyHabit: {
        ...prev.moneyHabit,
        activeCustomerId: customerId,
        weeklyBudget: cust ? cust.weeklyBudget : prev.moneyHabit.weeklyBudget,
      },
    }));
  };

  const updateWeeklyBudget = (weeklyBudget) => {
    const num = Math.max(500, Number(weeklyBudget) || 500);
    setState((prev) => ({
      ...prev,
      moneyHabit: {
        ...prev.moneyHabit,
        weeklyBudget: num,
        monthlyBudget: num * 4,
      },
    }));
  };

  const toggleBillPaid = (billId) => {
    setState((prev) => ({
      ...prev,
      moneyHabit: {
        ...prev.moneyHabit,
        billReminders: prev.moneyHabit.billReminders.map((b) =>
          b.id === billId ? { ...b, paid: !b.paid } : b
        ),
      },
    }));
  };

  const addBillReminder = ({ title, amount, dueInDays, category }) => {
    const newBill = {
      id: `bill-${Date.now()}`,
      title: title.trim(),
      amount: Math.max(10, Number(amount) || 100),
      dueInDays: Math.max(1, Number(dueInDays) || 5),
      category: category || 'Utilities & Bills',
      paid: false,
    };
    setState((prev) => ({
      ...prev,
      moneyHabit: {
        ...prev.moneyHabit,
        billReminders: [newBill, ...prev.moneyHabit.billReminders],
      },
    }));
    showToast(`Added reminder: ${newBill.title}`);
  };

  const contributeToGoal = (goalId, amount) => {
    const addAmt = Math.max(50, Number(amount) || 100);
    setState((prev) => ({
      ...prev,
      moneyHabit: {
        ...prev.moneyHabit,
        savingsGoals: prev.moneyHabit.savingsGoals.map((g) =>
          g.id === goalId ? { ...g, saved: Math.min(g.target, g.saved + addAmt) } : g
        ),
      },
    }));
    showToast(`Added ₹${addAmt} to your simulated savings goal.`);
  };

  const addSavingsGoal = ({ title, target, weeklyTarget }) => {
    const goal = {
      id: `goal-${Date.now()}`,
      title: title.trim(),
      target: Math.max(500, Number(target) || 5000),
      saved: 0,
      weeklyTarget: Math.max(50, Number(weeklyTarget) || 250),
    };
    setState((prev) => ({
      ...prev,
      moneyHabit: {
        ...prev.moneyHabit,
        savingsGoals: [...prev.moneyHabit.savingsGoals, goal],
      },
    }));
    showToast(`Created goal: ${goal.title}`);
  };

  const toggleChallenge = (challengeId) => {
    setState((prev) => ({
      ...prev,
      moneyHabit: {
        ...prev.moneyHabit,
        challenges: prev.moneyHabit.challenges.map((ch) =>
          ch.id === challengeId ? { ...ch, completed: !ch.completed } : ch
        ),
      },
    }));
  };

  const updateMerchantNotes = (merchantId, updates) => {
    setState((prev) => ({
      ...prev,
      merchants: prev.merchants.map((m) => (m.id === merchantId ? { ...m, ...updates } : m)),
      lastUpdated: new Date().toISOString(),
    }));
    showToast('Merchant configuration saved.');
  };

  const resetDemoData = () => {
    const fresh = createInitialState();
    setState(fresh);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      // Ignore
    }
    showToast('All demo data reset to initial 3 merchants, 10 customers & 30 transactions.', 'info');
  };

  return (
    <SaarthiContext.Provider
      value={{
        state,
        activePage,
        setActivePage,
        toast,
        showToast,
        setSelectedMerchantId,
        addSimulatedTransaction,
        toggleRecommendationApplied,
        updateFeeAssumptions,
        setBhashaLanguage,
        setVoiceEnabled,
        markTipRead,
        setActiveMoneyCustomer,
        updateWeeklyBudget,
        toggleBillPaid,
        addBillReminder,
        contributeToGoal,
        addSavingsGoal,
        toggleChallenge,
        updateMerchantNotes,
        resetDemoData,
      }}
    >
      {children}
    </SaarthiContext.Provider>
  );
}

export function useSaarthi() {
  const ctx = useContext(SaarthiContext);
  if (!ctx) throw new Error('useSaarthi must be used inside SaarthiProvider');
  return ctx;
}
