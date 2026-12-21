import jwt from 'jsonwebtoken';
import User from '../models/User.js';
export async function optionalAuth(req,_res,next) {
  try { const token=req.cookies?.[process.env.COOKIE_NAME || 'real_estates_token']; if(token){ const p=jwt.verify(token,process.env.JWT_SECRET); req.user=await User.findById(p.sub).select('-password -resetTokenHash'); } } catch {}
  next();
}
export async function protect(req,res,next) {
  try {
    const token=req.cookies?.[process.env.COOKIE_NAME || 'real_estates_token'];
    if(!token) return res.status(401).json({success:false,message:'Please sign in to continue.'});
    const p=jwt.verify(token,process.env.JWT_SECRET);
    req.user=await User.findById(p.sub).select('-password -resetTokenHash');
    if(!req.user) return res.status(401).json({success:false,message:'Account not found.'});
    next();
  } catch { return res.status(401).json({success:false,message:'Your session has expired. Please sign in again.'}); }
}
export function adminOnly(req,res,next) {
  if(req.user?.role !== 'admin') return res.status(403).json({success:false,message:'Administrator access required.'});
  next();
}
