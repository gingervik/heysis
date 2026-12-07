import React, { lazy, Suspense } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { AppProvider, useApp } from './context/AppContext';
import { VoiceProvider, useVoice } from './context/VoiceContext';
import { Onboarding } from './screens/Onboarding';
import { Dashboard } from './screens/Dashboard';
import { FloatingPanicButton } from './components/FloatingPanicButton';

// Lazy-loaded on-demand screens, calculator, games, and modals
const StoriesPlayer = lazy(() =>
  import('./components/StoriesPlayer').then((m) => ({ default: m.StoriesPlayer }))
);
const ChatAssistant = lazy(() =>
  import('./screens/ChatAssistant').then((m) => ({ default: m.ChatAssistant }))
);
const ParentMode = lazy(() =>
  import('./screens/ParentMode').then((m) => ({ default: m.ParentMode }))
);
const PinkBoxFinder = lazy(() =>
  import('./screens/PinkBoxFinder').then((m) => ({ default: m.PinkBoxFinder }))
);
const CalmAndBoundaries = lazy(() =>
  import('./screens/CalmAndBoundaries').then((m) => ({ default: m.CalmAndBoundaries }))
);
const TeenToolkit = lazy(() =>
  import('./screens/TeenToolkit').then((m) => ({ default: m.TeenToolkit }))
);
const PanicOverlay = lazy(() =>
  import('./components/PanicOverlay').then((m) => ({ default: m.PanicOverlay }))
);
const VoiceSettingsModal = lazy(() =>
  import('./components/VoiceSettingsModal').then((m) => ({ default: m.VoiceSettingsModal }))
);

const ScreenFallback = () => (
  <div className="min-h-[100dvh] bg-stone-50 flex items-center justify-center p-6">
    <div className="w-8 h-8 rounded-full border-2 border-lavender-300 border-t-lavender-600 animate-spin" />
  </div>
);

const MainRouter = () => {
  const { screen, calmTab, toolkitTab, isLocaleReady, isPanicOpen } = useApp();
  const { isSettingsOpen } = useVoice();

  if (!isLocaleReady) {
    return <ScreenFallback />;
  }

  const isViewportLocked =
    screen === 'chat' ||
    screen === 'stories' ||
    screen === 'onboarding' ||
    screen === 'dashboard' ||
    screen === 'pinkbox' ||
    screen === 'calm' ||
    screen === 'toolkit';

  return (
    <div className={`relative bg-stone-50 font-sans ${isViewportLocked ? 'h-[100dvh] overflow-hidden' : 'min-h-[100dvh]'}`}>
      {/* Universal Floating Panic / SOS Quick Camouflage Button */}
      <FloatingPanicButton />

      {/* Screen Router */}
      <Suspense fallback={<ScreenFallback />}>
        {screen === 'onboarding' && <Onboarding />}
        {screen === 'dashboard' && <Dashboard />}
        {screen === 'stories' && <StoriesPlayer />}
        {screen === 'chat' && <ChatAssistant />}
        {screen === 'parent' && <ParentMode />}
        {screen === 'pinkbox' && <PinkBoxFinder />}
        {screen === 'calm' && <CalmAndBoundaries key={calmTab} initialTab={calmTab} />}
        {screen === 'toolkit' && <TeenToolkit key={toolkitTab} initialTab={toolkitTab} />}
      </Suspense>

      {/* Instant Stealth Mode Calculator / Notes Overlay (loaded on demand) */}
      {isPanicOpen && (
        <Suspense fallback={null}>
          <PanicOverlay />
        </Suspense>
      )}

      {/* Voice & Language Customization Modal (loaded on demand) */}
      {isSettingsOpen && (
        <Suspense fallback={null}>
          <VoiceSettingsModal />
        </Suspense>
      )}
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <VoiceProvider>
        <MainRouter />
        <Analytics />
      </VoiceProvider>
    </AppProvider>
  );
}
