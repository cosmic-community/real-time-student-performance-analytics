// Base Cosmic object interface
export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

// Student object type with statistical data
export interface Student extends CosmicObject {
  type: 'students';
  metadata: {
    student_id: string;
    test_score?: number;
    enrollment_date: string;
  };
}

// Statistical calculations
export interface ClassStatistics {
  mean: number;
  standardDeviation: number;
  totalStudents: number;
  scoresEntered: number;
}

export interface StudentPerformance {
  student: Student;
  zScore: number;
  percentileRank: number;
  performanceLevel: 'above' | 'average' | 'below';
}

// API response types
export interface CosmicResponse<T> {
  objects: T[];
  total: number;
}

// Type guard for runtime validation
export function isStudent(obj: CosmicObject): obj is Student {
  return obj.type === 'students';
}