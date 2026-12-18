import { PAYMENT_MODES } from '../data/demoData';

export function formatINR(value) {
  const num = Number(value) || 0;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(num);
}

export function formatDateTime(iso) {
  const d = new Date(iso);
  return d.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function filterTransactions(transactions, { merchantId = 'all', dateRange = '30d', mode = 'ALL', status = 'ALL' }) {
  const now = Date.now();
  const msInDay = 24 * 3600 * 1000;

  return transactions
    .filter((tx) => {
      if (merchantId !== 'all' && tx.merchantId !== merchantId) return false;
      if (mode !== 'ALL' && tx.mode !== mode) return false;
      if (status !== 'ALL' && tx.status !== status) return false;

      const txTime = new Date(tx.timestamp).getTime();
      const diffDays = (now - txTime) / msInDay;

      if (dateRange === '1d') return diffDays <= 1.05;
      if (dateRange === '7d') return diffDays <= 7.05;
      if (dateRange === '30d') return diffDays <= 30.05;
      return true;
    })
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
}

export function computeMetrics(transactions, feeAssumptions) {
  const totalCount = transactions.length;
  const successful = transactions.filter((t) => t.status === 'Success');
  const failed = transactions.filter((t) => t.status === 'Failed');

  const totalValue = transactions.reduce((sum, t) => sum + t.amount, 0);
  const successValue = successful.reduce((sum, t) => sum + t.amount, 0);
  const failedValue = failed.reduce((sum, t) => sum + t.amount, 0);

  const successRate = totalCount > 0 ? (successful.length / totalCount) * 100 : 0;
  const avgTicket = successful.length > 0 ? successValue / successful.length : 0;

  // Mode breakdown
  const byMode = PAYMENT_MODES.map((mode) => {
    const modeTxns = transactions.filter((t) => t.mode === mode);
    const modeSuccess = modeTxns.filter((t) => t.status === 'Success');
    const modeFailed = modeTxns.filter((t) => t.status === 'Failed');
    const volume = modeSuccess.reduce((s, t) => s + t.amount, 0);
    const attemptedVolume = modeTxns.reduce((s, t) => s + t.amount, 0);
    const count = modeTxns.length;
    const rate = count > 0 ? (modeSuccess.length / count) * 100 : 100;
    const failureRate = count > 0 ? (modeFailed.length / count) * 100 : 0;
    const feePct = Number(feeAssumptions?.[mode] ?? 0);
    const estimatedCost = (volume * feePct) / 100;

    return {
      mode,
      count,
      successCount: modeSuccess.length,
      failedCount: modeFailed.length,
      volume,
      attemptedVolume,
      shareCountPct: totalCount > 0 ? (count / totalCount) * 100 : 0,
      shareVolumePct: successValue > 0 ? (volume / successValue) * 100 : 0,
      successRate: rate,
      failureRate,
      feePct,
      estimatedCost,
    };
  });

  const totalEstimatedCost = byMode.reduce((sum, m) => sum + m.estimatedCost, 0);

  // Failure reason breakdown
  const reasonMap = {};
  failed.forEach((t) => {
    const r = t.failureReason || 'Unspecified Gateway Error';
    if (!reasonMap[r]) reasonMap[r] = { reason: r, count: 0, value: 0, modes: new Set() };
    reasonMap[r].count += 1;
    reasonMap[r].value += t.amount;
    reasonMap[r].modes.add(t.mode);
  });
  const failureReasons = Object.values(reasonMap)
    .map((item) => ({ ...item, modes: Array.from(item.modes).join(', ') }))
    .sort((a, b) => b.count - a.count);

  return {
    totalCount,
    successCount: successful.length,
    failedCount: failed.length,
    totalValue,
    successValue,
    failedValue,
    successRate,
    avgTicket,
    byMode,
    totalEstimatedCost,
    failureReasons,
  };
}

export function buildTrendSeries(transactions, dateRange = '7d') {
  const now = new Date();
  if (dateRange === '1d') {
    // 6 buckets of 4 hours
    const buckets = [
      { label: '00-04h', start: 0, end: 4 },
      { label: '04-08h', start: 4, end: 8 },
      { label: '08-12h', start: 8, end: 12 },
      { label: '12-16h', start: 12, end: 16 },
      { label: '16-20h', start: 16, end: 20 },
      { label: '20-24h', start: 20, end: 24 },
    ];
    return buckets.map((b) => {
      const items = transactions.filter((t) => {
        const d = new Date(t.timestamp);
        const h = d.getHours();
        return h >= b.start && h < b.end;
      });
      const successAmt = items.filter((t) => t.status === 'Success').reduce((s, t) => s + t.amount, 0);
      const failedAmt = items.filter((t) => t.status === 'Failed').reduce((s, t) => s + t.amount, 0);
      return {
        label: b.label,
        successVolume: successAmt,
        failedVolume: failedAmt,
        count: items.length,
      };
    });
  }

  if (dateRange === '30d') {
    // 4 weekly buckets
    const weeks = [
      { label: 'Week 1 (22-30d)', minDay: 21, maxDay: 31 },
      { label: 'Week 2 (15-21d)', minDay: 14, maxDay: 21 },
      { label: 'Week 3 (8-14d)', minDay: 7, maxDay: 14 },
      { label: 'This Week', minDay: 0, maxDay: 7 },
    ];
    return weeks.map((w) => {
      const items = transactions.filter((t) => {
        const diffDays = (now.getTime() - new Date(t.timestamp).getTime()) / (24 * 3600 * 1000);
        return diffDays >= w.minDay && diffDays < w.maxDay;
      });
      return {
        label: w.label,
        successVolume: items.filter((t) => t.status === 'Success').reduce((s, t) => s + t.amount, 0),
        failedVolume: items.filter((t) => t.status === 'Failed').reduce((s, t) => s + t.amount, 0),
        count: items.length,
      };
    });
  }

  // Default 7d: last 7 calendar days
  const days = [];
  for (let i = 6; i >= 0; i -= 1) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    const label = d.toLocaleDateString('en-IN', { weekday: 'short' });
    const items = transactions.filter((t) => t.timestamp.slice(0, 10) === key);
    days.push({
      label,
      successVolume: items.filter((t) => t.status === 'Success').reduce((s, t) => s + t.amount, 0),
      failedVolume: items.filter((t) => t.status === 'Failed').reduce((s, t) => s + t.amount, 0),
      count: items.length,
    });
  }
  return days;
}

