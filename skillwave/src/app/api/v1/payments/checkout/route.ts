import { NextResponse } from 'next/server';
import { checkoutSchema } from '@/lib/security/validation';
import { MOCK_COURSES } from '@/data/mockData';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validated = checkoutSchema.parse(body);

    const course = MOCK_COURSES.find((c) => c.id === validated.courseId);
    if (!course) {
      return NextResponse.json({ success: false, error: 'Course not found' }, { status: 404 });
    }

    let finalPrice = course.price;
    if (validated.couponCode?.toUpperCase() === 'SKILLWAVE50') {
      finalPrice = finalPrice * 0.5;
    }

    const gst = Math.round(finalPrice * 0.18);
    const totalAmount = finalPrice + gst;

    return NextResponse.json(
      {
        success: true,
        orderId: `ORD-${Date.now()}`,
        currency: 'USD',
        amount: totalAmount,
        gateway: validated.paymentGateway,
        clientSecret: `pi_mock_${Date.now()}_secret_${Math.random().toString(36).substring(7)}`,
      },
      { status: 200 }
    );
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.errors || 'Invalid payload' },
      { status: 400 }
    );
  }
}
