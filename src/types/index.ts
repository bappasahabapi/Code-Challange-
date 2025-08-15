export interface Problem {
  id: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  category: string;
  description: string;
  examples: Example[];
  constraints: string[];
  starterCode: Record<string, string>;
  testCases: TestCase[];
  acceptance: number;
  tags: string[];
  isSolved?: boolean;
  solutionDetails?: {
    approach: string;
    pseudoCode: string[];
    timeComplexity: string;
    spaceComplexity: string;
    keyInsights: string[];
  };
}

export interface Example {
  input: string;
  output: string;
  explanation?: string;
}

export interface TestCase {
  input: string;
  expectedOutput: string;
}

export interface Submission {
  id: string;
  problemId: string;
  code: string;
  language: string;
  status: 'Accepted' | 'Wrong Answer' | 'Time Limit Exceeded' | 'Runtime Error';
  runtime?: number;
  memory?: number;
  createdAt: Date;
}

export interface ProblemsState {
  problems: Problem[];
  currentProblem: Problem | null;
  submissions: Submission[];
  loading: boolean;
  error: string | null;
  filters: {
    difficulty: string;
    category: string;
    status: string;
    search: string;
  };
}

export interface User {
  id: string;
  username: string;
  email: string;
  solvedCount: number;
  easyCount: number;
  mediumCount: number;
  hardCount: number;
  createdAt: Date;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}