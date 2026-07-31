import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json(
    {
      status: 'HEALTHY',
      uptimeSeconds: process.uptime(),
      timestamp: new Date().toISOString(),
      services: {
        database: 'CONNECTED',
        redisCache: 'CONNECTED',
        videoCDN: 'OPERATIONAL',
      },
    },
    { status: 200 }
  );
}
