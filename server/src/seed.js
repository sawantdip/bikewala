import 'dotenv/config';
import mongoose from 'mongoose';
import {Bike} from './models/index.js';
import {bikes} from './data/bikes.js';
if(!process.env.MONGODB_URI)throw new Error('MONGODB_URI is required');
await mongoose.connect(process.env.MONGODB_URI);for(const bike of bikes)await Bike.updateOne({slug:bike.slug},{$setOnInsert:bike},{upsert:true});console.log('Sample inventory added; existing bikes preserved.');await mongoose.disconnect();
