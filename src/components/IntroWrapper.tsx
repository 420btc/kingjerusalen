'use client';

import React, { useState } from 'react';

interface IntroWrapperProps {
  children: React.ReactNode;
  tweetNode: React.ReactNode;
}

export default function IntroWrapper({ children, tweetNode }: IntroWrapperProps) {
  const [showIntro, setShowIntro] = useState(true);

  if (showIntro) {
    return (
      <div className="fixed inset-0 z-50 bg-gray-50 dark:bg-gray-950 flex flex-col items-center justify-center p-4 overflow-y-auto">
        <div className="max-w-xl w-full flex flex-col items-center space-y-8 animate-in fade-in zoom-in duration-500">
          <h1 className="text-2xl font-bold text-center text-gray-900 dark:text-gray-100">
            Mensaje Importante
          </h1>
          
          <div className="w-full flex justify-center tweet-container-custom">
            {tweetNode}
          </div>

          <button
            onClick={() => setShowIntro(false)}
            className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white text-lg font-semibold rounded-full shadow-lg transition-all transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900"
          >
            Acceder al contenido
          </button>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