export function computeMerchantScore(merchant, merchantTxns, customers) {
  const metrics = computeMetrics(merchantTxns, { UPI: 0 });
  const repeatCustomers = new Set(
    merchantTxns.filter((t) => t.status === 'Success').map((t) => t.customerId)
  );
  const customerVisits = {};
  merchantTxns.forEach((t) => {
    customerVisits[t.customerId] = (customerVisits[t.customerId] || 0) + 1;
  });
  const repeatCount = Object.values(customerVisits).filter((v) => v >= 2).length;
  const repeatPct = repeatCustomers.size > 0 ? (repeatCount / repeatCustomers.size) * 100 : 0;

  const activeModes = metrics.byMode.filter((m) => m.count > 0).length;
  const targetProgress = merchant ? Math.min(100, (metrics.successValue / (merchant.monthlyTarget * 0.35)) * 100) : 70;

  const score = Math.round(
    metrics.successRate * 0.45 +
      Math.min(100, repeatPct + 25) * 0.25 +
      (activeModes / 5) * 100 * 0.15 +
      targetProgress * 0.15
  );

  const merchantCustomers = customers.filter((c) => !merchant || c.primaryMerchantId === merchant.id);
  const hindiCustomers = merchantCustomers.filter((c) => c.preferredLanguage === 'hi').length;

  return {
    score: Math.min(98, Math.max(40, score)),
    repeatPct: Math.round(repeatPct),
    activeModes,
    hindiCustomers,
    totalLinkedCustomers: merchantCustomers.length,
  };
}

