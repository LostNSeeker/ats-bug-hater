import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET() {
  try {
    const letterheads = await prisma.letterHead.findMany({
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ letterheads });
  } catch (error) {
    console.error('Error fetching letterheads:', error);
    return NextResponse.json(
      { error: 'Failed to fetch letterheads' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { companyName, phone, email, website, address, logo } = body;

    if (!companyName) {
      return NextResponse.json(
        { error: 'Company name is required' },
        { status: 400 }
      );
    }

    const letterhead = await prisma.letterHead.create({
      data: {
        companyName,
        phone: phone || null,
        email: email || null,
        website: website || null,
        address: address || null,
        logo: logo || null,
      },
    });

    return NextResponse.json({ letterhead });
  } catch (error) {
    console.error('Error creating letterhead:', error);
    return NextResponse.json(
      { error: 'Failed to create letterhead' },
      { status: 500 }
    );
  }
}

