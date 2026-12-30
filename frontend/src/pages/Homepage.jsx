import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import RateLimit from '../components/RateLimit'
import axios from 'axios';
import toast from 'react-hot-toast';
import NoteCard from '../components/NoteCard';
import api from '../lib/axios';
import Notesnotfound from '../components/Notesnotfound';
const Homepage = () => {
  const [isRateLimit,setisRateLimit]= useState(false);
  const [notes,setNotes]=useState([]);
  const [loading,setloading]=useState(true);
  useEffect(()=>{
    const fetchnotes=async()=>{
      try{
        const res=await api.get("/notes");
        console.log(res.data);
        setNotes(res.data);
        setisRateLimit(false);
      }
      catch(error){
        console.log("error fetching notes");
        if(error.response.status===429){
          setisRateLimit(true);
        }
        else{
          toast.error("Failed to load"); 
        }
      }
    }
    fetchnotes();
  },[]);
  return (
    <div className='min-h-screen'>
      <Navbar/>
      {isRateLimit && <RateLimit/>}
      <div className='max-w-7xl mx-auto p-4 mt-6'>
          {true && <div className='text-center text-primary py-10'>loading notes.. </div>}
          {notes.length===0 && !isRateLimit && <Notesnotfound/>}
          {notes.length>0 && !isRateLimit && (<div className='grid gridcols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {notes.map(note=>(
              <NoteCard key={note._id} note={note} setNotes={setNotes}/>
          ))}
          </div>)}
      </div>
    </div>
  )
}

export default Homepage