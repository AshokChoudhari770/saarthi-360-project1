import React from 'react';
import { SaarthiProvider, useSaarthi } from './context/SaarthiContext';
import { Layout } from './components/Layout';
import { OverviewPage } from './pages/OverviewPage';
import { MerchantOSPage } from './pages/MerchantOSPage';
import { PaymentAnalyticsPage } from './pages/PaymentAnalyticsPage';
import { AIRecommendationsPage } from './pages/AIRecommendationsPage';
import { BhashaTrustPage } from './pages/BhashaTrustPage';
import { MoneyHabitPage } from './pages/MoneyHabitPage';
import { SaarthiIntelligencePage } from './pages/SaarthiIntelligencePage';
import { SettingsPage } from './pages/SettingsPage';

function SaarthiRouter() {
  const { activePage } = useSaarthi();

  const renderPage = () => {
    switch (activePage) {
      case 'overview':
        return <OverviewPage />;
      case 'merchantos':
        return <MerchantOSPage />;
      case 'analytics':
        return <PaymentAnalyticsPage />;
      case 'recommendations':
        return <AIRecommendationsPage />;
      case 'bhashatrust':
        return <BhashaTrustPage />;
      case 'moneyhabit':
        return <MoneyHabitPage />;
      case 'intelligence':
        return <SaarthiIntelligencePage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <OverviewPage />;
    }
  };

  return <Layout>{renderPage()}</Layout>;
}

export default function App() {
  return (
    <SaarthiProvider>
      <SaarthiRouter />
    </SaarthiProvider>
  );
}
