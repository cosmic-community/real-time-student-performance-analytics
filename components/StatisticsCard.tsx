import { ClassStatistics } from '@/types';

interface StatisticsCardProps {
  statistics: ClassStatistics;
}

export default function StatisticsCard({ statistics }: StatisticsCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">
        Class Statistics
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div>
          <p className="text-sm text-gray-500 mb-1">Mean (Average)</p>
          <p className="text-2xl font-bold text-gray-900">
            {statistics.scoresEntered > 0 ? statistics.mean.toFixed(2) : '—'}
          </p>
        </div>
        
        <div>
          <p className="text-sm text-gray-500 mb-1">Standard Deviation</p>
          <p className="text-2xl font-bold text-gray-900">
            {statistics.scoresEntered > 0 ? statistics.standardDeviation.toFixed(2) : '—'}
          </p>
        </div>
        
        <div>
          <p className="text-sm text-gray-500 mb-1">Scores Entered</p>
          <p className="text-2xl font-bold text-gray-900">
            {statistics.scoresEntered}
          </p>
        </div>
        
        <div>
          <p className="text-sm text-gray-500 mb-1">Total Students</p>
          <p className="text-2xl font-bold text-gray-900">
            {statistics.totalStudents}
          </p>
        </div>
      </div>
      
      {statistics.scoresEntered === 0 && (
        <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-800">
            No test scores entered yet. Add student scores to see statistical analysis.
          </p>
        </div>
      )}
    </div>
  );
}