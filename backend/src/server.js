import express from "express"
import dotenv from "dotenv";
import cors from "cors";
import notesroutes from "./routes/notesroutes.js"
import {connectdb} from "./config/db.js"
import path from "path"
dotenv.config();

const app=express();
const PORT=process.env.PORT || 5001;
const __dirname=path.resolve()



if(process.env.NODE_ENV !=="production"){
    app.use(cors({
    origin:"http://localhost:5173"
}
));
}

app.use(express.json());//middlewae=parse json bodies

app.use("/api/notes",notesroutes);

// if(process.env.NODE_ENV === "production"){
//     app.use(express.static(path.join(__dirname,"../frontend/dist")))

// app.get("*",(req,res)=>{
//     res.sendFile(path.join(__dirname,"../frontend","dist","index.html"))
// })
// }
if (process.env.NODE_ENV === "production") {
  const distPath = path.resolve(__dirname, "../frontend/dist");
  app.use(express.static(distPath));

  app.get("/{*splat}", (req, res) => {
    res.sendFile(path.join(distPath, "index.html"));
  });
}

connectdb().then(()=>{
    app.listen(PORT,()=>{
    console.log("server started on port:",PORT);
})
})




//mongodb+srv://<db_username>:7okSz4Z7xOS4VDF0@cluster0.enjkasq.mongodb.net/

//7okSz4Z7xOS4VDF0