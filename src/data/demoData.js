// Simulated Demo Data for Saarthi 360 Hackathon Prototype
// All merchants, customers, transactions, and fee assumptions are 100% simulated.

export const STORAGE_KEY = 'saarthi360_demo_state_v1';

export const PAYMENT_MODES = ['UPI', 'Debit Card', 'Credit Card', 'Wallet', 'Other'];

export const MODE_COLORS = {
  UPI: '#2563EB',
  'Debit Card': '#0EA5E9',
  'Credit Card': '#0B1F3A',
  Wallet: '#10B981',
  Other: '#6366F1',
};

export const DEFAULT_FEE_ASSUMPTIONS = {
  UPI: 0.0, // Illustrative default: standard retail UPI P2M often 0% MDR; editable for simulation
  'Debit Card': 0.65, // Illustrative estimate (%)
  'Credit Card': 1.85, // Illustrative estimate (%)
  Wallet: 1.1, // Illustrative estimate (%)
  Other: 1.25, // Illustrative estimate (%)
};

function hoursAgo(hours) {
  return new Date(Date.now() - hours * 3600 * 1000).toISOString();
}

function daysAgoAtHour(days, hour = 14) {
  const d = new Date();
  d.setDate(d.getDate() - days);
  d.setHours(hour, Math.floor((days * 17 + hour * 7) % 55), 0, 0);
  return d.toISOString();
}

export const INITIAL_MERCHANTS = [
  {
    id: 'm1',
    name: 'Sharma Kirana & Daily Needs',
    owner: 'Rajesh Sharma',
    category: 'Grocery & Kirana',
    city: 'Jaipur, RJ',
    upiHandle: 'sharmakirana@simpay',
    monthlyTarget: 85000,
    established: '2021',
    primaryLanguage: 'hi',
    soundboxActive: true,
    notes: 'High daily footfall; evening rush between 6 PM - 9 PM experiences occasional bank timeouts.',
  },
  {
    id: 'm2',
    name: 'Annapurna Tiffin & Bakery',
    owner: 'Meena Deshmukh',
    category: 'Food & Beverages',
    city: 'Indore, MP',
    upiHandle: 'annapurnatiffin@simpay',
    monthlyTarget: 65000,
    established: '2022',
    primaryLanguage: 'hi',
    soundboxActive: true,
    notes: 'Lunch & evening snack rush; wallet low-balance failures and debit card 3DS drops.',
  },
  {
    id: 'm3',
    name: 'Neha Fashion & Tailors',
    owner: 'Neha Patel',
    category: 'Apparel & Boutique',
    city: 'Surat, GJ',
    upiHandle: 'nehafashion@simpay',
    monthlyTarget: 120000,
    established: '2020',
    primaryLanguage: 'en',
    soundboxActive: false,
    notes: 'Higher average ticket size; heavy credit card usage drives higher illustrative processing cost.',
  },
];

