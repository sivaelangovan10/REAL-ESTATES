import mongoose from 'mongoose'; import slugify from 'slugify';
const schema=new mongoose.Schema({
 name:{type:String,required:true,trim:true},slug:{type:String,unique:true,index:true},tagline:String,description:String,
 status:{type:String,enum:['upcoming','ongoing','completed'],default:'upcoming'},
 location:{city:String,area:String,country:String},heroImage:String,gallery:[{url:String,alt:String}],
 startingPrice:{type:Number,default:0},currency:{type:String,default:'USD'},completionDate:Date,progress:{type:Number,min:0,max:100,default:0},
 unitTypes:[String],amenities:[String]
},{timestamps:true});
schema.pre('validate',function(next){if(this.name&&!this.slug)this.slug=slugify(this.name,{lower:true,strict:true});next();});
export default mongoose.model('Project',schema);
