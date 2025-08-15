import { createSlice } from '@reduxjs/toolkit';
import { AuthState, User } from '../types';

// Mock user for demo purposes
const mockUser: User = {
  id: '1',
  username: 'CodeMaster',
  email: 'codemaster@example.com',
  solvedCount: 42,
  easyCount: 25,
  mediumCount: 15,
  hardCount: 2,
  createdAt: new Date('2024-01-01'),
};

const initialState: AuthState = {
  user: mockUser,
  isAuthenticated: true, // Always authenticated for demo
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // Keep reducers for potential future use
    loginStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    loginSuccess: (state, action) => {
      state.loading = false;
      state.user = action.payload;
      state.isAuthenticated = true;
    },
    loginFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
    },
    updateUserStats: (state, action) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
      }
    },
  },
});

export const { loginStart, loginSuccess, loginFailure, logout, updateUserStats } = authSlice.actions;

export default authSlice.reducer;