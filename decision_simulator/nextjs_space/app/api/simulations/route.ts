export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth-options';
import { prisma } from '@/lib/prisma';
import { runSimulation } from '@/lib/simulation-engine';
import { SimulationInput } from '@/lib/types';

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const userId = (session.user as { id?: string })?.id;
    if (!userId) return NextResponse.json({ error: 'No user id' }, { status: 401 });

    const body = await req.json();
    const input: SimulationInput = body ?? {};
    const results = runSimulation(input);

    const simulation = await prisma.simulation.create({
      data: {
        userId,
        title: body?.title ?? 'Simulation',
        profileData: JSON.parse(JSON.stringify(input?.profile ?? {})),
        jobOptions: JSON.parse(JSON.stringify(input?.jobOptions ?? [])),
        businessIdeas: JSON.parse(JSON.stringify(input?.businessIdeas ?? [])),
        results: JSON.parse(JSON.stringify(results ?? {})),
        yearsProjected: input?.yearsToProject ?? 10,
      },
    });

    return NextResponse.json({ id: simulation.id, results });
  } catch (err: unknown) {
    console.error('Simulation error:', err);
    return NextResponse.json({ error: 'Failed to run simulation' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const userId = (session.user as { id?: string })?.id;
    if (!userId) return NextResponse.json({ error: 'No user id' }, { status: 401 });

    const simulations = await prisma.simulation.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      take: 20,
    });

    return NextResponse.json(simulations);
  } catch (err: unknown) {
    console.error('Fetch simulations error:', err);
    return NextResponse.json({ error: 'Failed to fetch' }, { status: 500 });
  }
}
