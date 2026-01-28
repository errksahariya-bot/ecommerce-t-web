import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { Order } from '@/lib/models';
import { verifyToken, getTokenFromRequest } from '@/lib/authUtils';

const mockOrders: any[] = [];

export async function POST(req: NextRequest) {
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

    const {
      orderItems,
      shippingAddress,
      paymentMethod,
      itemsPrice,
      taxPrice,
      shippingPrice,
      totalPrice,
    } = await req.json();

    if (!orderItems || orderItems.length === 0) {
      return NextResponse.json(
        { message: 'No order items' },
        { status: 400 }
      );
    }

    try {
      await connectDB();
      const order = new Order({
        orderItems,
        user: decoded.id,
        shippingAddress,
        paymentMethod,
        itemsPrice,
        taxPrice,
        shippingPrice,
        totalPrice,
      });

      const createdOrder = await order.save();
      return NextResponse.json(createdOrder, { status: 201 });
    } catch (dbError) {
      console.log('Using mock order - DB Error:', dbError);
      const mockOrder = {
        _id: 'mock-order-' + Date.now(),
        orderItems,
        user: decoded.id,
        shippingAddress,
        paymentMethod,
        itemsPrice,
        taxPrice,
        shippingPrice,
        totalPrice,
        isPaid: false,
        isDelivered: false,
        createdAt: new Date(),
      };
      mockOrders.push(mockOrder);
      return NextResponse.json(mockOrder, { status: 201 });
    }
  } catch (error: any) {
    console.error('Order creation error:', error.message);
    return NextResponse.json(
      { message: 'Order creation failed', error: error.message },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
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

    try {
      await connectDB();
      const orders = await Order.find({ user: decoded.id });
      return NextResponse.json(orders);
    } catch (dbError) {
      console.log('Using mock orders - DB Error:', dbError);
      const userOrders = mockOrders.filter(o => o.user === decoded.id);
      return NextResponse.json(userOrders);
    }
  } catch (error: any) {
    console.error('Orders fetch error:', error.message);
    return NextResponse.json(
      { message: 'Orders fetch failed', error: error.message },
      { status: 500 }
    );
  }
}
