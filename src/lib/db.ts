import mongoose from "mongoose";
const mongodburl=process.env.MONGO_URI
if(!mongodburl){
    throw new Error("MONGO_URI is not defined in environment variables");
}
let cache=global.mongoose
if(!cache){
    cache=global.mongoose={conn:null,promise:null}

}
const connecttoDB=async()=>{
    if(cache.conn){
        return cache.conn
    }
    if(!cache.promise){
cache.promise= mongoose.connect(mongodburl).then((conn)=>conn.connection)
    }
try{
    const conn=await cache.promise
    return conn
}
catch(error){
    console.log("Error connecting to database:",error);
}
}
export default connecttoDB;