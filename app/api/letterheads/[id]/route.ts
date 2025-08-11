import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const { companyName, phone, email, website, address, logo } = body;

    const letterhead = await prisma.letterHead.update({
      where: { id: params.id },
      data: {
        companyName: companyName || undefined,
        phone: phone || null,
        email: email || null,
        website: website || null,
        address: address || null,
        logo: logo || null,
      },
    });

    return NextResponse.json({ letterhead });
  } catch (error) {
    console.error('Error updating letterhead:', error);
    return NextResponse.json(
      { error: 'Failed to update letterhead' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await prisma.letterHead.delete({
      where: { id: params.id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting letterhead:', error);
    return NextResponse.json(
      { error: 'Failed to delete letterhead' },
      { status: 500 }
    );
  }
}

