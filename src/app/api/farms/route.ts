import { NextResponse } from 'next/server';
import { getAllFarms, getFarmMetrics } from '@/data/mockData';

export async function GET() {
  try {
    const farms = getAllFarms();
    const metrics = getFarmMetrics();
    
    return NextResponse.json({
      farms,
      metrics
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch farms data' },
      { status: 500 }
    );
  }
}
