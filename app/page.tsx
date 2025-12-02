import { getStudents } from '@/lib/cosmic';
import { calculateClassStatistics, calculateStudentPerformance } from '@/lib/statistics';
import { Student } from '@/types';
import StatisticsCard from '@/components/StatisticsCard';
import StudentTable from '@/components/StudentTable';
import Header from '@/components/Header';

export default async function HomePage() {
  const students = await getStudents() as Student[];
  const statistics = calculateClassStatistics(students);
  const performanceData = calculateStudentPerformance(students, statistics);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Student Performance Analytics
          </h1>
          <p className="text-gray-600">
            Real-time statistical analysis with z-scores and percentile rankings
          </p>
        </div>

        <StatisticsCard statistics={statistics} />

        <div className="mt-8">
          <StudentTable 
            performanceData={performanceData}
            statistics={statistics}
          />
        </div>
      </main>
    </div>
  );
}