import mongoose from 'mongoose';
const bikeSchema=new mongoose.Schema({slug:{type:String,unique:true,required:true},name:String,brand:String,category:String,price:Number,engine:Number,power:Number,weight:Number,year:Number,image:String,color:String,description:String,featured:Boolean,newArrival:{type:Boolean,default:false},status:{type:String,enum:['available','sold'],default:'available'}},{timestamps:true});
export const Bike=mongoose.model('Bike',bikeSchema);
export const Enquiry=mongoose.model('Enquiry',new mongoose.Schema({name:String,email:String,phone:String,bike:String,bikeSlug:String,message:String,status:{type:String,default:'new'}},{timestamps:true}));
export const Setting=mongoose.model('Setting',new mongoose.Schema({key:{type:String,unique:true},value:mongoose.Schema.Types.Mixed}));
export const Photo=mongoose.model('Photo',new mongoose.Schema({data:{type:Buffer,required:true},contentType:{type:String,required:true}},{timestamps:true}));
