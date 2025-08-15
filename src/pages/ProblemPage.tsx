import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { BarChart3 } from 'lucide-react';
import { RootState } from '../store';
import { setCurrentProblem, addSubmission } from '../store/problemsSlice';
import { updateUserStats } from '../store/authSlice';
import CodeEditor from '../components/CodeEditor';
import { Submission } from '../types';

const ProblemPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch();
  const { problems, currentProblem } = useSelector((state: RootState) => state.problems);

  useEffect(() => {
    if (id) {
      const problem = problems.find(p => p.id === id);
      if (problem) {
        dispatch(setCurrentProblem(problem));
      }
    }
  }, [id, problems, dispatch]);

  if (!currentProblem) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white">Problem not found</div>
      </div>
    );
  }

  const handleSubmit = (code: string, language: string) => {

    // Simulate submission results
    const results = ['Accepted', 'Wrong Answer', 'Time Limit Exceeded', 'Runtime Error'];
    const weights = [0.6, 0.25, 0.1, 0.05]; // Higher chance of acceptance
    const random = Math.random();
    let cumulative = 0;
    let randomResult = results[0];
    
    for (let i = 0; i < results.length; i++) {
      cumulative += weights[i];
      if (random <= cumulative) {
        randomResult = results[i];
        break;
      }
    }

    const submissionData = {
      problemId: currentProblem.id,
      code,
      language,
      status: randomResult as any,
      runtime: randomResult === 'Accepted' ? Math.floor(Math.random() * 100) + 50 : undefined,
      memory: randomResult === 'Accepted' ? Math.floor(Math.random() * 20) + 10 : undefined,
    };

    dispatch(addSubmission(submissionData));
    
    // Update user stats if accepted
    if (randomResult === 'Accepted' && !currentProblem.isSolved) {
      const difficultyMap = { Easy: 'easyCount', Medium: 'mediumCount', Hard: 'hardCount' };
      const statKey = difficultyMap[currentProblem.difficulty];
      
      dispatch(updateUserStats({
        solvedCount: 1, // This will be added to current count
        [statKey]: 1
      }));
    }

    // Show result (in a real app, this would be a modal or toast)
    const message = randomResult === 'Accepted' 
      ? `🎉 Submission Accepted! ${submissionData.runtime}ms runtime, ${submissionData.memory}MB memory`
      : `❌ Submission ${randomResult}`;
    alert(message);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'text-green-400 bg-green-900/20';
      case 'Medium': return 'text-yellow-400 bg-yellow-900/20';
      case 'Hard': return 'text-red-400 bg-red-900/20';
      default: return 'text-gray-400 bg-gray-900/20';
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex">
      {/* Problem Description */}
      <div className="flex-1 max-w-2xl p-6 overflow-y-auto border-r border-gray-700">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-white mb-4">{currentProblem.title}</h1>
          
          <div className="flex items-center space-x-4 mb-6">
            <span className={`px-2 py-1 text-xs font-medium rounded ${getDifficultyColor(currentProblem.difficulty)}`}>
              {currentProblem.difficulty}
            </span>
            <div className="flex items-center space-x-2 text-gray-400">
              <BarChart3 size={16} />
              <span className="text-sm">{currentProblem.acceptance}% acceptance</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            {currentProblem.tags.map(tag => (
              <span key={tag} className="px-2 py-1 text-xs bg-gray-800 text-gray-300 rounded border border-gray-700">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Description */}
        <div className="mb-6">
          <div className="text-gray-300 whitespace-pre-line leading-relaxed">
            {currentProblem.description}
          </div>
        </div>

        {/* Examples */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-white mb-4">Examples</h3>
          {currentProblem.examples.map((example, index) => (
            <div key={index} className="mb-4 p-4 bg-gray-800 rounded-lg border border-gray-700">
              <div className="mb-2">
                <span className="text-sm font-medium text-gray-300">Input:</span>
                <code className="ml-2 text-gray-100 bg-gray-700 px-2 py-1 rounded text-sm">{example.input}</code>
              </div>
              <div className="mb-2">
                <span className="text-sm font-medium text-gray-300">Output:</span>
                <code className="ml-2 text-gray-100 bg-gray-700 px-2 py-1 rounded text-sm">{example.output}</code>
              </div>
              {example.explanation && (
                <div className="text-sm text-gray-400">
                  <span className="font-medium">Explanation:</span> {example.explanation}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Constraints */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Constraints</h3>
          <ul className="space-y-1 text-gray-300">
            {currentProblem.constraints.map((constraint, index) => (
              <li key={index} className="text-sm">• {constraint}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Code Editor */}
      <div className="flex-1 p-6">
        <CodeEditor problem={currentProblem} onSubmit={handleSubmit} />
      </div>
    </div>
  );
};

export default ProblemPage;