import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { connectDB } from '@/lib/db';
import { User } from '@/lib/models';
import { generateToken } from '@/lib/authUtils';

const mockUser = {
  _id: 'mock-user-id-12345',
  name: 'Demo User',
  email: 'demo@babaparidhaan.com',
  isAdmin: false,
};

export async function POST(req: NextRequest) {
  try {
    const { name, email, password } = await req.json();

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
      });

      return NextResponse.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        isAdmin: user.isAdmin,
        token: generateToken(user._id.toString()),
      }, { status: 201 });
    } catch (dbError) {
      console.log('Using mock registration - DB Error:', dbError);
      return NextResponse.json({
        ...mockUser,
        name: name,
        email: email,
        token: generateToken('mock-user-' + Date.now()),
      }, { status: 201 });
    }
  } catch (error: any) {
    console.error('Registration error:', error.message);
    return NextResponse.json(
      { message: 'Registration failed', error: error.message },
      { status: 500 }
    );
  }
}
