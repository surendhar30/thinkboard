import Note from "../models/note.js";
export async function getallnotes(req,res){
   try{
       const  notes=await Note.find().sort({createdAt:-1})
       res.status(200).json(notes)
   }
   catch(error){
      console.log("error in getallnotes controller",error)
        res.status(500).json({message:"Internal server error"})
   }
}
export async function getnotebyid(req,res){
   try{
       const  note=await Note.findById(req.params.id)
       if(!note)return res.status(404).json({message:"Note not found"})
       res.json(note)
   }
   catch(error){
      console.log("error in getallnotes controller",error)
        res.status(500).json({message:"Internal server error"})
   }
}
export async function createnotes(req,res){
   try{
       const {title,content}=req.body
       const note=new Note({title,content})
       const savenote=await note.save();
      res.status(201).json(savenote)
   }
   catch(error){
      console.log("error in getallnotes controller",error)
        res.status(500).json({message:"Internal server error"})
   }
}
export async function updatenotes(req,res){
   try{
       const {title,content}=req.body
       await Note.findByIdAndUpdate(req.params.id,{title,content})
      res.status(201).json({message:"Note updated"});
   }
   catch(error){
      console.log("error in getallnotes controller",error)
        res.status(500).json({message:"Internal server error"})
   }
}
export async function deletenotes(req,res) {
   try{
      const deletenotes=await Note.findByIdAndDelete(req.params.id)
      res.status(200).json({message:"Note deleted"})
   } 
   catch(error){
      
   }  
}
