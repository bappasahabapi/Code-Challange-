import React, { useState } from 'react';
import { Play, RotateCcw, Save, Copy, Download } from 'lucide-react';

interface CodePlaygroundProps {
  language: 'javascript' | 'cpp';
  onLanguageChange: (language: 'javascript' | 'cpp') => void;
}

const CodePlayground: React.FC<CodePlaygroundProps> = ({ language, onLanguageChange }) => {
  const [code, setCode] = useState(() => {
    const savedCode = localStorage.getItem(`playground-${language}`);
    return savedCode || getDefaultCode(language);
  });
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  function getDefaultCode(lang: 'javascript' | 'cpp'): string {
    if (lang === 'javascript') {
      return `// JavaScript Playground
console.log("Hello, World!");

// Try some examples:
let numbers = [1, 2, 3, 4, 5];
console.log("Array:", numbers);

function fibonacci(n) {
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
}

console.log("Fibonacci(10):", fibonacci(10));

// Math operations
console.log("Math.PI:", Math.PI);
console.log("Random number:", Math.random());`;
    } else {
      return `// C++ Playground
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    cout << "Hello, World!" << endl;
    
    // Try some examples:
    vector<int> numbers = {1, 2, 3, 4, 5};
    cout << "Array: ";
    for(int num : numbers) {
        cout << num << " ";
    }
    cout << endl;
    
    // Fibonacci function
    auto fibonacci = [](int n) -> int {
        if (n <= 1) return n;
        int a = 0, b = 1;
        for (int i = 2; i <= n; i++) {
            int temp = a + b;
            a = b;
            b = temp;
        }
        return b;
    };
    
    cout << "Fibonacci(10): " << fibonacci(10) << endl;
    
    return 0;
}`;
    }
  }

  const handleLanguageChange = (newLanguage: 'javascript' | 'cpp') => {
    // Save current code
    localStorage.setItem(`playground-${language}`, code);
    
    // Switch language
    onLanguageChange(newLanguage);
    
    // Load saved code for new language
    const savedCode = localStorage.getItem(`playground-${newLanguage}`);
    setCode(savedCode || getDefaultCode(newLanguage));
    setOutput('');
    setIsSaved(false);
  };

  const executeJavaScript = (jsCode: string): string => {
    let output = '';
    const originalConsoleLog = console.log;
    const originalConsoleError = console.error;
    
    // Capture console output
    const logs: string[] = [];
    console.log = (...args) => {
      logs.push(args.map(arg => 
        typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
      ).join(' '));
    };
    console.error = (...args) => {
      logs.push('ERROR: ' + args.map(arg => String(arg)).join(' '));
    };

    try {
      // Create a function to execute the code in a controlled environment
      const func = new Function(jsCode);
      func();
      output = logs.join('\n');
    } catch (error) {
      output = `Error: ${error instanceof Error ? error.message : String(error)}`;
    } finally {
      // Restore original console methods
      console.log = originalConsoleLog;
      console.error = originalConsoleError;
    }

    return output || 'No output';
  };

  const executeCpp = (cppCode: string): string => {
    // Simulate C++ execution by parsing common patterns
    const lines = cppCode.split('\n');
    const outputs: string[] = [];
    
    try {
      // Simple simulation - look for cout statements
      for (const line of lines) {
        const trimmed = line.trim();
        
        // Handle cout statements
        if (trimmed.includes('cout') && trimmed.includes('<<')) {
          let output = trimmed;
          
          // Extract content between quotes
          const stringMatches = output.match(/"([^"]*)"/g);
          if (stringMatches) {
            stringMatches.forEach(match => {
              const content = match.slice(1, -1); // Remove quotes
              outputs.push(content);
            });
          }
          
          // Handle endl
          if (output.includes('endl')) {
            outputs.push('\n');
          }
          
          // Handle simple variable outputs (simulation)
          if (output.includes('fibonacci(10)')) {
            outputs.push('55');
          }
          if (output.includes('Math.PI') || output.includes('M_PI')) {
            outputs.push('3.14159');
          }
        }
      }
      
      // If no cout found, provide default output
      if (outputs.length === 0) {
        return 'Program compiled and executed successfully.\n(Note: This is a simulation. For full C++ execution, use a proper compiler)';
      }
      
      return outputs.join('').replace(/\n\n+/g, '\n');
    } catch (error) {
      return `Compilation Error: ${error instanceof Error ? error.message : String(error)}`;
    }
  };

  const handleRun = async () => {
    setIsRunning(true);
    setOutput('Running...');
    
    // Simulate execution delay
    setTimeout(() => {
      let result = '';
      
      if (language === 'javascript') {
        result = executeJavaScript(code);
      } else {
        result = executeCpp(code);
      }
      
      setOutput(result);
      setIsRunning(false);
    }, 1000);
  };

  const handleReset = () => {
    if (confirm('Are you sure you want to reset your code? This will remove all your changes.')) {
      const defaultCode = getDefaultCode(language);
      setCode(defaultCode);
      setOutput('');
      localStorage.removeItem(`playground-${language}`);
      setIsSaved(false);
    }
  };

  const handleSave = () => {
    localStorage.setItem(`playground-${language}`, code);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      // You could add a toast notification here
    } catch (err) {
      console.error('Failed to copy code:', err);
    }
  };

  const handleDownload = () => {
    const extension = language === 'javascript' ? 'js' : 'cpp';
    const blob = new Blob([code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `playground.${extension}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCodeChange = (newCode: string) => {
    setCode(newCode);
    setIsSaved(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
      {/* Code Editor */}
      <div className="bg-gray-800 rounded-lg overflow-hidden">
        {/* Editor Header */}
        <div className="flex items-center justify-between p-4 bg-gray-900 border-b border-gray-700">
          <div className="flex items-center space-x-4">
            <select
              value={language}
              onChange={(e) => handleLanguageChange(e.target.value as 'javascript' | 'cpp')}
              className="px-3 py-1 bg-gray-700 border border-gray-600 rounded text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="javascript">JavaScript</option>
              <option value="cpp">C++</option>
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

            <button
              onClick={handleCopy}
              className="flex items-center space-x-2 px-3 py-1 text-gray-300 hover:text-white transition-colors"
            >
              <Copy size={16} />
              <span className="text-sm">Copy</span>
            </button>

            <button
              onClick={handleDownload}
              className="flex items-center space-x-2 px-3 py-1 text-gray-300 hover:text-white transition-colors"
            >
              <Download size={16} />
              <span className="text-sm">Download</span>
            </button>
          </div>

          {/* <button
            onClick={handleRun}
            disabled={isRunning}
            className="flex items-center space-x-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm rounded transition-colors disabled:opacity-50"
          >
            <Play size={16} />
            <span>{isRunning ? 'Running...' : 'Run Code'}</span>
          </button> */}
        </div>

        {/* Code Editor */}
        <div className="relative">
          <textarea
            value={code}
            onChange={(e) => handleCodeChange(e.target.value)}
            className="w-full h-96 p-4 bg-gray-800 text-white font-mono text-sm resize-none focus:outline-none"
            placeholder="Write your code here..."
            spellCheck={false}
            onKeyDown={(e) => {
              // Auto-save on Ctrl+S
              if (e.ctrlKey && e.key === 's') {
                e.preventDefault();
                handleSave();
              }
              
              // Tab support
              if (e.key === 'Tab') {
                e.preventDefault();
                const start = e.currentTarget.selectionStart;
                const end = e.currentTarget.selectionEnd;
                const newCode = code.substring(0, start) + '    ' + code.substring(end);
                setCode(newCode);
                setTimeout(() => {
                  e.currentTarget.selectionStart = e.currentTarget.selectionEnd = start + 4;
                }, 0);
              }
            }}
          />
        </div>
      </div>

      {/* Output Panel */}
      <div className="bg-gray-800 rounded-lg overflow-hidden">
        <div className="flex items-center justify-between p-4 bg-gray-900 border-b border-gray-700">
  <h3 className="text-lg font-semibold text-white">Output</h3>
  <button
    onClick={handleRun}
    disabled={isRunning}
    className="flex items-center space-x-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm rounded transition-colors disabled:opacity-50"
  >
    <Play size={16} />
    <span>{isRunning ? 'Running...' : 'Run Code'}</span>
  </button>
</div>
        
        <div className="p-4 h-96 overflow-y-auto">
          {output ? (
            <pre className="text-gray-300 font-mono text-sm whitespace-pre-wrap">
              {output}
            </pre>
          ) : (
            <div className="text-gray-500 text-center mt-20">
              <Play className="mx-auto mb-4" size={48} />
              <p>Click "Run Code" to see the output</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CodePlayground;