export const INITIAL_CUSTOMERS = [
  {
    id: 'c1',
    name: 'Ramesh Kumar',
    phone: '98XXX-XX101',
    preferredLanguage: 'hi',
    segment: 'First-Time Digital User',
    primaryMerchantId: 'm1',
    visitsThisMonth: 5,
    bhashaLessonsDone: ['scan-qr', 'verify-name'],
    confidenceLevel: 68,
    weeklyBudget: 3500,
  },
  {
    id: 'c2',
    name: 'Sunita Devi',
    phone: '98XXX-XX102',
    preferredLanguage: 'hi',
    segment: 'Daily Essentials Shopper',
    primaryMerchantId: 'm1',
    visitsThisMonth: 7,
    bhashaLessonsDone: ['scan-qr', 'verify-name', 'pin-safety'],
    confidenceLevel: 82,
    weeklyBudget: 4000,
  },
  {
    id: 'c3',
    name: 'Amit Verma',
    phone: '98XXX-XX103',
    preferredLanguage: 'en',
    segment: 'Frequent UPI Commuter',
    primaryMerchantId: 'm2',
    visitsThisMonth: 6,
    bhashaLessonsDone: ['scan-qr', 'verify-name', 'pin-safety', 'scam-check'],
    confidenceLevel: 95,
    weeklyBudget: 5000,
  },
  {
    id: 'c4',
    name: 'Pooja Joshi',
    phone: '98XXX-XX104',
    preferredLanguage: 'hi',
    segment: 'Repeat Tiffin Subscriber',
    primaryMerchantId: 'm2',
    visitsThisMonth: 8,
    bhashaLessonsDone: ['scan-qr', 'verify-name'],
    confidenceLevel: 74,
    weeklyBudget: 3200,
  },
  {
    id: 'c5',
    name: 'Vikram Singh',
    phone: '98XXX-XX105',
    preferredLanguage: 'en',
    segment: 'Card-First Shopper',
    primaryMerchantId: 'm3',
    visitsThisMonth: 3,
    bhashaLessonsDone: ['scan-qr', 'verify-name', 'pin-safety', 'scam-check'],
    confidenceLevel: 92,
    weeklyBudget: 7500,
  },
  {
    id: 'c6',
    name: 'Kavita Yadav',
    phone: '98XXX-XX106',
    preferredLanguage: 'hi',
    segment: 'First-Time Digital User',
    primaryMerchantId: 'm1',
    visitsThisMonth: 2,
    bhashaLessonsDone: ['scan-qr'],
    confidenceLevel: 45,
    weeklyBudget: 2800,
  },
  {
    id: 'c7',
    name: 'Deepak Malhotra',
    phone: '98XXX-XX107',
    preferredLanguage: 'en',
    segment: 'Boutique Regular',
    primaryMerchantId: 'm3',
    visitsThisMonth: 4,
    bhashaLessonsDone: ['scan-qr', 'verify-name', 'pin-safety'],
    confidenceLevel: 88,
    weeklyBudget: 6500,
  },
  {
    id: 'c8',
    name: 'Anjali Gupta',
    phone: '98XXX-XX108',
    preferredLanguage: 'hi',
    segment: 'Value Saver',
    primaryMerchantId: 'm2',
    visitsThisMonth: 5,
    bhashaLessonsDone: ['scan-qr', 'verify-name', 'pin-safety'],
    confidenceLevel: 80,
    weeklyBudget: 3600,
  },
  {
    id: 'c9',
    name: 'Manoj Tiwari',
    phone: '98XXX-XX109',
    preferredLanguage: 'hi',
    segment: 'First-Time Digital User',
    primaryMerchantId: 'm1',
    visitsThisMonth: 1,
    bhashaLessonsDone: [],
    confidenceLevel: 30,
    weeklyBudget: 2500,
  },
  {
    id: 'c10',
    name: 'Ritu Kapoor',
    phone: '98XXX-XX110',
    preferredLanguage: 'en',
    segment: 'Boutique VIP',
    primaryMerchantId: 'm3',
    visitsThisMonth: 5,
    bhashaLessonsDone: ['scan-qr', 'verify-name', 'pin-safety', 'scam-check'],
    confidenceLevel: 96,
    weeklyBudget: 8000,
  },
];

