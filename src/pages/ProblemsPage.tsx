import React from 'react';
import ProblemList from '../components/ProblemList';

const ProblemsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-900">
      <ProblemList />
    </div>
  );
};

export default ProblemsPage;