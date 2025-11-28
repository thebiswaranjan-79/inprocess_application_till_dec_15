import mongoose from 'mongoose';
import { NODE_ENV, DEV_DB_URL, PROD_DB_URL } from './serverConfig.js';

export default async function connectDB() {
  try {
    if (NODE_ENV === 'development') {
      await mongoose.connect(DEV_DB_URL);
      console.log('Connected to Development Database');
    } else if (NODE_ENV === 'production') {
      await mongoose.connect(PROD_DB_URL);
      console.log('Connected to Production Database');
    }
  } catch (error) {
    console.log('Error Connecting to Database', error);
  }
}