// Transparent Rule-Based Intelligence Engine (not a trained ML model)
export function generateRuleBasedRecommendations(state, merchantId = 'all', dateRange = '30d') {
  const scopedTxns = filterTransactions(state.transactions, { merchantId, dateRange });
  const metrics = computeMetrics(scopedTxns, state.feeAssumptions);
  const merchant = merchantId === 'all' ? null : state.merchants.find((m) => m.id === merchantId);
  const recommendations = [];

  // Rule 1: High Failure Rate per Payment Mode (> 15%)
  const highFailureModes = metrics.byMode.filter((m) => m.count >= 2 && m.failureRate >= 15);
  highFailureModes.forEach((m) => {
    const failedTxns = scopedTxns.filter((t) => t.mode === m.mode && t.status === 'Failed');
    const topReason = failedTxns[0]?.failureReason || 'Transient Gateway Timeout';
    recommendations.push({
      id: `rec-fail-${m.mode}-${merchantId}`,
      ruleId: 'RULE_MODE_FAILURE_THRESHOLD',
      priority: 'High',
      category: 'Acceptance Reliability',
      title: `Reduce ${m.mode} failures (${m.failureRate.toFixed(0)}% drop-off)`,
      reason: `${m.failedCount} of ${m.count} ${m.mode} attempts failed (${formatINR(
        failedTxns.reduce((s, t) => s + t.amount, 0)
      )} at risk), led by "${topReason}".`,
      suggestedAction:
        m.mode === 'Debit Card' || m.mode === 'Credit Card'
          ? `Enable 1-tap UPI QR fallback on the checkout screen whenever ${m.mode} 3DS OTP exceeds 20 seconds.`
          : m.mode === 'Wallet'
          ? 'Prompt customers with an instant UPI top-up or direct QR switch when wallet balance is low.'
          : 'Activate dual-PSP routing and voice-confirmed Soundbox alert for peak-hour retries.',
      expectedBenefit: `Recover ~60% of failed ${m.mode} volume (${formatINR(
        Math.round(failedTxns.reduce((s, t) => s + t.amount, 0) * 0.6)
      )} illustrative recovery).`,
      ruleExplanation: `Triggered because ${m.mode} failure rate (${m.failureRate.toFixed(1)}%) ≥ 15% threshold with ≥ 2 attempts.`,
    });
  });

  // Rule 2: Illustrative Payment Mix Cost Optimization (Non-zero fee modes > 25% of successful volume)
  const cardAndWallet = metrics.byMode.filter((m) => m.mode !== 'UPI' && m.feePct > 0);
  const costlyVolume = cardAndWallet.reduce((s, m) => s + m.volume, 0);
  const costlyShare = metrics.successValue > 0 ? (costlyVolume / metrics.successValue) * 100 : 0;
  const creditMode = metrics.byMode.find((m) => m.mode === 'Credit Card');

  if (costlyShare >= 25 && metrics.totalEstimatedCost > 0) {
    const shiftableShare = 0.25;
    const illustrativeSaving = Math.round(metrics.totalEstimatedCost * shiftableShare);
    recommendations.push({
      id: `rec-cost-mix-${merchantId}`,
      ruleId: 'RULE_ILLUSTRATIVE_FEE_MIX',
      priority: 'Opportunity',
      category: 'Payment Mix Cost',
      title: 'Optimize mid-ticket checkout mix with configurable fee simulator',
      reason: `${costlyShare.toFixed(0)}% of successful volume (${formatINR(
        costlyVolume
      )}) came through modes with non-zero illustrative fees (est. ${formatINR(
        Math.round(metrics.totalEstimatedCost)
      )} total${creditMode && creditMode.volume > 0 ? `, led by Credit Card at ${creditMode.feePct}%` : ''}).`,
      suggestedAction:
        'Offer prominent Scan & Pay UPI QR for tickets under ₹1,500 while retaining Card/Wallet options for high-ticket buyers.',
      expectedBenefit: `Estimated ~${formatINR(
        illustrativeSaving
      )} illustrative cost reduction if 25% of eligible tickets shift to 0%-assumption rails.`,
      ruleExplanation: `Triggered because non-zero-fee modes represent ${costlyShare.toFixed(1)}% (≥ 25% threshold). Uses configurable illustrative rates, not official tariffs.`,
    });
  }

  // Rule 3: Peak Evening / Rush-Hour Timeout Pattern
  const eveningFailures = scopedTxns.filter((t) => {
    const hr = new Date(t.timestamp).getHours();
    return t.status === 'Failed' && hr >= 18 && hr <= 21;
  });
  if (eveningFailures.length >= 2) {
    recommendations.push({
      id: `rec-peak-hour-${merchantId}`,
      ruleId: 'RULE_EVENING_PEAK_ANOMALY',
      priority: 'High',
      category: 'Peak-Hour Resilience',
      title: 'Mitigate 6 PM – 9 PM evening rush transaction drops',
      reason: `${eveningFailures.length} failed transactions occurred during 6–9 PM rush hours, risking queue abandonment.`,
      suggestedAction:
        'Keep a laminated backup static QR on the counter and use instant audio confirmation so staff do not wait on screen refreshes.',
      expectedBenefit: 'Faster queue clearance and fewer abandoned baskets during peak evening footfall.',
      ruleExplanation: `Triggered because ${eveningFailures.length} failures clustered between 18:00–21:00 (threshold ≥ 2).`,
    });
  }

  // Rule 4: Hindi / First-Time Digital User Friction (Connecting BhashaTrust)
  const linkedCustomers = state.customers.filter(
    (c) => merchantId === 'all' || c.primaryMerchantId === merchantId
  );
  const lowConfidenceHindi = linkedCustomers.filter(
    (c) => c.preferredLanguage === 'hi' && c.confidenceLevel < 75
  );
  if (lowConfidenceHindi.length >= 1) {
    recommendations.push({
      id: `rec-bhasha-bridge-${merchantId}`,
      ruleId: 'RULE_BHASHATRUST_CONFIDENCE_GAP',
      priority: 'Medium',
      category: 'Customer Digital Trust',
      title: `Onboard ${lowConfidenceHindi.length} hesitant Hindi-first customers via BhashaTrust`,
      reason: `${lowConfidenceHindi.map((c) => c.name).slice(0, 2).join(', ')} prefer Hindi and currently show <75% digital payment confidence.`,
      suggestedAction:
        'Share a 60-second Hindi voice-guided QR practice flow in BhashaTrust at the counter to build first-time trust.',
      expectedBenefit: 'Higher repeat digital adoption and reduced cash-handling friction at checkout.',
      ruleExplanation: `Triggered because ${lowConfidenceHindi.length} linked customer(s) have preferredLanguage='hi' and confidenceLevel < 75.`,
    });
  }

  // Rule 5: Repeat Customer Retention Opportunity
  const visitCounts = {};
  scopedTxns.filter((t) => t.status === 'Success').forEach((t) => {
    visitCounts[t.customerId] = (visitCounts[t.customerId] || 0) + 1;
  });
  const repeatCustomers = Object.values(visitCounts).filter((v) => v >= 2).length;
  const uniqueCustomers = Object.keys(visitCounts).length;
  const repeatShare = uniqueCustomers > 0 ? (repeatCustomers / uniqueCustomers) * 100 : 0;

  if (uniqueCustomers > 0 && repeatShare < 65) {
    recommendations.push({
      id: `rec-retention-${merchantId}`,
      ruleId: 'RULE_REPEAT_RETENTION_LIFT',
      priority: 'Medium',
      category: 'Merchant Retention',
      title: `Boost repeat customer rate from ${repeatShare.toFixed(0)}% toward 75%`,
      reason: `${uniqueCustomers - repeatCustomers} of ${uniqueCustomers} active buyers transacted only once in this period${
        merchant ? ` at ${merchant.name}` : ''
      }.`,
      suggestedAction:
        'Enable a simple 5-visit digital stamp milestone and weekly bill-pay reminder nudge via MoneyHabit.',
      expectedBenefit: 'Stronger merchant stickiness and predictable weekly recurring ticket volume.',
      ruleExplanation: `Triggered because repeat customer ratio (${repeatShare.toFixed(1)}%) is below 65% target.`,
    });
  }

  // Ensure at least 3 useful recommendations even on narrow filters
  if (recommendations.length === 0) {
    recommendations.push({
      id: `rec-healthy-${merchantId}`,
      ruleId: 'RULE_HEALTHY_BASELINE',
      priority: 'Opportunity',
      category: 'Growth Optimization',
      title: 'Maintain strong acceptance while growing repeat loyalty',
      reason: `Current success rate is ${metrics.successRate.toFixed(1)}% across ${metrics.totalCount} simulated transactions.`,
      suggestedAction:
        'Introduce a weekend repeat-buyer perk and keep BhashaTrust voice tips visible for new walk-in shoppers.',
      expectedBenefit: 'Sustained >90% payment acceptance and higher repeat customer engagement.',
      ruleExplanation: 'Baseline rule triggered when no high-severity failure or cost anomalies exceed thresholds.',
    });
  }

  return recommendations;
}

