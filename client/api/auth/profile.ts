import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { User } from '@/lib/models';
import { verifyToken, getTokenFromRequest } from '@/lib/authUtils';

const mockUser = {
  _id: 'mock-user-id-12345',
  name: 'Demo User',
  email: 'demo@babaparidhaan.com',
  isAdmin: false,
};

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
      const user = await User.findById(decoded.id).select('-password');
      if (user) {
        return NextResponse.json({
          _id: user._id,
          name: user.name,
          email: user.email,
          isAdmin: user.isAdmin,
        });
      } else {
        return NextResponse.json(
          { message: 'User not found' },
          { status: 404 }
        );
      }
    } catch (dbError) {
      console.log('Using mock profile - DB Error:', dbError);
      return NextResponse.json(decoded || mockUser);
    }
  } catch (error: any) {
    console.error('Profile error:', error.message);
    return NextResponse.json(
      { message: 'Profile fetch failed', error: error.message },
      { status: 500 }
    );
  }
}
