import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Code2, User, Sun, Moon } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { toggleTheme } from '../store/themeSlice';

const Header: React.FC = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const { user } = useSelector((state: RootState) => state.auth);
  const { isDarkMode } = useSelector((state: RootState) => state.theme);

  const isActive = (path: string) => location.pathname === path;

  const handleThemeToggle = () => {
    dispatch(toggleTheme());
  };

  return (
    <header className="bg-gray-900 border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <Link to="/" className="flex items-center space-x-2 text-white hover:text-emerald-400 transition-colors">
              <Code2 size={24} />
              <span className="text-xl font-bold">CodeChallenge</span>
            </Link>
            
            <nav className="flex space-x-6">
              <Link 
                to="/problems" 
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive('/problems') 
                    ? 'text-emerald-400 bg-gray-800' 
                    : 'text-gray-300 hover:text-white hover:bg-gray-700'
                }`}
              >
                Problems
              </Link>
              <Link 
                to="/playground" 
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive('/playground') 
                    ? 'text-emerald-400 bg-gray-800' 
                    : 'text-gray-300 hover:text-white hover:bg-gray-700'
                }`}
              >
                Playground
              </Link>
              <Link 
                to="/submissions" 
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive('/submissions') 
                    ? 'text-emerald-400 bg-gray-800' 
                    : 'text-gray-300 hover:text-white hover:bg-gray-700'
                }`}
              >
                Submissions
              </Link>
              <Link 
                to="/profile" 
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive('/profile') 
                    ? 'text-emerald-400 bg-gray-800' 
                    : 'text-gray-300 hover:text-white hover:bg-gray-700'
                }`}
              >
                Profile
              </Link>
            </nav>
          </div>

          <div className="flex items-center">
            <button
              onClick={handleThemeToggle}
              className="flex items-center justify-center w-10 h-10 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white transition-colors mr-4"
              title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2 text-gray-300">
                <User size={16} />
                <span className="text-sm">{user?.username}</span>
              </div>
              <div className="text-emerald-400 text-sm font-medium">
                {user?.solvedCount} solved
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;