export function computeCrossModuleIntelligence(state) {
  const allMetrics = computeMetrics(state.transactions, state.feeAssumptions);
  const weeklyTxns = filterTransactions(state.transactions, { merchantId: 'all', dateRange: '7d' });
  const weeklyMetrics = computeMetrics(weeklyTxns, state.feeAssumptions);

  const avgConfidence =
    state.customers.reduce((s, c) => s + c.confidenceLevel, 0) / state.customers.length;
  const hindiShare =
    (state.customers.filter((c) => c.preferredLanguage === 'hi').length / state.customers.length) * 100;

  const activeCustomer =
    state.customers.find((c) => c.id === state.moneyHabit.activeCustomerId) || state.customers[0];

  const customerWeeklySpend = weeklyTxns
    .filter((t) => t.customerId === activeCustomer.id && t.status === 'Success')
    .reduce((s, t) => s + t.amount, 0);

  const totalSaved = state.moneyHabit.savingsGoals.reduce((s, g) => s + g.saved, 0);
  const totalGoalTarget = state.moneyHabit.savingsGoals.reduce((s, g) => s + g.target, 0);

  return {
    allMetrics,
    weeklyMetrics,
    avgConfidence: Math.round(avgConfidence),
    hindiShare: Math.round(hindiShare),
    activeCustomer,
    customerWeeklySpend,
    totalSaved,
    totalGoalTarget,
    recommendations: generateRuleBasedRecommendations(state, state.selectedMerchantId, '30d'),
  };
}
