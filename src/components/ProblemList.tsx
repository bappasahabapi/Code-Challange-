import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { Search, Filter, CheckCircle } from 'lucide-react';
import { RootState } from '../store';
import { setFilters } from '../store/problemsSlice';
import { Problem } from '../types';

const ProblemList: React.FC = () => {
  const dispatch = useDispatch();
  const { problems, filters } = useSelector((state: RootState) => state.problems);
  const [showFilters, setShowFilters] = useState(false);

  const filteredProblems = problems.filter((problem: Problem) => {
    const matchesSearch = problem.title.toLowerCase().includes(filters.search.toLowerCase()) ||
                         problem.tags.some(tag => tag.toLowerCase().includes(filters.search.toLowerCase()));
    const matchesDifficulty = !filters.difficulty || problem.difficulty === filters.difficulty;
    const matchesCategory = !filters.category || problem.category === filters.category;
    const matchesStatus = !filters.status || 
                         (filters.status === 'Solved' && problem.isSolved) ||
                         (filters.status === 'Unsolved' && !problem.isSolved);
    
    return matchesSearch && matchesDifficulty && matchesCategory && matchesStatus;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'text-green-400 bg-green-900/20';
      case 'Medium': return 'text-yellow-400 bg-yellow-900/20';
      case 'Hard': return 'text-red-400 bg-red-900/20';
      default: return 'text-gray-400 bg-gray-900/20';
    }
  };

  const categories = [...new Set(problems.map(p => p.category))];
  const difficulties = ['Easy', 'Medium', 'Hard'];
  const statuses = ['Solved', 'Unsolved'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-6">Problems</h1>
        
        {/* Search and Filters */}
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search problems by title or tags..."
              value={filters.search}
              onChange={(e) => dispatch(setFilters({ search: e.target.value }))}
              className="w-full pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
          </div>
          
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-gray-300 hover:bg-gray-700 transition-colors"
          >
            <Filter size={18} />
            <span>Filters</span>
          </button>
        </div>

        {/* Filter Controls */}
        {showFilters && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 bg-gray-800 rounded-lg mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Difficulty</label>
              <select
                value={filters.difficulty}
                onChange={(e) => dispatch(setFilters({ difficulty: e.target.value }))}
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="">All Difficulties</option>
                {difficulties.map(diff => (
                  <option key={diff} value={diff}>{diff}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Category</label>
              <select
                value={filters.category}
                onChange={(e) => dispatch(setFilters({ category: e.target.value }))}
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="">All Categories</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Status</label>
              <select
                value={filters.status}
                onChange={(e) => dispatch(setFilters({ status: e.target.value }))}
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="">All Status</option>
                {statuses.map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>

            <div className="flex items-end">
              <button
                onClick={() => dispatch(setFilters({ difficulty: '', category: '', status: '', search: '' }))}
                className="w-full px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-md transition-colors"
              >
                Clear Filters
              </button>
            </div>
          </div>
        )}

        <div className="text-gray-400 mb-4">
          Showing {filteredProblems.length} of {problems.length} problems
        </div>
      </div>

      {/* Problems Table */}
      <div className="bg-gray-800 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-900">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Title</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Details</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Difficulty</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Category</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {filteredProblems.map((problem) => (
                <tr key={problem.id} className="hover:bg-gray-700 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    {problem.isSolved ? (
                      <CheckCircle className="text-green-400" size={20} />
                    ) : (
                      <div className="w-5 h-5 rounded-full border-2 border-gray-600"></div>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <Link 
                      to={`/problem/${problem.id}`}
                      className="text-blue-400 hover:text-blue-300 font-medium transition-colors"
                    >
                      {problem.title}
                    </Link>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {problem.tags.slice(0, 3).map(tag => (
                        <span key={tag} className="px-2 py-1 text-xs bg-gray-700 text-gray-300 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-300">
                    {problem.solutionDetails ? (
                      <Link 
                        to={`/solution/${problem.id}`}
                        className="text-emerald-400 hover:text-emerald-300 font-medium transition-colors"
                      >
                        View Solution
                      </Link>
                    ) : (
                      <span className="text-gray-500">No solution</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-medium rounded ${getDifficultyColor(problem.difficulty)}`}>
                      {problem.difficulty}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-300">
                    {problem.category}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ProblemList;