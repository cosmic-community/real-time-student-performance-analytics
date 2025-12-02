// app/api/students/[id]/route.ts
import { NextResponse } from 'next/server';
import { cosmic } from '@/lib/cosmic';

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { testScore } = body;
    
    if (typeof testScore !== 'number') {
      return NextResponse.json(
        { error: 'Test score must be a number' },
        { status: 400 }
      );
    }
    
    const response = await cosmic.objects.updateOne(id, {
      metadata: {
        test_score: testScore
      }
    });
    
    return NextResponse.json({ student: response.object });
  } catch (error) {
    console.error('Error updating student:', error);
    return NextResponse.json(
      { error: 'Failed to update student' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    await cosmic.objects.deleteOne(id);
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting student:', error);
    return NextResponse.json(
      { error: 'Failed to delete student' },
      { status: 500 }
    );
  }
}