import React, { useState } from 'react';
import {
  Languages,
  Volume2,
  VolumeX,
  QrCode,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Store,
  AlertTriangle,
  Lock,
} from 'lucide-react';
import { useSaarthi } from '../context/SaarthiContext';
import { formatINR } from '../utils/analyticsEngine';

const COPY = {
  en: {
    badge: 'Supporting Module • Challenge 2: The Next 100M Indians Online (Simulated)',
    title: 'BhashaTrust — Tier 3 & Tier 4 Digital Payment Confidence',
    subtitle: 'Hindi & regional-language guidance, simple payment education, voice assistance, and a safe simulated QR experience. No real money or bank details are ever used.',
    stepLabels: ['1. Language', '2. Learn', '3. Amount', '4. Confirm', '5. Result'],
    voiceOn: 'Voice Guide ON',
    voiceOff: 'Voice Guide OFF',
    speakBtn: 'Listen to Guide',
    step1Title: 'Choose Your Preferred Language & Store',
    step1Desc: 'Pick Hindi or English for big, clear instructions and optional voice guidance.',
    whoPaying: 'Select Demo Customer Profile',
    whichMerchant: 'Select Shop / Merchant QR',
    continueBtn: 'Continue',
    backBtn: 'Back',
    step2Title: 'How Digital QR Payments Work (3 Easy Steps)',
    step2Lessons: [
      {
        title: '1. Scan & Check Shop Name',
        desc: 'Always check that the merchant name on your screen matches the shopkeeper’s board.',
      },
      {
        title: '2. Enter Only the Bill Amount',
        desc: 'You only type your PIN to SEND money — never enter a PIN to RECEIVE money.',
      },
      {
        title: '3. Wait for Green Tick & Sound',
        desc: 'Once confirmed, show the green receipt or listen for the merchant Soundbox alert.',
      },
    ],
    safetyTitle: 'Important Safety Rules',
    safetyTips: [
      { id: 'verify-merchant', text: 'Never share your OTP, UPI PIN, or ATM CVV with anyone on phone or WhatsApp.' },
      { id: 'never-share-pin', text: 'This demo is 100% simulated — do not enter any real banking credentials.' },
    ],
    step3Title: 'Enter Simulated Payment Amount',
    step3Desc: 'Tap a quick amount or type any test value to pay the selected demo shop.',
    amountLabel: 'Simulated Amount (₹)',
    modeLabel: 'Simulated Payment Method',
    outcomeLabel: 'Demo Simulation Mode',
    outcomeSuccess: 'Normal Success Flow',
    outcomeFail: 'Test Network Failure Flow',
    step4Title: 'Confirm Simulated Payment Details',
    step4Desc: 'Double-check shop name and amount before tapping Confirm.',
    confirmPayBtn: 'Confirm Simulated Payment',
    step5SuccessTitle: 'Simulated Payment Successful!',
    step5FailTitle: 'Simulated Payment Failed',
    step5SuccessMsg: 'Great job! This simulated payment has been synced live to MerchantOS & MoneyHabit.',
    step5FailMsg: 'Bank server timed out in simulation. No money was deducted. Try UPI fallback or retry.',
    viewInMerchantOS: 'View Updated Analytics in MerchantOS',
    payAgain: 'Practice Another Payment',
    voiceTexts: {
      1: 'Welcome to BhashaTrust. Please select your language, customer profile, and shop to begin.',
      2: 'Step two. Always verify the shop name before paying, and never share your PIN or OTP with anyone.',
      3: 'Step three. Enter the bill amount you want to practice paying.',
      4: 'Step four. Check the shop name and amount carefully, then press Confirm Simulated Payment.',
      5: 'Your simulated payment demo is complete. You can now inspect the live update inside Merchant O S.',
    },
  },
  hi: {
    badge: 'सपोर्टिंग मॉड्यूल • चुनौती 2: अगले 10 करोड़ भारतीय ऑनलाइन (सिमुलेटेड)',
    title: 'भाषाट्रस्ट (BhashaTrust) — टियर 3 और टियर 4 शहरों के लिए आसान डिजिटल भुगतान',
    subtitle: 'हिन्दी व क्षेत्रीय भाषा में मार्गदर्शन, सरल शिक्षा, आवाज़ सहायता और सुरक्षित सिमुलेटेड भुगतान अनुभव। कोई असली पैसा या बैंक विवरण नहीं लिया जाता।',
    stepLabels: ['1. भाषा चुनें', '2. सीखें', '3. राशि डालें', '4. पुष्टि करें', '5. परिणाम'],
    voiceOn: 'आवाज़ गाइड चालू',
    voiceOff: 'आवाज़ गाइड बंद',
    speakBtn: 'आवाज़ में सुनें',
    step1Title: 'अपनी भाषा और दुकान चुनें',
    step1Desc: 'बड़े और साफ़ बटन के लिए हिन्दी या अंग्रेज़ी चुनें।',
    whoPaying: 'डेमो ग्राहक चुनें',
    whichMerchant: 'दुकान / मर्चेंट QR चुनें',
    continueBtn: 'आगे बढ़ें',
    backBtn: 'पीछे जाएँ',
    step2Title: 'डिजिटल QR भुगतान कैसे काम करता है (3 आसान कदम)',
    step2Lessons: [
      {
        title: '1. QR स्कैन करें और दुकान का नाम जांचें',
        desc: 'भुगतान करने से पहले स्क्रीन पर दुकान का सही नाम जरूर देखें।',
      },
      {
        title: '2. केवल बिल की राशि डालें',
        desc: 'PIN हमेशा पैसे भेजने के लिए होता है — पैसे मंगाने के लिए कभी PIN न डालें।',
      },
      {
        title: '3. हरा टिक और साउंडबॉक्स अलर्ट देखें',
        desc: 'सफल होने पर स्क्रीन का हरा निशान दुकानदार को दिखाएँ।',
      },
    ],
    safetyTitle: 'ज़रूरी सुरक्षा नियम',
    safetyTips: [
      { id: 'verify-merchant', text: 'अपना OTP, UPI PIN या कार्ड नंबर किसी भी कॉल या मैसेज पर साझा न करें।' },
      { id: 'never-share-pin', text: 'यह 100% सिमुलेटेड डेमो है — यहाँ असली बैंक पासवर्ड कभी न डालें।' },
    ],
    step3Title: 'सिमुलेटेड भुगतान राशि दर्ज करें',
    step3Desc: 'दुकान को अभ्यास भुगतान करने के लिए राशि चुनें या लिखें।',
    amountLabel: 'सिमुलेटेड राशि (₹)',
    modeLabel: 'भुगतान का तरीका',
    outcomeLabel: 'डेमो परीक्षण मोड',
    outcomeSuccess: 'सफल भुगतान डेमो',
    outcomeFail: 'असफल / नेटवर्क समस्या डेमो',
    step4Title: 'भुगतान विवरण की पुष्टि करें',
    step4Desc: 'दुकान का नाम और राशि ध्यान से जांचें और पुष्टि करें।',
    confirmPayBtn: 'सिमुलेटेड भुगतान पूरा करें',
    step5SuccessTitle: 'सिमुलेटेड भुगतान सफल रहा!',
    step5FailTitle: 'सिमुलेटेड भुगतान असफल रहा',
    step5SuccessMsg: 'बहुत बढ़िया! यह डेमो लेनदेन तुरंत MerchantOS और MoneyHabit में अपडेट हो गया है।',
    step5FailMsg: 'डेमो नेटवर्क टाइमआउट के कारण भुगतान रुका। कोई असली पैसा नहीं कटा। कृपया पुनः प्रयास करें।',
    viewInMerchantOS: 'MerchantOS में अपडेट देखें',
    payAgain: 'एक और अभ्यास भुगतान करें',
    voiceTexts: {
      1: 'भाषाट्रस्ट में आपका स्वागत है। कृपया अपनी भाषा और दुकान चुनें।',
      2: 'दूसरा कदम। भुगतान से पहले दुकान का नाम जांचें और अपना पिन या ओटीपी किसी को न बताएं।',
      3: 'तीसरा कदम। अभ्यास के लिए बिल की राशि दर्ज करें।',
      4: 'चौथा कदम। दुकान का नाम और राशि जांचकर भुगतान की पुष्टि करें।',
      5: 'सिमुलेटेड भुगतान पूरा हो गया है। अब आप मर्चेंट ओ एस में लाइव बदलाव देख सकते हैं।',
    },
  },
};

