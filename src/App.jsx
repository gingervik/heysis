import React from 'react';
import { Analytics } from '@vercel/analytics/react';
import { AppProvider, useApp } from './context/AppContext';
import { VoiceProvider } from './context/VoiceContext';
import { Onboarding } from './screens/Onboarding';
import { Dashboard } from './screens/Dashboard';
import { StoriesPlayer } from './components/StoriesPlayer';
import { ChatAssistant } from './screens/ChatAssistant';
import { ParentMode } from './screens/ParentMode';
import { PinkBoxFinder } from './screens/PinkBoxFinder';
import { FloatingPanicButton } from './components/FloatingPanicButton';
import { PanicOverlay } from './components/PanicOverlay';
import { VoiceSettingsModal } from './components/VoiceSettingsModal';

const MainRouter = () => {
  const { screen } = useApp();
  const isViewportLocked =
    screen === 'chat' ||
    screen === 'stories' ||
    screen === 'onboarding' ||
    screen === 'dashboard' ||
    screen === 'pinkbox';

  return (
    <div className={`relative bg-stone-50 font-sans ${isViewportLocked ? 'h-[100dvh] overflow-hidden' : 'min-h-[100dvh]'}`}>
      {/* Universal Floating Panic / SOS Quick Camouflage Button */}
      <FloatingPanicButton />

      {/* Screen Router */}
      {screen === 'onboarding' && <Onboarding />}
      {screen === 'dashboard' && <Dashboard />}
      {screen === 'stories' && <StoriesPlayer />}
      {screen === 'chat' && <ChatAssistant />}
      {screen === 'parent' && <ParentMode />}
      {screen === 'pinkbox' && <PinkBoxFinder />}

      {/* Instant Stealth Mode Calculator / Notes Overlay */}
      <PanicOverlay />

      {/* Voice & Language Customization Modal */}
      <VoiceSettingsModal />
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
