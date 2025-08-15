import React from 'react';
import { Link } from 'react-router-dom';
import { Code2, Target, Trophy, Users, ArrowRight, Play, Terminal } from 'lucide-react';

const HomePage: React.FC = () => {

  const features = [
    {
      icon: <Code2 className="text-emerald-400" size={24} />,
      title: "Extensive Problem Library",
      description: "Access hundreds of coding problems across various difficulty levels and topics."
    },
    {
      icon: <Terminal className="text-blue-400" size={24} />,
      title: "Code Playground",
      description: "Experiment with JavaScript and C++ code in our interactive online editor with live execution."
    },
    {
      icon: <Target className="text-purple-400" size={24} />,
      title: "Interactive Code Editor",
      description: "Write and test your solutions with our built-in code editor supporting multiple languages."
    },
    {
      icon: <Trophy className="text-yellow-400" size={24} />,
      title: "Progress Tracking",
      description: "Monitor your progress and see your improvement over time with detailed statistics."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/20 to-blue-900/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Master Your
              <span className="text-emerald-400"> Coding Skills</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Challenge yourself with our comprehensive collection of coding problems. 
              Practice algorithms, data structures, and problem-solving techniques to ace your interviews.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/problems"
                className="inline-flex items-center px-8 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-lg transition-colors"
              >
                <Play className="mr-2" size={20} />
                Start Coding
              </Link>
              <Link
                to="/playground"
                className="inline-flex items-center px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
              >
                <Terminal className="mr-2" size={20} />
                Try Playground
              </Link>
              <Link
                to="/problem/1"
                className="inline-flex items-center px-8 py-3 bg-gray-800 hover:bg-gray-700 text-white font-medium rounded-lg border border-gray-600 transition-colors"
              >
                Try Sample Problem
                <ArrowRight className="ml-2" size={20} />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 bg-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">Why Choose CodeChallenge?</h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Our platform is designed to help you improve your coding skills systematically and efficiently.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-gray-800 p-6 rounded-lg border border-gray-700 hover:border-gray-600 transition-all hover:transform hover:scale-105">
                <div className="flex items-center justify-center w-12 h-12 bg-gray-900 rounded-lg mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-emerald-400 mb-2">500+</div>
              <div className="text-gray-300">Coding Problems</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-400 mb-2">10K+</div>
              <div className="text-gray-300">Active Users</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-yellow-400 mb-2">50K+</div>
              <div className="text-gray-300">Solutions Submitted</div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20 bg-gradient-to-r from-emerald-600 to-blue-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Start Coding?</h2>
          <p className="text-xl text-emerald-100 mb-8">
            Practice with hundreds of coding problems and improve your skills.
          </p>
          <Link
            to="/problems"
            className="inline-flex items-center px-8 py-3 bg-white text-emerald-600 font-medium rounded-lg hover:bg-gray-100 transition-colors"
          >
            Browse All Problems
            <ArrowRight className="ml-2" size={20} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HomePage;