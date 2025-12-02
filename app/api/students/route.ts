import { NextResponse } from 'next/server';
import { cosmic } from '@/lib/cosmic';

export async function GET() {
  try {
    const response = await cosmic.objects
      .find({ type: 'students' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    return NextResponse.json({ students: response.objects });
  } catch (error) {
    console.error('Error fetching students:', error);
    return NextResponse.json(
      { error: 'Failed to fetch students' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, studentId, testScore } = body;
    
    if (!name || !studentId) {
      return NextResponse.json(
        { error: 'Name and student ID are required' },
        { status: 400 }
      );
    }
    
    const response = await cosmic.objects.insertOne({
      type: 'students',
      title: name,
      metadata: {
        student_id: studentId,
        test_score: testScore || 0,
        enrollment_date: new Date().toISOString()
      }
    });
    
    return NextResponse.json({ student: response.object });
  } catch (error) {
    console.error('Error creating student:', error);
    return NextResponse.json(
      { error: 'Failed to create student' },
      { status: 500 }
    );
  }
}