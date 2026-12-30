import mongoose from "mongoose"


export const connectdb=async ()=>{
  try{
   await mongoose.connect(process.env.MONGO_URL);
   console.log("mongodb connected successfully");
  }
  catch(error){
    console.log("error in connecting ",error);
    process.exit(1) // status 1 means exit with failure
  }
}