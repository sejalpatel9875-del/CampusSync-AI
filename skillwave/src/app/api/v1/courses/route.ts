import { NextResponse } from 'next/server';
import { MOCK_COURSES } from '@/data/mockData';
import { cache } from '@/lib/cache/redis';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');
  const query = searchParams.get('query');
  const cacheKey = `courses:${category || 'all'}:${query || 'all'}`;

  // Check Cache First
  const cachedData = cache.get(cacheKey);
  if (cachedData) {
    return NextResponse.json({ success: true, cached: true, data: cachedData }, { status: 200 });
  }

  let results = MOCK_COURSES;
  if (category && category !== 'All') {
    results = results.filter((c) => c.category === category);
  }
  if (query) {
    results = results.filter((c) => c.title.toLowerCase().includes(query.toLowerCase()));
  }

  // Cache results for 5 minutes
  cache.set(cacheKey, results, 300);

  return NextResponse.json(
    {
      success: true,
      count: results.length,
      data: results,
    },
    { status: 200 }
  );
}
