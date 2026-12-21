import mongoose from 'mongoose';
const userSchema = new mongoose.Schema({
  name:{type:String,required:true,trim:true,maxlength:100},
  email:{type:String,required:true,unique:true,lowercase:true,trim:true},
  phone:{type:String,trim:true,default:''},
  password:{type:String,required:true,select:false},
  role:{type:String,enum:['user','admin'],default:'user'},
  wishlist:[{type:mongoose.Schema.Types.ObjectId,ref:'Property'}],
  saved:[{type:mongoose.Schema.Types.ObjectId,ref:'Property'}],
  resetTokenHash:String, resetTokenExpires:Date
},{timestamps:true});
export default mongoose.model('User',userSchema);
