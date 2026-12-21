import mongoose from 'mongoose';
import slugify from 'slugify';
const schema = new mongoose.Schema({
 title:{type:String,required:true,trim:true}, slug:{type:String,unique:true,index:true},
 description:{type:String,default:''}, listingType:{type:String,enum:['sale','rent'],default:'sale'},
 propertyType:{type:String,enum:['apartment','villa','penthouse','townhouse','mansion','land'],default:'apartment'},
 price:{type:Number,required:true,min:0}, currency:{type:String,default:'USD'},
 status:{type:String,enum:['available','sold','rented','draft'],default:'available'}, featured:{type:Boolean,default:false},
 location:{city:String,area:String,address:String,country:String,coordinates:{lat:Number,lng:Number}},
 bedrooms:{type:Number,default:0},bathrooms:{type:Number,default:0},areaSqft:{type:Number,default:0},parking:{type:Number,default:0},yearBuilt:Number,
 images:[{url:String,alt:String}],amenities:[String],specifications:[{label:String,value:String}],
 project:{type:mongoose.Schema.Types.ObjectId,ref:'Project'}
},{timestamps:true});
schema.pre('validate',function(next){ if(this.title && !this.slug) this.slug=slugify(this.title,{lower:true,strict:true}); next(); });
export default mongoose.model('Property',schema);
