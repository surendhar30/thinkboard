import express from "express";
import { createnotes,getnotebyid, deletenotes, getallnotes, updatenotes } from "../controllers/notescontroller.js";

const router=express.Router();
router.get("/",getallnotes);
router.get("/:id",getnotebyid);
router.post("/",createnotes);
router.put("/:id",updatenotes)
router.delete("/:id",deletenotes);

export default router;