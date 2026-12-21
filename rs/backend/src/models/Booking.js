import mongoose from 'mongoose';
const schema=new mongoose.Schema({
 property:{type:mongoose.Schema.Types.ObjectId,ref:'Property',required:true},user:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},
 date:{type:Date,required:true},timeSlot:{type:String,enum:['09:00','10:00','11:00','12:00','14:00','15:00','16:00','17:00'],required:true},
 phone:{type:String,required:true},notes:String,status:{type:String,enum:['pending','confirmed','completed','cancelled'],default:'pending'}
},{timestamps:true});
export default mongoose.model('Booking',schema);
