import React, { useState } from 'react';
import CodePlayground from '../components/CodePlayground';

const PlaygroundPage: React.FC = () => {
  const [selectedLanguage, setSelectedLanguage] = useState<'javascript' | 'cpp'>('javascript');

  return (
    <div className="min-h-screen bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Code Playground</h1>
          <p className="text-gray-400">
            Write and execute code in JavaScript or C++. Perfect for testing algorithms and experimenting with code.
          </p>
        </div>

        <CodePlayground 
          language={selectedLanguage} 
          onLanguageChange={setSelectedLanguage}
        />
      </div>
    </div>
  );
};

export default PlaygroundPage;