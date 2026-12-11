import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const requireAuth = asyncHandler(async (req, res, next) => {
  const [scheme, token] = (req.headers.authorization || '').split(' ');
  
  if (scheme !== 'Bearer' || !token) 
    return res.status(401).json({ message: 'Authentication required' });
  let payload;
  try { 
    payload = jwt.verify(token, process.env.JWT_SECRET); 
  }
  catch { 
    return res.status(401).json({ message: 'Invalid or expired token' }); 
  }
  const user = await User.findById(payload.sub);

  if (!user)
    return res.status(401).json({ message: 'Account no longer exists' });
  req.user = user;
  next();
});
