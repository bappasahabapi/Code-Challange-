import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ArrowLeft, Clock, MemoryStick, Lightbulb, Code2 } from 'lucide-react';
import { RootState } from '../store';

const SolutionDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { problems } = useSelector((state: RootState) => state.problems);
  const [problem, setProblem] = useState(null);

  useEffect(() => {
    if (id) {
      const foundProblem = problems.find(p => p.id === id);
      setProblem(foundProblem);
    }
  }, [id, problems]);

  if (!problem || !problem.solutionDetails) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Solution Not Found</h2>
          <p className="text-gray-400 mb-6">The solution details for this problem are not available.</p>
          <Link 
            to="/problems"
            className="inline-flex items-center px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition-colors"
          >
            <ArrowLeft className="mr-2" size={16} />
            Back to Problems
          </Link>
        </div>
      </div>
    );
  }

  const { solutionDetails } = problem;
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'text-green-400 bg-green-900/20';
      case 'Medium': return 'text-yellow-400 bg-yellow-900/20';
      case 'Hard': return 'text-red-400 bg-red-900/20';
      default: return 'text-gray-400 bg-gray-900/20';
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <Link 
            to="/problems"
            className="inline-flex items-center text-emerald-400 hover:text-emerald-300 mb-4 transition-colors"
          >
            <ArrowLeft className="mr-2" size={16} />
            Back to Problems
          </Link>
          
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-3xl font-bold text-white">{problem.title}</h1>
            <span className={`px-3 py-1 text-sm font-medium rounded ${getDifficultyColor(problem.difficulty)}`}>
              {problem.difficulty}
            </span>
          </div>
          
          <div className="flex flex-wrap gap-2 mb-6">
            {problem.tags.map(tag => (
              <span key={tag} className="px-2 py-1 text-xs bg-gray-800 text-gray-300 rounded border border-gray-700">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Solution Details */}
        <div className="space-y-8">
          {/* Approach */}
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="flex items-center mb-4">
              <Code2 className="text-emerald-400 mr-3" size={24} />
              <h2 className="text-xl font-semibold text-white">Approach</h2>
            </div>
            <p className="text-gray-300 text-lg">{solutionDetails.approach}</p>
          </div>

          {/* Complexity Analysis */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <div className="flex items-center mb-3">
                <Clock className="text-blue-400 mr-2" size={20} />
                <h3 className="text-lg font-semibold text-white">Time Complexity</h3>
              </div>
              <p className="text-blue-400 font-mono text-lg">{solutionDetails.timeComplexity}</p>
            </div>
            
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <div className="flex items-center mb-3">
                <MemoryStick className="text-purple-400 mr-2" size={20} />
                <h3 className="text-lg font-semibold text-white">Space Complexity</h3>
              </div>
              <p className="text-purple-400 font-mono text-lg">{solutionDetails.spaceComplexity}</p>
            </div>
          </div>

          {/* Pseudocode */}
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <h3 className="text-lg font-semibold text-white mb-4">♟️ PseudoCode Steps:</h3>
            <div className="bg-gray-900 rounded-lg p-4">
              <ol className="space-y-2">
                {solutionDetails.pseudoCode.map((step, index) => (
                  <li key={index} className="text-gray-300 font-mono text-sm">
                    <span className="text-emerald-400 mr-3">{index + 1}.</span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Key Insights */}
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="flex items-center mb-4">
              <Lightbulb className="text-yellow-400 mr-3" size={24} />
              <h3 className="text-lg font-semibold text-white">Key Insights</h3>
            </div>
            <ul className="space-y-3">
              {solutionDetails.keyInsights.map((insight, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-yellow-400 mr-3 mt-1">💡</span>
                  <span className="text-gray-300">{insight}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-6">
            <Link 
              to={`/problem/${problem.id}`}
              className="flex-1 inline-flex items-center justify-center px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-lg transition-colors"
            >
              <Code2 className="mr-2" size={20} />
              Try This Problem
            </Link>
            <Link 
              to="/problems"
              className="flex-1 inline-flex items-center justify-center px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white font-medium rounded-lg transition-colors"
            >
              Browse More Problems
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SolutionDetailsPage;