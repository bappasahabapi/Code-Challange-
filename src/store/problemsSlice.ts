import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ProblemsState, Problem, Submission } from '../types';
import { mockProblems } from '../utils/mockData';
import { updateUserStats } from './authSlice';

const initialState: ProblemsState = {
  problems: mockProblems,
  currentProblem: null,
  submissions: [],
  loading: false,
  error: null,
  filters: {
    difficulty: '',
    category: '',
    status: '',
    search: '',
  },
};

const problemsSlice = createSlice({
  name: 'problems',
  initialState,
  reducers: {
    setCurrentProblem: (state, action: PayloadAction<Problem>) => {
      state.currentProblem = action.payload;
    },
    setFilters: (state, action: PayloadAction<Partial<ProblemsState['filters']>>) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    submitSolution: (state, action: PayloadAction<Submission>) => {
      state.submissions.push(action.payload);
      
      // Update problem solved status if accepted
      if (action.payload.status === 'Accepted') {
        const problemIndex = state.problems.findIndex(p => p.id === action.payload.problemId);
        if (problemIndex !== -1) {
          state.problems[problemIndex].isSolved = true;
        }
      }
    },
    addSubmission: (state, action: PayloadAction<Omit<Submission, 'id' | 'createdAt'>>) => {
      const submission: Submission = {
        ...action.payload,
        id: Math.random().toString(36).substr(2, 9),
        createdAt: new Date(),
      };
      state.submissions.push(submission);
      
      // Update problem solved status if accepted
      if (submission.status === 'Accepted') {
        const problemIndex = state.problems.findIndex(p => p.id === submission.problemId);
        if (problemIndex !== -1) {
          state.problems[problemIndex].isSolved = true;
        }
      }
    },
    clearCurrentProblem: (state) => {
      state.currentProblem = null;
    },
  },
});

export const { setCurrentProblem, setFilters, submitSolution, addSubmission, clearCurrentProblem } = problemsSlice.actions;

export default problemsSlice.reducer;