export function BhashaTrustPage() {
  const {
    state,
    setBhashaLanguage,
    setVoiceEnabled,
    markTipRead,
    addSimulatedTransaction,
    setSelectedMerchantId,
    setActivePage,
    showToast,
  } = useSaarthi();

  const lang = state.bhashaTrust.language || 'hi';
  const t = COPY[lang] || COPY.en;

  const [step, setStep] = useState(1);
  const [customerId, setCustomerId] = useState(state.customers[0].id);
  const [merchantId, setMerchantId] = useState(
    state.selectedMerchantId !== 'all' ? state.selectedMerchantId : state.merchants[0].id
  );
  const [amount, setAmount] = useState(350);
  const [mode, setMode] = useState('UPI');
  const [simulateFailure, setSimulateFailure] = useState(false);
  const [lastTxn, setLastTxn] = useState(null);

  const selectedMerchant = state.merchants.find((m) => m.id === merchantId) || state.merchants[0];
  const selectedCustomer = state.customers.find((c) => c.id === customerId) || state.customers[0];

  const speechSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;

  const speakText = (text) => {
    if (!speechSupported || !state.bhashaTrust.voiceEnabled) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang === 'hi' ? 'hi-IN' : 'en-IN';
      utterance.rate = 0.95;
      window.speechSynthesis.speak(utterance);
    } catch {
      // Ignore speech synthesis errors in restricted environments
    }
  };

  const goToStep = (nextStep) => {
    setStep(nextStep);
    if (state.bhashaTrust.voiceEnabled && t.voiceTexts[nextStep]) {
      speakText(t.voiceTexts[nextStep]);
    }
  };

  const handleConfirmPayment = () => {
    const txn = addSimulatedTransaction({
      merchantId: selectedMerchant.id,
      customerId: selectedCustomer.id,
      amount: Math.max(10, Number(amount) || 100),
      mode,
      status: simulateFailure ? 'Failed' : 'Success',
      failureReason: simulateFailure ? 'Bank Server Timeout (Simulated)' : null,
      category: selectedMerchant.category.includes('Food') ? 'Food & Dining' : 'Groceries',
      channel: 'BhashaTrust Guided QR',
      fromBhashaTrust: true,
    });
    setLastTxn(txn);
    setSelectedMerchantId(selectedMerchant.id);
    goToStep(5);
    showToast(
      txn.status === 'Success'
        ? `BhashaTrust demo txn ${txn.id} (${formatINR(txn.amount)}) synced to MerchantOS!`
        : `Simulated failure ${txn.id} logged for MerchantOS failure analytics.`,
      txn.status === 'Success' ? 'success' : 'info'
    );
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header & Language / Voice Controls */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 text-brand-700 text-xs font-bold border border-blue-100">
              <Languages className="w-3.5 h-3.5" />
              {t.badge}
            </span>
            <h2 className="mt-2 text-xl sm:text-2xl font-extrabold text-navy-900 font-display">
              {t.title}
            </h2>
            <p className="mt-1 text-sm text-slate-600">{t.subtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {/* Language Pills */}
            <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
              <button
                type="button"
                onClick={() => setBhashaLanguage('hi')}
                className={`px-3.5 py-2 rounded-lg text-sm font-bold transition-all ${
                  lang === 'hi'
                    ? 'bg-navy-900 text-white shadow-sm'
                    : 'text-slate-700 hover:text-navy-900'
                }`}
              >
                हिन्दी
              </button>
              <button
                type="button"
                onClick={() => setBhashaLanguage('en')}
                className={`px-3.5 py-2 rounded-lg text-sm font-bold transition-all ${
                  lang === 'en'
                    ? 'bg-navy-900 text-white shadow-sm'
                    : 'text-slate-700 hover:text-navy-900'
                }`}
              >
                English
              </button>
            </div>

            <button
              type="button"
              onClick={() => setVoiceEnabled(!state.bhashaTrust.voiceEnabled)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition-colors ${
                state.bhashaTrust.voiceEnabled
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : 'bg-slate-100 text-slate-600 border-slate-200'
              }`}
            >
              {state.bhashaTrust.voiceEnabled ? (
                <Volume2 className="w-4 h-4" />
              ) : (
                <VolumeX className="w-4 h-4" />
              )}
              {state.bhashaTrust.voiceEnabled ? t.voiceOn : t.voiceOff}
            </button>
          </div>
        </div>

        {/* Sandbox Safety Banner */}
        <div className="mt-4 px-4 py-2.5 rounded-xl bg-amber-50 border border-amber-200 flex items-center gap-2.5 text-xs text-amber-900 font-medium">
          <Lock className="w-4 h-4 text-amber-700 shrink-0" />
          <span>
            {lang === 'hi'
              ? 'सुरक्षित सैंडबॉक्स: यह केवल अभ्यास के लिए है। कोई असली लेनदेन या बैंक PIN नहीं लिया जाता।'
              : 'Safe Practice Sandbox: No real money is moved and no real banking credentials or PINs are collected.'}
          </span>
        </div>

        {/* 5-Step Progress Indicator */}
        <div className="mt-5 grid grid-cols-5 gap-2">
          {t.stepLabels.map((label, idx) => {
            const num = idx + 1;
            const active = step === num;
            const done = step > num;
            return (
              <button
                key={label}
                type="button"
                onClick={() => num <= step && goToStep(num)}
                className={`py-2 px-2 rounded-xl text-center text-[11px] sm:text-xs font-bold border transition-all ${
                  active
                    ? 'bg-brand-600 text-white border-brand-600 shadow-sm'
                    : done
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200 cursor-pointer'
                    : 'bg-slate-50 text-slate-400 border-slate-200 cursor-default'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Guided Step Card */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm">
        <div className="flex items-center justify-between gap-2 mb-5">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-600">
            Step {step} / 5
          </span>
          {speechSupported && (
            <button
              type="button"
              onClick={() => speakText(t.voiceTexts[step])}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-brand-700 text-xs font-bold"
            >
              <Volume2 className="w-4 h-4" />
              {t.speakBtn}
            </button>
          )}
        </div>

        {/* STEP 1: SELECT LANGUAGE, CUSTOMER & MERCHANT */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold text-navy-900">{t.step1Title}</h3>
              <p className="text-sm text-slate-600 mt-1">{t.step1Desc}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/70">
                <label className="block text-xs font-bold text-navy-900 mb-2">
                  {t.whoPaying}
                </label>
                <select
                  value={customerId}
                  onChange={(e) => setCustomerId(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-navy-900"
                >
                  {state.customers.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({c.preferredLanguage === 'hi' ? 'हिन्दी' : 'English'} • {c.confidenceLevel}% conf.)
                    </option>
                  ))}
                </select>
              </div>

              <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/70">
                <label className="block text-xs font-bold text-navy-900 mb-2">
                  {t.whichMerchant}
                </label>
                <select
                  value={merchantId}
                  onChange={(e) => setMerchantId(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-navy-900"
                >
                  {state.merchants.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name} ({m.city})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => goToStep(2)}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-brand-600 hover:bg-brand-700 text-white text-base font-bold shadow-md transition-colors"
              >
                {t.continueBtn}
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: LEARN HOW DIGITAL PAYMENTS WORK + SAFETY TIPS */}
        {step === 2 && (
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-navy-900">{t.step2Title}</h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {t.step2Lessons.map((lesson) => (
                <div
                  key={lesson.title}
                  className="p-4 rounded-2xl border border-blue-100 bg-blue-50/50 space-y-2"
                >
                  <p className="text-sm font-bold text-navy-900">{lesson.title}</p>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{lesson.desc}</p>
                </div>
              ))}
            </div>

            <div className="p-5 rounded-2xl border border-emerald-200 bg-emerald-50/50 space-y-3">
              <h4 className="text-sm font-bold text-emerald-900 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                {t.safetyTitle}
              </h4>
              <div className="space-y-2">
                {t.safetyTips.map((tip) => {
                  const read = state.bhashaTrust.safetyTipsRead.includes(tip.id);
                  return (
                    <button
                      key={tip.id}
                      type="button"
                      onClick={() => markTipRead(tip.id)}
                      className="w-full text-left flex items-start gap-2.5 p-3 rounded-xl bg-white border border-emerald-100 hover:border-emerald-300"
                    >
                      <CheckCircle2
                        className={`w-5 h-5 shrink-0 mt-0.5 ${
                          read ? 'text-emerald-600' : 'text-slate-300'
                        }`}
                      />
                      <span className="text-xs sm:text-sm text-slate-800 font-medium">{tip.text}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => goToStep(1)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl border border-slate-300 text-slate-700 text-sm font-bold hover:bg-slate-50"
              >
                <ArrowLeft className="w-4 h-4" />
                {t.backBtn}
              </button>
              <button
                type="button"
                onClick={() => goToStep(3)}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-brand-600 hover:bg-brand-700 text-white text-base font-bold shadow-md"
              >
                {t.continueBtn}
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: SIMULATED QR + AMOUNT ENTRY */}
        {step === 3 && (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold text-navy-900">{t.step3Title}</h3>
              <p className="text-sm text-slate-600 mt-1">{t.step3Desc}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
              {/* Simulated QR Card */}
              <div className="p-6 rounded-2xl bg-navy-900 text-white text-center space-y-3">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-sky-300 text-xs font-semibold">
                  <Store className="w-3.5 h-3.5" />
                  {selectedMerchant.name}
                </div>
                <div className="w-36 h-36 mx-auto rounded-2xl bg-white text-navy-900 flex flex-col items-center justify-center p-3 shadow-lg">
                  <QrCode className="w-24 h-24 text-navy-900" />
                  <span className="text-[10px] font-bold text-slate-500 mt-1">SIMULATED QR</span>
                </div>
                <p className="text-xs text-sky-200 font-mono">{selectedMerchant.upiHandle}</p>
                <p className="text-[11px] text-slate-300">
                  {lang === 'hi' ? 'केवल अभ्यास के लिए नकली QR कोड' : 'Practice QR code for sandbox simulation only'}
                </p>
              </div>

              {/* Amount & Options */}
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-navy-900 mb-1.5">
                    {t.amountLabel}
                  </label>
                  <input
                    type="number"
                    min="10"
                    max="25000"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full px-4 py-3.5 rounded-2xl border-2 border-slate-200 focus:border-brand-600 text-2xl font-extrabold text-navy-900 tabular-nums focus:outline-none"
                  />
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {[100, 250, 500, 1000].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setAmount(preset)}
                        className={`px-3.5 py-2 rounded-xl text-sm font-bold border transition-colors ${
                          Number(amount) === preset
                            ? 'bg-navy-900 text-white border-navy-900'
                            : 'bg-slate-100 text-navy-900 border-slate-200 hover:bg-blue-50'
                        }`}
                      >
                        ₹{preset}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-navy-900 mb-1.5">
                    {t.modeLabel}
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {['UPI', 'Wallet', 'Debit Card'].map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setMode(m)}
                        className={`py-2.5 px-2 rounded-xl text-xs font-bold border ${
                          mode === m
                            ? 'bg-brand-600 text-white border-brand-600'
                            : 'bg-slate-50 text-slate-700 border-slate-200'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-navy-900 mb-1.5">
                    {t.outcomeLabel}
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setSimulateFailure(false)}
                      className={`py-2 px-3 rounded-xl text-xs font-bold border ${
                        !simulateFailure
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                          : 'bg-slate-50 text-slate-600 border-slate-200'
                      }`}
                    >
                      {t.outcomeSuccess}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSimulateFailure(true)}
                      className={`py-2 px-3 rounded-xl text-xs font-bold border ${
                        simulateFailure
                          ? 'bg-rose-50 text-rose-700 border-rose-300'
                          : 'bg-slate-50 text-slate-600 border-slate-200'
                      }`}
                    >
                      {t.outcomeFail}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => goToStep(2)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl border border-slate-300 text-slate-700 text-sm font-bold hover:bg-slate-50"
              >
                <ArrowLeft className="w-4 h-4" />
                {t.backBtn}
              </button>
              <button
                type="button"
                onClick={() => goToStep(4)}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-brand-600 hover:bg-brand-700 text-white text-base font-bold shadow-md"
              >
                {t.continueBtn}
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: CONFIRM SIMULATED PAYMENT */}
        {step === 4 && (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold text-navy-900">{t.step4Title}</h3>
              <p className="text-sm text-slate-600 mt-1">{t.step4Desc}</p>
            </div>

            <div className="rounded-2xl border-2 border-blue-200 bg-blue-50/40 p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-blue-100 pb-3">
                <span className="text-xs font-semibold text-slate-500">
                  {lang === 'hi' ? 'दुकान का नाम' : 'Paying To (Simulated Merchant)'}
                </span>
                <span className="text-base font-bold text-navy-900">{selectedMerchant.name}</span>
              </div>
              <div className="flex items-center justify-between border-b border-blue-100 pb-3">
                <span className="text-xs font-semibold text-slate-500">
                  {lang === 'hi' ? 'ग्राहक' : 'Demo Customer'}
                </span>
                <span className="text-sm font-bold text-navy-900">{selectedCustomer.name}</span>
              </div>
              <div className="flex items-center justify-between border-b border-blue-100 pb-3">
                <span className="text-xs font-semibold text-slate-500">
                  {lang === 'hi' ? 'तरीका' : 'Method'}
                </span>
                <span className="text-sm font-bold text-navy-900">{mode} (Simulated)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-slate-600">
                  {lang === 'hi' ? 'कुल सिमुलेटेड राशि' : 'Total Simulated Amount'}
                </span>
                <span className="text-3xl font-extrabold text-brand-700 tabular-nums">
                  {formatINR(amount)}
                </span>
              </div>
            </div>

            {simulateFailure && (
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 flex items-center gap-2 text-xs text-rose-800 font-semibold">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                Failure simulation mode is active — this will demonstrate safe failure handling.
              </div>
            )}

            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => goToStep(3)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl border border-slate-300 text-slate-700 text-sm font-bold hover:bg-slate-50"
              >
                <ArrowLeft className="w-4 h-4" />
                {t.backBtn}
              </button>
              <button
                type="button"
                onClick={handleConfirmPayment}
                className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-base font-extrabold shadow-lg"
              >
                <CheckCircle2 className="w-5 h-5" />
                {t.confirmPayBtn}
              </button>
            </div>
          </div>
        )}

        {/* STEP 5: CONFIRMATION RECEIPT */}
        {step === 5 && lastTxn && (
          <div className="text-center space-y-6 py-4">
            {lastTxn.status === 'Success' ? (
              <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-12 h-12" />
              </div>
            ) : (
              <div className="w-20 h-20 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
                <XCircle className="w-12 h-12" />
              </div>
            )}

            <div>
              <h3
                className={`text-2xl font-extrabold font-display ${
                  lastTxn.status === 'Success' ? 'text-emerald-700' : 'text-rose-700'
                }`}
              >
                {lastTxn.status === 'Success' ? t.step5SuccessTitle : t.step5FailTitle}
              </h3>
              <p className="mt-2 text-sm text-slate-600 max-w-lg mx-auto">
                {lastTxn.status === 'Success' ? t.step5SuccessMsg : t.step5FailMsg}
              </p>
            </div>

            <div className="max-w-md mx-auto rounded-2xl bg-slate-50 border border-slate-200 p-5 text-left text-xs space-y-2.5">
              <div className="flex justify-between">
                <span className="text-slate-500">Simulated Txn ID</span>
                <span className="font-bold text-navy-900">{lastTxn.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Merchant</span>
                <span className="font-bold text-navy-900">{selectedMerchant.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Amount</span>
                <span className="font-extrabold text-navy-900 text-sm tabular-nums">
                  {formatINR(lastTxn.amount)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Mode</span>
                <span className="font-semibold text-navy-900">{lastTxn.mode}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setActivePage('merchantos')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-navy-900 hover:bg-brand-600 text-white text-sm font-bold shadow-md transition-colors"
              >
                <Sparkles className="w-4 h-4 text-sky-300" />
                {t.viewInMerchantOS}
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setLastTxn(null);
                  goToStep(3);
                }}
                className="px-5 py-3.5 rounded-2xl border border-slate-300 text-slate-700 hover:bg-slate-50 text-sm font-bold"
              >
                {t.payAgain}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
