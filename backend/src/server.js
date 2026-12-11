import 'dotenv/config';
import app from './app.js';
import { connectDB } from './config/db.js';
import { seedSuperAdmin } from './config/seedSuperAdmin.js';

try {
  await connectDB();
  await seedSuperAdmin();
  const port = process.env.PORT || 5000;
  app.listen(port, () => console.log(`HireTrack API listening on ${port}`));
} 
catch (error) {
  console.error('Server startup failed:', error.message);
  process.exit(1);
}
