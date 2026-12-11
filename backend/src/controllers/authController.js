import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { asyncHandler } from '../utils/asyncHandler.js';


const safeUser = u => ({
   id: u._id, 
   name: u.name,
    email: u.email, 
    role: u.role || 'recruiter'
   });
const tokenFor = u => jwt.sign({ 
  sub: u._id.toString() 
  }, 
  process.env.JWT_SECRET,
   { 
     expiresIn: process.env.JWT_EXPIRES_IN || '1d' 
   }
  
);


export const register = asyncHandler(async (req, res) => {

  const email = req.body.email.toLowerCase().trim();
  if (await User.exists({ email }))
     return res.status(409).json({ message: 'An account with this email already exists' });

  const user = await User.create({ name: req.body.name, email, password: await bcrypt.hash(req.body.password, 12), role: 'recruiter' });
  res.status(201).json({ token: tokenFor(user), user: safeUser(user) });
});


export const login = asyncHandler(async (req, res) => {
  const user = await User.findOne({ email: req.body.email.toLowerCase().trim() }).select('+password');
  if (!user || !(await bcrypt.compare(req.body.password, user.password)))
     return res.status(401).json({ message: 'Email or password is incorrect' });

  res.json({ token: tokenFor(user), user: safeUser(user) });
});


export const me = asyncHandler(async (req, res) => res.json({ user: safeUser(req.user) }));
