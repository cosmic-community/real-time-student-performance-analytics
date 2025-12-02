'use client';

import { StudentPerformance, ClassStatistics } from '@/types';
import { useState } from 'react';

interface StudentTableProps {
  performanceData: StudentPerformance[];
  statistics: ClassStatistics;
}

export default function StudentTable({ performanceData, statistics }: StudentTableProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editScore, setEditScore] = useState<string>('');

  const handleEdit = (id: string, currentScore?: number) => {
    setEditingId(id);
    setEditScore(currentScore?.toString() || '');
  };

  const handleSave = async (id: string) => {
    try {
      const score = parseFloat(editScore);
      if (isNaN(score)) {
        alert('Please enter a valid number');
        return;
      }

      const response = await fetch(`/api/students/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ testScore: score })
      });

      if (!response.ok) throw new Error('Failed to update score');

      setEditingId(null);
      window.location.reload(); // Refresh to show updated statistics
    } catch (error) {
      console.error('Error updating score:', error);
      alert('Failed to update score');
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditScore('');
  };

  const getPerformanceColor = (level: string) => {
    switch (level) {
      case 'above': return 'bg-green-100 text-green-800';
      case 'average': return 'bg-yellow-100 text-yellow-800';
      case 'below': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPerformanceLabel = (level: string) => {
    switch (level) {
      case 'above': return 'Above Average';
      case 'average': return 'Average';
      case 'below': return 'Below Average';
      default: return 'N/A';
    }
  };

  if (performanceData.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
        <p className="text-gray-500">No student data available yet.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">
          Student Performance
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Click on a score to edit it and see real-time statistical updates
        </p>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Student Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Student ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Test Score
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Z-Score
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Percentile Rank
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Performance
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {performanceData.map(({ student, zScore, percentileRank, performanceLevel }) => (
              <tr key={student.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">
                    {student.title}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-500">
                    {student.metadata.student_id}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {editingId === student.id ? (
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        value={editScore}
                        onChange={(e) => setEditScore(e.target.value)}
                        className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
                        autoFocus
                      />
                      <button
                        onClick={() => handleSave(student.id)}
                        className="px-2 py-1 bg-primary text-white text-xs rounded hover:bg-blue-700"
                      >
                        Save
                      </button>
                      <button
                        onClick={handleCancel}
                        className="px-2 py-1 bg-gray-300 text-gray-700 text-xs rounded hover:bg-gray-400"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleEdit(student.id, student.metadata.test_score)}
                      className="text-sm font-medium text-primary hover:text-blue-700 cursor-pointer"
                    >
                      {student.metadata.test_score?.toFixed(1) || '—'}
                    </button>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">
                    {zScore.toFixed(2)}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">
                    {percentileRank.toFixed(1)}%
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPerformanceColor(performanceLevel)}`}>
                    {getPerformanceLabel(performanceLevel)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}