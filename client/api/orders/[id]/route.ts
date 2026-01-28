import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { Order } from '@/lib/models';
import { verifyToken, getTokenFromRequest } from '@/lib/authUtils';

let mockOrders: any[] = [];

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const token = getTokenFromRequest(req);

    if (!token) {
      return NextResponse.json(
        { message: 'Not authorized, no token' },
        { status: 401 }
      );
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      return NextResponse.json(
        { message: 'Not authorized, token failed' },
        { status: 401 }
      );
    }

    const { id } = params;

    try {
      await connectDB();
      const order = await Order.findById(id).populate('user', 'name email');
      if (order) {
        return NextResponse.json(order);
      } else {
        return NextResponse.json(
          { message: 'Order not found' },
          { status: 404 }
        );
      }
    } catch (dbError) {
      console.log('Using mock order - DB Error:', dbError);
      const mockOrder = mockOrders.find(o => o._id === id);
      if (mockOrder) {
        return NextResponse.json(mockOrder);
      } else {
        return NextResponse.json(
          { message: 'Order not found' },
          { status: 404 }
        );
      }
    }
  } catch (error: any) {
    console.error('Order fetch error:', error.message);
    return NextResponse.json(
      { message: 'Order fetch failed', error: error.message },
      { status: 500 }
    );
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const token = getTokenFromRequest(req);

    if (!token) {
      return NextResponse.json(
        { message: 'Not authorized, no token' },
        { status: 401 }
      );
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      return NextResponse.json(
        { message: 'Not authorized, token failed' },
        { status: 401 }
      );
    }

    const { id } = params;
    const body = await req.json();

    try {
      await connectDB();
      const order = await Order.findById(id);

      if (order) {
        order.isPaid = true;
        order.paidAt = new Date();
        const updatedOrder = await order.save();
        return NextResponse.json(updatedOrder);
      } else {
        return NextResponse.json(
          { message: 'Order not found' },
          { status: 404 }
        );
      }
    } catch (dbError) {
      console.log('Using mock order update - DB Error:', dbError);
      const mockOrderIndex = mockOrders.findIndex(o => o._id === id);
      if (mockOrderIndex !== -1) {
        mockOrders[mockOrderIndex].isPaid = true;
        mockOrders[mockOrderIndex].paidAt = new Date();
        return NextResponse.json(mockOrders[mockOrderIndex]);
      } else {
        return NextResponse.json(
          { message: 'Order not found' },
          { status: 404 }
        );
      }
    }
  } catch (error: any) {
    console.error('Order update error:', error.message);
    return NextResponse.json(
      { message: 'Order update failed', error: error.message },
      { status: 500 }
    );
  }
}
