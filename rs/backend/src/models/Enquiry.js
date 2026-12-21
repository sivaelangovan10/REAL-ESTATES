import mongoose from 'mongoose';
const schema=new mongoose.Schema({
 type:{type:String,enum:['property','project','general'],default:'general'},
 property:{type:mongoose.Schema.Types.ObjectId,ref:'Property',default:null},project:{type:mongoose.Schema.Types.ObjectId,ref:'Project',default:null},
 user:{type:mongoose.Schema.Types.ObjectId,ref:'User',default:null},
 name:{type:String,required:true,trim:true},email:{type:String,required:true,lowercase:true,trim:true},phone:String,subject:String,message:{type:String,required:true},
 status:{type:String,enum:['new','contacted','closed'],default:'new'}
},{timestamps:true});
export default mongoose.model('Enquiry',schema);
