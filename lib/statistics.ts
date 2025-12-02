import { Student, ClassStatistics, StudentPerformance } from '@/types';

// Calculate class statistics
export function calculateClassStatistics(students: Student[]): ClassStatistics {
  const scoresWithValues = students
    .map(s => s.metadata.test_score)
    .filter((score): score is number => typeof score === 'number' && !isNaN(score));
  
  if (scoresWithValues.length === 0) {
    return {
      mean: 0,
      standardDeviation: 0,
      totalStudents: students.length,
      scoresEntered: 0
    };
  }
  
  // Calculate mean
  const mean = scoresWithValues.reduce((sum, score) => sum + score, 0) / scoresWithValues.length;
  
  // Calculate standard deviation
  const variance = scoresWithValues.reduce((sum, score) => 
    sum + Math.pow(score - mean, 2), 0
  ) / scoresWithValues.length;
  
  const standardDeviation = Math.sqrt(variance);
  
  return {
    mean,
    standardDeviation,
    totalStudents: students.length,
    scoresEntered: scoresWithValues.length
  };
}

// Calculate z-score for a student
export function calculateZScore(score: number, mean: number, stdDev: number): number {
  if (stdDev === 0) return 0;
  return (score - mean) / stdDev;
}

// Calculate percentile rank using normal distribution approximation
export function calculatePercentileRank(zScore: number): number {
  // Using error function approximation for cumulative normal distribution
  const t = 1 / (1 + 0.2316419 * Math.abs(zScore));
  const d = 0.3989423 * Math.exp(-zScore * zScore / 2);
  const probability = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  
  let percentile: number;
  if (zScore >= 0) {
    percentile = (1 - probability) * 100;
  } else {
    percentile = probability * 100;
  }
  
  return Math.round(percentile * 10) / 10; // Round to 1 decimal place
}

// Determine performance level based on z-score
export function getPerformanceLevel(zScore: number): 'above' | 'average' | 'below' {
  if (zScore > 0.5) return 'above';
  if (zScore < -0.5) return 'below';
  return 'average';
}

// Calculate all performance metrics for students
export function calculateStudentPerformance(
  students: Student[],
  statistics: ClassStatistics
): StudentPerformance[] {
  return students
    .filter(student => typeof student.metadata.test_score === 'number')
    .map(student => {
      const score = student.metadata.test_score as number;
      const zScore = calculateZScore(score, statistics.mean, statistics.standardDeviation);
      const percentileRank = calculatePercentileRank(zScore);
      const performanceLevel = getPerformanceLevel(zScore);
      
      return {
        student,
        zScore,
        percentileRank,
        performanceLevel
      };
    })
    .sort((a, b) => b.zScore - a.zScore); // Sort by z-score descending
}