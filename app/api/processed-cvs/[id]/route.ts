import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const processedCV = await prisma.processedCV.findUnique({
      where: { id: params.id },
    });

    if (!processedCV) {
      return NextResponse.json(
        { error: 'Processed CV not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      id: processedCV.id,
      originalFileName: processedCV.originalFileName,
      originalContent: processedCV.originalContent,
      candidateData: JSON.parse(processedCV.extractedData),
      anonymizedContent: processedCV.personalInfoRemoved,
      createdAt: processedCV.createdAt,
    });
  } catch (error) {
    console.error('Error fetching processed CV:', error);
    return NextResponse.json(
      { error: 'Failed to fetch processed CV' },
      { status: 500 }
    );
  }
}

