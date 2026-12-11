import bcrypt from 'bcryptjs';
import User from '../models/User.js';

export async function seedSuperAdmin() {

  const email = (process.env.SUPERADMIN_EMAIL || 'superadmin@hiretrack.local').toLowerCase().trim();

  const password = process.env.SUPERADMIN_PASSWORD || 'HireTrack@Admin123';

  const existing = await User.findOne({ email }).select('+password');
  if (!existing) {
    await User.create({
      name: process.env.SUPERADMIN_NAME || 'HireTrack Super Admin',
      email,
      password: await bcrypt.hash(password, 12),
      role: 'superadmin'
    });

    console.log(`Built-in superadmin account created: ${email}`);
  } 
  else if (existing.role !== 'superadmin') {
    existing.role = 'superadmin';
    await existing.save();
    console.log(`Superadmin role ensured for: ${email}`);
  }
  else {
    console.log(`Built-in superadmin account available: ${email}`);
  }
}
