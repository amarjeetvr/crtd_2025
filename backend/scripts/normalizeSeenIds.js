#!/usr/bin/env node
// One-time script: normalize AdminNotification.seenIds by removing trailing -<number>
// Usage: set MONGO_URL="mongodb://..." && node backend/scripts/normalizeSeenIds.js

import mongoose from 'mongoose';
import dotenv from 'dotenv';
import AdminNotification from '../models/superAdminModels/adminNotification.model.js';

dotenv.config();

const run = async () => {
  if (!process.env.MONGO_URL) {
    console.error('Please set MONGO_URL env var to your MongoDB connection string');
    process.exit(1);
  }
  await mongoose.connect(process.env.MONGO_URL, { });
  console.log('Connected to', process.env.MONGO_URL);

  const docs = await AdminNotification.find({});
  console.log('Found', docs.length, 'AdminNotification docs');

  for (const d of docs) {
    const orig = d.seenIds || [];
    const norm = Array.from(new Set(orig.map(s => (typeof s === 'string' ? s.replace(/-\d+$/,'') : s))));
    if (JSON.stringify(orig) !== JSON.stringify(norm)) {
      d.seenIds = norm;
      await d.save();
      console.log('Normalized', d.adminId, d.dateKey, '->', norm);
    }
  }

  console.log('Done');
  process.exit(0);
};

run().catch(e => { console.error(e); process.exit(1); });
