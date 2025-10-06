import { NextResponse } from 'next/server';
import { getFarmById } from '@/data/mockData';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const farm = getFarmById(id);
    
    if (!farm) {
      return NextResponse.json(
        { error: 'Farm not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({ farm });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch farm data' },
      { status: 500 }
    );
  }
}
