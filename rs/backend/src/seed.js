import 'dotenv/config';import mongoose from 'mongoose';import bcrypt from 'bcryptjs';import User from './models/User.js';
import dns from 'node:dns';

dns.setServers(['8.8.8.8', '8.8.4.4']);
await mongoose.connect(process.env.MONGODB_URI);
const email=(process.env.ADMIN_EMAIL||'admin@example.com').toLowerCase();
const password=process.env.ADMIN_PASSWORD||'ChangeMe123!';
let user=await User.findOne({email});
if(!user) user=await User.create({name:'Real Estate Admin',email,password:await bcrypt.hash(password,12),role:'admin'});
else {user.role='admin';await user.save();}
console.log(`Admin ready: ${email}`);
if(!process.env.ADMIN_PASSWORD) console.log('Temporary password: ChangeMe123! (change it immediately after first login)');
await mongoose.disconnect();
