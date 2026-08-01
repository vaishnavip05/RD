import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import User from '../models/User.js';

// Load environmental variables dynamically relative to script location
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '../.env') });

const seedUsers = [
  {
    name: 'Dr. Ramesh Kumar',
    email: 'hod@srmist.edu.in',
    password: 'srmist_hod_secure_pass_2026',
    role: 'HOD',
  },
  {
    name: 'Dr. Priya Sharma',
    email: 'randd@srmist.edu.in',
    password: 'srmist_rd_secure_pass_2026',
    role: 'R&D Coordinator',
  },
];

const runSeed = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/srmist_research_portal';
    console.log(`[Seeder] Connecting to MongoDB at ${mongoUri}...`);
    
    await mongoose.connect(mongoUri);
    console.log('[Seeder] Database connection established.');

    // Clean existing users
    console.log('[Seeder] Clearing user collection tables...');
    await User.deleteMany({});
    console.log('[Seeder] Users collection cleared.');

    // Write new users (triggers password pre-save hashing)
    console.log('[Seeder] Injecting default seed credentials...');
    const inserted = await User.create(seedUsers);
    
    console.log('[Seeder] Seed task completed successfully. Created users:');
    inserted.forEach((u) => {
      console.log(`  -> Name: ${u.name} | Email: ${u.email} | Role: ${u.role}`);
    });

    // Close connections
    await mongoose.disconnect();
    console.log('[Seeder] Database disconnected safely.');
    process.exit(0);
  } catch (error) {
    console.error(`[Seeder] Database seed failed: ${error.message}`);
    process.exit(1);
  }
};

runSeed();
