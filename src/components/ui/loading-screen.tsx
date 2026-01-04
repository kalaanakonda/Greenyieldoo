"use client";

import { useState, useEffect } from 'react';

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // This event will be dispatched by the BackgroundCanvas component
    // when the external script has loaded and initialized.
    const handleInitialized = () => {
      setLoading(false);
    };

    window.addEventListener('unicorn-studio-initialized', handleInitialized);

    // Set a fallback timer in case the event fails to fire
    const fallback = setTimeout(() => {
      handleInitialized();
    }, 5000);

    return () => {
      window.removeEventListener('unicorn-studio-initialized', handleInitialized);
      clearTimeout(fallback);
    };
  }, []);

  useEffect(() => {
    if (!loading) {
      // Start fade out animation
      const timer = setTimeout(() => {
        // After animation, set display to none
        setVisible(false);
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [loading]);

  if (!visible) {
    return null;
  }

  return (
    <div
      id="loading-screen"
      className={`loader ${loading ? 'opacity-100' : 'opacity-0'}`}
    >
      <div className="text-center">
        <div className="inline-block w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin mb-4"></div>
        <p className="text-muted-foreground text-xs tracking-widest uppercase font-headline">
          Initializing Systems
        </p>
      </div>
    </div>
  );
}
