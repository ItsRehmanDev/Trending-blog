import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from './utils';

export interface AuthRequest extends NextRequest {
  userId?: string;
}

export const authMiddleware = async (request: NextRequest) => {
  const token = request.headers.get('authorization')?.replace('Bearer ', '');

  if (!token) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const decoded = verifyToken(token);

  if (!decoded) {
    return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
  }

  return decoded.userId;
};

export const adminMiddleware = async (request: NextRequest, userId: string) => {
  // Check if user is admin
  // This would typically involve a database query
  return true; // Simplified for this example
};
