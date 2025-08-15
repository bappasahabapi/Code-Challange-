import React from 'react';
import { useSelector } from 'react-redux';
import { Calendar, Code, Clock, MemoryStick, TrendingUp } from 'lucide-react';
import { RootState } from '../store';

const SubmissionsPage: React.FC = () => {
  const { submissions, problems } = useSelector((state: RootState) => state.problems);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Accepted': return 'text-green-400 bg-green-900/20';
      case 'Wrong Answer': return 'text-red-400 bg-red-900/20';
      case 'Time Limit Exceeded': return 'text-yellow-400 bg-yellow-900/20';
      case 'Runtime Error': return 'text-purple-400 bg-purple-900/20';
      default: return 'text-gray-400 bg-gray-900/20';
    }
  };

  const getProblemTitle = (problemId: string) => {
    const problem = problems.find(p => p.id === problemId);
    return problem ? problem.title : `Problem ${problemId}`;
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  const stats = {
    total: submissions.length,
    accepted: submissions.filter(s => s.status === 'Accepted').length,
    acceptanceRate: submissions.length > 0 ? Math.round((submissions.filter(s => s.status === 'Accepted').length / submissions.length) * 100) : 0
  };

  const recentSubmissions = [...submissions].reverse().slice(0, 20);

  return (
    <div className="min-h-screen bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-6">My Submissions</h1>
          
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
              <div className="flex items-center justify-between mb-2">
                <Code className="text-blue-400" size={24} />
                <span className="text-2xl font-bold text-white">{stats.total}</span>
              </div>
              <div className="text-gray-400 text-sm">Total Submissions</div>
            </div>
            
            <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
              <div className="flex items-center justify-between mb-2">
                <TrendingUp className="text-green-400" size={24} />
                <span className="text-2xl font-bold text-green-400">{stats.accepted}</span>
              </div>
              <div className="text-gray-400 text-sm">Accepted Solutions</div>
            </div>
            
            <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
              <div className="flex items-center justify-between mb-2">
                <Calendar className="text-emerald-400" size={24} />
                <span className="text-2xl font-bold text-emerald-400">{stats.acceptanceRate}%</span>
              </div>
              <div className="text-gray-400 text-sm">Acceptance Rate</div>
            </div>
          </div>
        </div>

        {/* Submissions Table */}
        <div className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700">
          <div className="p-6 border-b border-gray-700">
            <h3 className="text-lg font-semibold text-white">Recent Submissions</h3>
          </div>
          
          {recentSubmissions.length === 0 ? (
            <div className="p-8 text-center">
              <Code className="mx-auto text-gray-600 mb-4" size={48} />
              <h3 className="text-lg font-medium text-gray-400 mb-2">No submissions yet</h3>
              <p className="text-gray-500">Start solving problems to see your submissions here!</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-900">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Problem</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Language</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Runtime</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Memory</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Submitted</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-700">
                  {recentSubmissions.map((submission) => (
                    <tr key={submission.id} className="hover:bg-gray-700 transition-colors">
                      <td className="px-6 py-4">
                        <div className="text-blue-400 font-medium">
                          {getProblemTitle(submission.problemId)}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 text-xs font-medium rounded ${getStatusColor(submission.status)}`}>
                          {submission.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-300 capitalize">
                        {submission.language}
                      </td>
                      <td className="px-6 py-4 text-gray-300">
                        {submission.runtime ? (
                          <div className="flex items-center space-x-1">
                            <Clock size={14} />
                            <span>{submission.runtime}ms</span>
                          </div>
                        ) : (
                          '-'
                        )}
                      </td>
                      <td className="px-6 py-4 text-gray-300">
                        {submission.memory ? (
                          <div className="flex items-center space-x-1">
                            <MemoryStick size={14} />
                            <span>{submission.memory}MB</span>
                          </div>
                        ) : (
                          '-'
                        )}
                      </td>
                      <td className="px-6 py-4 text-gray-400 text-sm">
                        {formatDate(submission.createdAt)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SubmissionsPage;