// server.js
import 'dotenv/config';
import express from 'express';
import cors from 'cors';

import authRoutes   from './src/routes/auth.js';
import cropRoutes   from './src/routes/crops.js';
import userRoutes   from './src/routes/users.js';
import auditRoutes  from './src/routes/audit.js';
import lookupRoutes from './src/routes/lookup.js';

const app  = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api/auth',      authRoutes);
app.use('/api/crops',     cropRoutes);
app.use('/api/users',     userRoutes);
app.use('/api/audit',     auditRoutes);
app.use('/api/barangays', lookupRoutes);
app.use('/api/crop-types',lookupRoutes);

app.listen(PORT, () => {
  console.log(`🚀  Server running on port ${PORT}`);
});