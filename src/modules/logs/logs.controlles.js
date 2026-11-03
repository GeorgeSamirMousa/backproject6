import { Router } from "express";
import { newLogs } from "./logs.service.js";
import { logsmodel } from "../../DB/models/logs.models.js";
import { ObjectId } from "mongodb";

const logsRouter= Router()
logsRouter.post("/collection/logs/capped",async(req,res)=>{
return res.status(200).json({msg:"ok",
    collection: logsmodel.collectionName
}) 
})
logsRouter.post("/logs",async(req,res)=>{
    try {
        const{book_id,action}=req.body
       const books_id= new ObjectId(book_id)
        const result = await newLogs(books_id,action) 
        
        return res.status(200).json(result) 
    } catch (error) {
        console.log(error);
        return res.status(401).json({msg:"data is wrong"}) 
        
    }
})

export default logsRouter
