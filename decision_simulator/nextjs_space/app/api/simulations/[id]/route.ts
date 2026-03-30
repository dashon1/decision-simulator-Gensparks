export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth-options';
import { prisma } from '@/lib/prisma';

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const userId = (session.user as { id?: string })?.id;
    const sim = await prisma.simulation.findFirst({
      where: { id: params?.id, userId: userId ?? '' },
    });
    if (!sim) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json(sim);
  } catch (err: unknown) {
    console.error(err);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const userId = (session.user as { id?: string })?.id;
    const sim = await prisma.simulation.findFirst({
      where: { id: params?.id, userId: userId ?? '' },
    });
    if (!sim) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    await prisma.simulation.delete({ where: { id: params?.id } });
    return NextResponse.json({ success: true });
  } catch (err: unknown) {
    console.error(err);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}
