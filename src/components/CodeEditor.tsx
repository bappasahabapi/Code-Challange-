import React, { useState } from 'react';
import { Play, RotateCcw, Save } from 'lucide-react';
import { Problem } from '../types';

interface CodeEditorProps {
  problem: Problem;
  onSubmit: (code: string, language: string) => void;
}

const CodeEditor: React.FC<CodeEditorProps> = ({ problem, onSubmit }) => {
  const [selectedLanguage, setSelectedLanguage] = useState('javascript');
  const [code, setCode] = useState(() => {
    // Try to load saved code first, fallback to starter code
    const savedCode = localStorage.getItem(`problem-${problem.id}-${selectedLanguage}`);
    return savedCode || problem.starterCode[selectedLanguage] || '';
  });
  const [isRunning, setIsRunning] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const languages = Object.keys(problem.starterCode);

  const handleLanguageChange = (language: string) => {
    // Save current code before switching
    localStorage.setItem(`problem-${problem.id}-${selectedLanguage}`, code);
    
    setSelectedLanguage(language);
    
    // Load saved code for new language or use starter code
    const savedCode = localStorage.getItem(`problem-${problem.id}-${language}`);
    setCode(savedCode || problem.starterCode[language] || '');
    setIsSaved(false);
  };

  const handleReset = () => {
    if (confirm('Are you sure you want to reset your code? This will remove all your changes.')) {
      setCode(problem.starterCode[selectedLanguage] || '');
      localStorage.removeItem(`problem-${problem.id}-${selectedLanguage}`);
      setIsSaved(false);
    }
  };

  const handleSave = () => {
    localStorage.setItem(`problem-${problem.id}-${selectedLanguage}`, code);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000); // Reset saved indicator after 2 seconds
  };

  const handleCodeChange = (newCode: string) => {
    setCode(newCode);
    setIsSaved(false);
  };

  const handleSubmit = async () => {
    setIsRunning(true);
    // Simulate code execution
    setTimeout(() => {
      setIsRunning(false);
      onSubmit(code, selectedLanguage);
    }, 2000);
  };

  const handleRunTests = async () => {
    setIsRunning(true);
    // Simulate test execution
    setTimeout(() => {
      setIsRunning(false);
      // You could show test results here
    }, 1500);
  };

  return (
    <div className="bg-gray-800 rounded-lg overflow-hidden">
      {/* Editor Header */}
      <div className="flex items-center justify-between p-4 bg-gray-900 border-b border-gray-700">
        <div className="flex items-center space-x-4">
          <select
            value={selectedLanguage}
            onChange={(e) => handleLanguageChange(e.target.value)}
            className="px-3 py-1 bg-gray-700 border border-gray-600 rounded text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            {languages.map(lang => (
              <option key={lang} value={lang}>
                {lang.charAt(0).toUpperCase() + lang.slice(1)}
              </option>
            ))}
          </select>
          
          <button
            onClick={handleReset}
            className="flex items-center space-x-2 px-3 py-1 text-gray-300 hover:text-white transition-colors"
          >
            <RotateCcw size={16} />
            <span className="text-sm">Reset</span>
          </button>
          
          <button
            onClick={handleSave}
            className={`flex items-center space-x-2 px-3 py-1 transition-colors ${
              isSaved 
                ? 'text-green-400' 
                : 'text-gray-300 hover:text-white'
            }`}
          >
            <Save size={16} />
            <span className="text-sm">{isSaved ? 'Saved!' : 'Save'}</span>
          </button>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleRunTests}
            disabled={isRunning}
            className="flex items-center space-x-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white text-sm rounded transition-colors disabled:opacity-50"
          >
            <Play size={16} />
            <span>{isRunning ? 'Running...' : 'Run'}</span>
          </button>
          
          <button
            onClick={handleSubmit}
            disabled={isRunning}
            className="flex items-center space-x-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm rounded transition-colors disabled:opacity-50"
          >
            <span>{isRunning ? 'Submitting...' : 'Submit'}</span>
          </button>
        </div>
      </div>

      {/* Code Editor */}
      <div className="relative">
        <textarea
          value={code}
          onChange={(e) => handleCodeChange(e.target.value)}
          className="w-full h-96 p-4 bg-gray-800 text-white font-mono text-sm resize-none focus:outline-none"
          placeholder="Write your solution here..."
          spellCheck={false}
          onKeyDown={(e) => {
            // Auto-save on Ctrl+S
            if (e.ctrlKey && e.key === 's') {
              e.preventDefault();
              handleSave();
            }
          }}
        />
      </div>
    </div>
  );
};

export default CodeEditor;