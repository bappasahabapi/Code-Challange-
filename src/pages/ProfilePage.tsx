import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';
import { User, Trophy, Target, Calendar } from 'lucide-react';
import { RootState } from '../store';

const ProfilePage: React.FC = () => {
  const { user, isAuthenticated } = useSelector((state: RootState) => state.auth);
  const { submissions } = useSelector((state: RootState) => state.problems);

  if (!isAuthenticated || !user) {
    return <Navigate to="/auth" replace />;
  }

  const userSubmissions = submissions.filter(sub => sub.userId === user.id);
  const acceptedSubmissions = userSubmissions.filter(sub => sub.status === 'Accepted');
  const recentSubmissions = userSubmissions.slice(-5).reverse();

  const stats = [
    {
      icon: <Trophy className="text-yellow-400" size={24} />,
      label: 'Total Solved',
      value: user.solvedCount,
      color: 'text-yellow-400'
    },
    {
      icon: <Target className="text-green-400" size={24} />,
      label: 'Easy Problems',
      value: user.easyCount,
      color: 'text-green-400'
    },
    {
      icon: <Target className="text-yellow-400" size={24} />,
      label: 'Medium Problems',
      value: user.mediumCount,
      color: 'text-yellow-400'
    },
    {
      icon: <Target className="text-red-400" size={24} />,
      label: 'Hard Problems',
      value: user.hardCount,
      color: 'text-red-400'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Accepted': return 'text-green-400 bg-green-900/20';
      case 'Wrong Answer': return 'text-red-400 bg-red-900/20';
      case 'Time Limit Exceeded': return 'text-yellow-400 bg-yellow-900/20';
      case 'Runtime Error': return 'text-purple-400 bg-purple-900/20';
      default: return 'text-gray-400 bg-gray-900/20';
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <div className="bg-gray-800 rounded-lg p-6 mb-8">
          <div className="flex items-center space-x-4">
            <div className="flex items-center justify-center w-16 h-16 bg-emerald-600 rounded-full">
              <User className="text-white" size={32} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">{user.username}</h1>
              <p className="text-gray-400">{user.email}</p>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-gray-800 p-6 rounded-lg border border-gray-700">
              <div className="flex items-center justify-between mb-2">
                {stat.icon}
                <span className={`text-2xl font-bold ${stat.color}`}>{stat.value}</span>
              </div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Progress Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Difficulty Breakdown */}
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <h3 className="text-lg font-semibold text-white mb-4">Problems Solved by Difficulty</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-green-400">Easy</span>
                <span className="text-white">{user.easyCount}</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div className="bg-green-400 h-2 rounded-full" style={{ width: `${(user.easyCount / 50) * 100}%` }}></div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-yellow-400">Medium</span>
                <span className="text-white">{user.mediumCount}</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div className="bg-yellow-400 h-2 rounded-full" style={{ width: `${(user.mediumCount / 30) * 100}%` }}></div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-red-400">Hard</span>
                <span className="text-white">{user.hardCount}</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div className="bg-red-400 h-2 rounded-full" style={{ width: `${(user.hardCount / 20) * 100}%` }}></div>
              </div>
            </div>
          </div>

          {/* Submission Stats */}
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <h3 className="text-lg font-semibold text-white mb-4">Submission Statistics</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Total Submissions</span>
                <span className="text-white font-semibold">{userSubmissions.length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Accepted</span>
                <span className="text-green-400 font-semibold">{acceptedSubmissions.length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Acceptance Rate</span>
                <span className="text-emerald-400 font-semibold">
                  {userSubmissions.length > 0 ? Math.round((acceptedSubmissions.length / userSubmissions.length) * 100) : 0}%
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Submissions */}
        <div className="bg-gray-800 rounded-lg border border-gray-700">
          <div className="p-6 border-b border-gray-700">
            <h3 className="text-lg font-semibold text-white flex items-center">
              <Calendar className="mr-2" size={20} />
              Recent Submissions
            </h3>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-900">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Problem</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Language</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Runtime</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Memory</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700">
                {recentSubmissions.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-8 text-center text-gray-400">
                      No submissions yet. Start solving problems!
                    </td>
                  </tr>
                ) : (
                  recentSubmissions.map((submission) => (
                    <tr key={submission.id} className="hover:bg-gray-700">
                      <td className="px-6 py-4 text-blue-400">Problem {submission.problemId}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 text-xs font-medium rounded ${getStatusColor(submission.status)}`}>
                          {submission.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-300 capitalize">{submission.language}</td>
                      <td className="px-6 py-4 text-gray-300">
                        {submission.runtime ? `${submission.runtime}ms` : '-'}
                      </td>
                      <td className="px-6 py-4 text-gray-300">
                        {submission.memory ? `${submission.memory}MB` : '-'}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;