// Exactly 30 realistic initial simulated transactions across 3 merchants, 10 customers, 5 modes
export const INITIAL_TRANSACTIONS = [
  // Today (day 0)
  { id: 'TXN-3001', merchantId: 'm1', customerId: 'c1', customerName: 'Ramesh Kumar', amount: 420, mode: 'UPI', status: 'Success', category: 'Groceries', timestamp: hoursAgo(2), failureReason: null, channel: 'BhashaTrust QR' },
  { id: 'TXN-3002', merchantId: 'm1', customerId: 'c2', customerName: 'Sunita Devi', amount: 890, mode: 'Debit Card', status: 'Failed', category: 'Groceries', timestamp: hoursAgo(3), failureReason: '3DS OTP Expired', channel: 'POS Terminal' },
  { id: 'TXN-3003', merchantId: 'm2', customerId: 'c3', customerName: 'Amit Verma', amount: 260, mode: 'UPI', status: 'Success', category: 'Food & Dining', timestamp: hoursAgo(4), failureReason: null, channel: 'Static QR' },
  { id: 'TXN-3004', merchantId: 'm3', customerId: 'c5', customerName: 'Vikram Singh', amount: 3450, mode: 'Credit Card', status: 'Success', category: 'Apparel', timestamp: hoursAgo(5), failureReason: null, channel: 'POS Terminal' },
  { id: 'TXN-3005', merchantId: 'm2', customerId: 'c4', customerName: 'Pooja Joshi', amount: 540, mode: 'Wallet', status: 'Failed', category: 'Food & Dining', timestamp: hoursAgo(6), failureReason: 'Insufficient Wallet Balance', channel: 'In-App QR' },

  // Yesterday (day 1)
  { id: 'TXN-3006', merchantId: 'm1', customerId: 'c6', customerName: 'Kavita Yadav', amount: 310, mode: 'UPI', status: 'Success', category: 'Groceries', timestamp: daysAgoAtHour(1, 19), failureReason: null, channel: 'Soundbox QR' },
  { id: 'TXN-3007', merchantId: 'm1', customerId: 'c2', customerName: 'Sunita Devi', amount: 1240, mode: 'UPI', status: 'Failed', category: 'Groceries', timestamp: daysAgoAtHour(1, 20), failureReason: 'Bank Server Timeout', channel: 'Soundbox QR' },
  { id: 'TXN-3008', merchantId: 'm2', customerId: 'c8', customerName: 'Anjali Gupta', amount: 380, mode: 'UPI', status: 'Success', category: 'Food & Dining', timestamp: daysAgoAtHour(1, 13), failureReason: null, channel: 'Static QR' },
  { id: 'TXN-3009', merchantId: 'm3', customerId: 'c10', customerName: 'Ritu Kapoor', amount: 4200, mode: 'Credit Card', status: 'Success', category: 'Apparel', timestamp: daysAgoAtHour(1, 17), failureReason: null, channel: 'POS Terminal' },
  { id: 'TXN-3010', merchantId: 'm1', customerId: 'c9', customerName: 'Manoj Tiwari', amount: 195, mode: 'Wallet', status: 'Success', category: 'Health & Daily Needs', timestamp: daysAgoAtHour(1, 11), failureReason: null, channel: 'In-App QR' },

  // 2 days ago
  { id: 'TXN-3011', merchantId: 'm1', customerId: 'c1', customerName: 'Ramesh Kumar', amount: 650, mode: 'UPI', status: 'Success', category: 'Groceries', timestamp: daysAgoAtHour(2, 18), failureReason: null, channel: 'Soundbox QR' },
  { id: 'TXN-3012', merchantId: 'm2', customerId: 'c4', customerName: 'Pooja Joshi', amount: 720, mode: 'Debit Card', status: 'Failed', category: 'Food & Dining', timestamp: daysAgoAtHour(2, 14), failureReason: '3DS OTP Expired', channel: 'POS Terminal' },
  { id: 'TXN-3013', merchantId: 'm3', customerId: 'c7', customerName: 'Deepak Malhotra', amount: 2850, mode: 'Credit Card', status: 'Success', category: 'Apparel', timestamp: daysAgoAtHour(2, 16), failureReason: null, channel: 'POS Terminal' },
  { id: 'TXN-3014', merchantId: 'm1', customerId: 'c2', customerName: 'Sunita Devi', amount: 520, mode: 'Debit Card', status: 'Success', category: 'Groceries', timestamp: daysAgoAtHour(2, 10), failureReason: null, channel: 'POS Terminal' },

  // 3-4 days ago
  { id: 'TXN-3015', merchantId: 'm2', customerId: 'c3', customerName: 'Amit Verma', amount: 440, mode: 'Wallet', status: 'Success', category: 'Food & Dining', timestamp: daysAgoAtHour(3, 13), failureReason: null, channel: 'In-App QR' },
  { id: 'TXN-3016', merchantId: 'm3', customerId: 'c5', customerName: 'Vikram Singh', amount: 1980, mode: 'Other', status: 'Failed', category: 'Apparel', timestamp: daysAgoAtHour(3, 19), failureReason: 'Bank Server Timeout', channel: 'NetBanking Link' },
  { id: 'TXN-3017', merchantId: 'm1', customerId: 'c6', customerName: 'Kavita Yadav', amount: 780, mode: 'UPI', status: 'Success', category: 'Utilities & Bills', timestamp: daysAgoAtHour(4, 15), failureReason: null, channel: 'Soundbox QR' },
  { id: 'TXN-3018', merchantId: 'm2', customerId: 'c8', customerName: 'Anjali Gupta', amount: 310, mode: 'UPI', status: 'Success', category: 'Food & Dining', timestamp: daysAgoAtHour(4, 12), failureReason: null, channel: 'Static QR' },
  { id: 'TXN-3019', merchantId: 'm3', customerId: 'c10', customerName: 'Ritu Kapoor', amount: 5100, mode: 'Credit Card', status: 'Success', category: 'Apparel', timestamp: daysAgoAtHour(4, 18), failureReason: null, channel: 'POS Terminal' },

  // 5-6 days ago (still in 7-day window)
  { id: 'TXN-3020', merchantId: 'm1', customerId: 'c1', customerName: 'Ramesh Kumar', amount: 340, mode: 'UPI', status: 'Success', category: 'Groceries', timestamp: daysAgoAtHour(5, 19), failureReason: null, channel: 'BhashaTrust QR' },
  { id: 'TXN-3021', merchantId: 'm1', customerId: 'c2', customerName: 'Sunita Devi', amount: 1120, mode: 'Debit Card', status: 'Failed', category: 'Groceries', timestamp: daysAgoAtHour(5, 20), failureReason: 'Daily Limit Reached', channel: 'POS Terminal' },
  { id: 'TXN-3022', merchantId: 'm2', customerId: 'c4', customerName: 'Pooja Joshi', amount: 490, mode: 'Wallet', status: 'Success', category: 'Food & Dining', timestamp: daysAgoAtHour(6, 13), failureReason: null, channel: 'In-App QR' },
  { id: 'TXN-3023', merchantId: 'm3', customerId: 'c7', customerName: 'Deepak Malhotra', amount: 2150, mode: 'UPI', status: 'Success', category: 'Apparel', timestamp: daysAgoAtHour(6, 17), failureReason: null, channel: 'Static QR' },

  // 9-25 days ago (Monthly 30D window)
  { id: 'TXN-3024', merchantId: 'm1', customerId: 'c1', customerName: 'Ramesh Kumar', amount: 560, mode: 'UPI', status: 'Success', category: 'Groceries', timestamp: daysAgoAtHour(9, 18), failureReason: null, channel: 'Soundbox QR' },
  { id: 'TXN-3025', merchantId: 'm2', customerId: 'c3', customerName: 'Amit Verma', amount: 615, mode: 'Credit Card', status: 'Failed', category: 'Food & Dining', timestamp: daysAgoAtHour(11, 20), failureReason: 'Issuer Decline', channel: 'POS Terminal' },
  { id: 'TXN-3026', merchantId: 'm3', customerId: 'c5', customerName: 'Vikram Singh', amount: 3900, mode: 'Other', status: 'Success', category: 'Apparel', timestamp: daysAgoAtHour(14, 16), failureReason: null, channel: 'Payment Link' },
  { id: 'TXN-3027', merchantId: 'm1', customerId: 'c2', customerName: 'Sunita Devi', amount: 940, mode: 'Other', status: 'Success', category: 'Utilities & Bills', timestamp: daysAgoAtHour(16, 11), failureReason: null, channel: 'RuPay PayLater' },
  { id: 'TXN-3028', merchantId: 'm2', customerId: 'c8', customerName: 'Anjali Gupta', amount: 425, mode: 'UPI', status: 'Success', category: 'Food & Dining', timestamp: daysAgoAtHour(19, 13), failureReason: null, channel: 'Static QR' },
  { id: 'TXN-3029', merchantId: 'm3', customerId: 'c10', customerName: 'Ritu Kapoor', amount: 4650, mode: 'Debit Card', status: 'Success', category: 'Apparel', timestamp: daysAgoAtHour(22, 15), failureReason: null, channel: 'POS Terminal' },
  { id: 'TXN-3030', merchantId: 'm1', customerId: 'c6', customerName: 'Kavita Yadav', amount: 480, mode: 'UPI', status: 'Success', category: 'Health & Daily Needs', timestamp: daysAgoAtHour(25, 19), failureReason: null, channel: 'Soundbox QR' },
];

export const INITIAL_MONEY_HABIT = {
  activeCustomerId: 'c1',
  weeklyBudget: 4000,
  monthlyBudget: 16000,
  billReminders: [
    { id: 'bill-1', title: 'Electricity Bill (DISCOM)', amount: 1450, dueInDays: 3, category: 'Utilities & Bills', paid: false },
    { id: 'bill-2', title: 'Mobile Prepaid Plan', amount: 299, dueInDays: 5, category: 'Utilities & Bills', paid: false },
    { id: 'bill-3', title: 'LPG Cylinder Refill', amount: 850, dueInDays: 8, category: 'Groceries', paid: false },
    { id: 'bill-4', title: 'Home Wi-Fi Broadband', amount: 599, dueInDays: 12, category: 'Utilities & Bills', paid: true },
  ],
  savingsGoals: [
    { id: 'goal-1', title: 'Emergency Rainy-Day Cushion', target: 10000, saved: 6200, weeklyTarget: 500 },
    { id: 'goal-2', title: 'Family Festival & Travel Fund', target: 6000, saved: 2800, weeklyTarget: 350 },
    { id: 'goal-3', title: 'Home Appliance Upgrade', target: 8000, saved: 3400, weeklyTarget: 400 },
  ],
  challenges: [
    { id: 'ch-1', title: 'Track Every Digital Payment This Week', rewardText: '+15 Confidence Pts', completed: true },
    { id: 'ch-2', title: 'Keep Dining Out Under ₹1,000', rewardText: 'Weekly Habit Badge', completed: false },
    { id: 'ch-3', title: 'Transfer ₹300 to Emergency Cushion', rewardText: 'Savings Streak x3', completed: false },
  ],
};

export const INITIAL_BHASHA_PROGRESS = {
  language: 'hi',
  completedSimulatedPayments: 3,
  voiceEnabled: true,
  safetyTipsRead: ['verify-merchant', 'never-share-pin'],
  lastSimulatedTxnId: null,
};

export function createInitialState() {
  return {
    version: 1,
    selectedMerchantId: 'all', // 'all' or 'm1' | 'm2' | 'm3'
    merchants: JSON.parse(JSON.stringify(INITIAL_MERCHANTS)),
    customers: JSON.parse(JSON.stringify(INITIAL_CUSTOMERS)),
    transactions: JSON.parse(JSON.stringify(INITIAL_TRANSACTIONS)),
    feeAssumptions: { ...DEFAULT_FEE_ASSUMPTIONS },
    moneyHabit: JSON.parse(JSON.stringify(INITIAL_MONEY_HABIT)),
    bhashaTrust: JSON.parse(JSON.stringify(INITIAL_BHASHA_PROGRESS)),
    appliedRecommendationIds: [],
    lastUpdated: new Date().toISOString(),
  };
}
