import { Router } from "express";
import { detelsAuthor } from "../../DB/models/author.model.js";


const authorsRouter= Router()
authorsRouter.post("/collection/Authors",async(req,res)=>{
    const {name}=req.body
    const{nationality}=req.body

   const result = await detelsAuthor(name,nationality)
  
    return res.status(200).json(result) 
})


export default authorsRouter