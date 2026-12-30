import express from "express"
import dotenv from "dotenv";
import cors from "cors";
import notesroutes from "./routes/notesroutes.js"
import {connectdb} from "./config/db.js"
const app=express();
const PORT=process.env.PORT || 5001;

dotenv.config();


app.use(cors({
    origin:"http://localhost:5173"
}
));
app.use(express.json());//middlewae=parse json bodies

app.use("/api/notes",notesroutes);

connectdb().then(()=>{
    app.listen(PORT,()=>{
    console.log("server started on port:",PORT);
})
})




//mongodb+srv://<db_username>:7okSz4Z7xOS4VDF0@cluster0.enjkasq.mongodb.net/

//7okSz4Z7xOS4VDF0