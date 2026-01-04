"use client";

import Script from 'next/script';

// Add a declaration for the UnicornStudio global object to satisfy TypeScript
declare global {
  interface Window {
    UnicornStudio?: {
      isInitialized: boolean;
      init: () => void;
    };
  }
}

export default function BackgroundCanvas() {
  const handleScriptLoad = () => {
    if (!window.UnicornStudio?.isInitialized) {
      setTimeout(() => {
        try {
          window.UnicornStudio.init();
          window.UnicornStudio.isInitialized = true;
          // Dispatch a custom event to notify other components (like LoadingScreen)
          window.dispatchEvent(new Event('unicorn-studio-initialized'));
        } catch (e) {
          console.error("Unicorn Studio Init Failed:", e);
          // Still dispatch event to unblock loading screen even if it fails
          window.dispatchEvent(new Event('unicorn-studio-initialized'));
        }
      }, 500);
    }
  };

  return (
    <>
      <div id="background-canvas">
        <div data-us-project="hqDeJ41lGexQ9Rn3oeTr"></div>
      </div>
      <Script
        src="https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v2.0.0/dist/unicornStudio.umd.js"
        strategy="afterInteractive"
        onLoad={handleScriptLoad}
      />
    </>
  );
}
