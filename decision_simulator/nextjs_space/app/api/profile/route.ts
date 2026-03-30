export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth-options';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const userId = (session.user as { id?: string })?.id;
    if (!userId) return NextResponse.json({ error: 'No user id' }, { status: 401 });
    const profile = await prisma.profile.findUnique({ where: { userId } });
    return NextResponse.json(profile ?? {});
  } catch (err: unknown) {
    console.error(err);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const userId = (session.user as { id?: string })?.id;
    if (!userId) return NextResponse.json({ error: 'No user id' }, { status: 401 });
    const body = await req.json();
    const profile = await prisma.profile.upsert({
      where: { userId },
      update: {
        age: body?.age ?? 25,
        income: body?.income ?? 50000,
        city: body?.city ?? '',
        debt: body?.debt ?? 0,
        goals: body?.goals ?? '',
      },
      create: {
        userId,
        age: body?.age ?? 25,
        income: body?.income ?? 50000,
        city: body?.city ?? '',
        debt: body?.debt ?? 0,
        goals: body?.goals ?? '',
      },
    });
    return NextResponse.json(profile);
  } catch (err: unknown) {
    console.error(err);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}
