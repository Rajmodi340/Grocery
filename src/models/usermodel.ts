import mongoose from "mongoose"
interface IUser{
    _id:mongoose.Types.ObjectId
    name:string 
    email:string
    password:string
    mobile:string 
    role:"user"|"deliveryboy"|"admin"

}
const userschema = new mongoose.Schema<IUser>({
name:{
    type:String,
    required:true
},
email:{
    type:String,
    unique:true,
    required:true
},
password:{
    type:String,
    required:true
},
mobile:{
    type:String,
    required:false
},
role:{
    type:String,
    enum:["user","deliveryboy","admin"],
    default:"user"
}
},{timestamps:true})
const User=mongoose.models.User || mongoose.model<IUser>("User",userschema)
export default User