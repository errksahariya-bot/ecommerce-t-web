import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { connectDB } from '@/lib/db';
import { User } from '@/lib/models';
import { generateToken } from '@/lib/authUtils';

// Admin creation - use a secure admin key from environment
const ADMIN_KEY = process.env.ADMIN_SECRET_KEY || 'change-me-in-production';

export async function POST(req: NextRequest) {
  try {
    const { name, email, password, adminKey } = await req.json();

    // Verify admin key
    if (adminKey !== ADMIN_KEY) {
      return NextResponse.json(
        { message: 'Invalid admin key' },
        { status: 403 }
      );
    }

    if (!name || !email || !password) {
      return NextResponse.json(
        { message: 'Please provide name, email, and password' },
        { status: 400 }
      );
    }

    try {
      await connectDB();
      const userExists = await User.findOne({ email });

      if (userExists) {
        return NextResponse.json(
          { message: 'User already exists' },
          { status: 400 }
        );
      }

      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);

      const user = await User.create({
        name,
        email,
        password: hashedPassword,
        isAdmin: true,
      });

      return NextResponse.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        isAdmin: user.isAdmin,
        token: generateToken(user._id.toString()),
        message: 'Admin user created successfully'
      }, { status: 201 });
    } catch (dbError) {
      console.log('Admin creation error:', dbError);
      return NextResponse.json({
        _id: 'mock-admin-' + Date.now(),
        name: name,
        email: email,
        isAdmin: true,
        token: generateToken('mock-admin-' + Date.now()),
        message: 'Admin user created (mock mode)'
      }, { status: 201 });
    }
  } catch (error: any) {
    console.error('Admin creation error:', error.message);
    return NextResponse.json(
      { message: 'Admin creation failed', error: error.message },
      { status: 500 }
    );
  }
}
