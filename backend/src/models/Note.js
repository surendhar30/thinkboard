import mongoose from "mongoose";
//schema,model
const noteschema=new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    content:{
        type:String,
        required:true
    },
},{timestamps:true})

const Note=mongoose.model("Note",noteschema)
export default Note;
