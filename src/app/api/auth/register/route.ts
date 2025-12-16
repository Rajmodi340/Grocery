import { NextRequest,NextResponse } from "next/server";
import User from "@/src/models/usermodel";
import bcrypt from "bcryptjs";
import connecttoDB from "@/src/lib/db";
export async function POST(req:NextRequest) {
    try{
await connecttoDB();
const {name ,email,password}=await req.json();
const existUser=await User.findOne({email});
if(existUser){
    return new NextResponse(JSON.stringify({message:"User already exists"}),{status:400})
}
if(password.length<6){
    return new NextResponse(JSON.stringify({message:"Password must be at least 6 characters long"}),{status:400})
}
const hashpassword=await bcrypt.hash(password,10)
const user= await User.create({
    name,email,password:hashpassword
})
return new NextResponse(JSON.stringify({message:"User registered successfully",user}),{status:201
})
    }

    catch(error){
        console.log("Error registering user:",error);
    }
}