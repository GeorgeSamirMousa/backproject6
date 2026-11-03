import { Router } from "express";

import { aggregate1, aggregate2, aggregate3, aggregate4, booksdetals, checkTitle, deletBooksByYear, findbook, manybooksdetals, manyfindbookByGenre, manyfindbookByGenreExept, manyfindbookByYear, manyfindbookByYearInt, manyfindbookSkip, titleIndex, updatebook } from "./books.service.js";


const booksRouter= Router()
booksRouter.post("/collection/books",async(req,res)=>{
    const {title}=req.body
    try {
     await checkTitle(title)
     return res.status(200).json(title) 
    
 } catch (error) {
     console.log(error);
    return res.status(400).json({msg:"title is not found"})
    
 }

})
booksRouter.post("/collection/books/index",async(req,res)=>{

const result = await titleIndex()
    return res.status(400).json(result)
})
booksRouter.post("/books",async(req,res)=>{
   const {title ,author,year,genres}=req.body
const result= await booksdetals(title,author,year,genres)
    return res.status(400).json(result)
})
booksRouter.post("/collection/books/index",async(req,res)=>{

const result = await titleIndex()
    return res.status(400).json(result)
})
booksRouter.post("/books/batch",async(req,res)=>{
   try {
       const {books}=req.body
       const result= await manybooksdetals(books)
       return res.status(201).json(result)
   } catch (error) {
    console.log(error);
    
       return res.status(201).json({msg:"data is wrong"})
    
   } 
})
booksRouter.patch("/books/:Future",async(req,res)=>{
try {
    const {Future}=req.params
    const {year}= req.body
    const result = await updatebook(Future, year)
    return res.status(201).json(result)
} catch (error) {
       return res.status(404).json({msg:"title is wrong"})
    
}

})
booksRouter.get("/books/title",async(req,res)=>{
try {
    const {title}=req.query
    const result = await findbook({title})
    if (result==null) {
        return res.status(404).json({msg:"title is wrong"})
    } else {
        return res.status(200).json(result)
        
    }
} catch (error) {
       return res.status(404).json({msg:"title is wrong"})
    
}

})
booksRouter.get("/books/year/",async(req,res)=>{
try {
    const {from,to}= req.query
   const numFrom= Number(from)
   const numTo= Number(to)
    
    const result = await manyfindbookByYear({year:{ $gte:numFrom , $lte: numTo }})
    if (result.length===0) {
        return res.status(404).json({msg:"title is wrong"})
    } else {
    return res.status(201).json(result)
    }
} catch (error) {
        return res.status(404).json({msg:"title is wrong"})
    
}

})
booksRouter.get("/books/genre",async(req,res)=>{
try {
    const {genre}= req.query
  
    
    const result = await manyfindbookByGenre({ genres: genre })
    if (result.length===0) {
        return res.status(404).json({msg:"title is wrong"})
    } else {
    return res.status(200).json(result)
    }
} catch (error) {
        return res.status(404).json({msg:"title is wrong"})
    
}

})
booksRouter.get("/books/skip-limit",async(req,res)=>{
try {
    
  
    
    const result = await manyfindbookSkip()
    if (result.length===0) {
        return res.status(404).json({msg:"title is wrong"})
    } else {
    return res.status(200).json(result)
    }
} catch (error) {
        return res.status(404).json({msg:"title is wrong"})
    
}

})
booksRouter.get("/books/year-integer",async(req,res)=>{
try {
    const result = await manyfindbookByYearInt({ year: { $type: "int" } })
    if (result.length===0) {
        return res.status(404).json({msg:"title is wrong"})
    } else {
    return res.status(201).json(result)
    }
} catch (error) {
        return res.status(404).json({msg:"title is wrong"})
    
}

})
booksRouter.get("/books/exclude-genres",async(req,res)=>{
try {
    const result = await manyfindbookByGenreExept({ genres:{ $nin: [ "romace", "fantasy" ] }})
    if (result.length===0) {
        return res.status(404).json({msg:"title is wrong"})
    } else {
    return res.status(200).json(result)
    }
} catch (error) {
        return res.status(404).json({msg:"title is wrong"})
    
}

})
booksRouter.get("/books/before-year",async(req,res)=>{
const {year}=req.query
const numyear =Number(year)
try {
    const result = await deletBooksByYear({year: { $lt: numyear } })
    if (result===0) {
        return res.status(404).json({msg:"title is wrong"})
    } else {
    return res.status(200).json(result)
    }
} catch (error) {
        return res.status(404).json({msg:"title is wrong"})
}
})
booksRouter.get("/books/aggregate1",async(req,res)=>{
const {year}=req.body

try {
    const result = await aggregate1(year)
    if (result.length===0) {
        return res.status(404).json({msg:"year is wrong"})
    } else {
    return res.status(200).json(result)
    }
} catch (error) {
        return res.status(404).json({msg:"year is wrong"})
}
})
booksRouter.get("/books/aggregate2",async(req,res)=>{
const {year}=req.body

try {
    const result = await aggregate2(year)
    if (result.length===0) {
        return res.status(404).json({msg:"year is wrong"})
    } else {
    return res.status(200).json(result)
    }
} catch (error) {
   return res.status(404).json({msg:"year is wrong"})
}
})


booksRouter.get("/books/aggregate3",async(req,res)=>{
try {
    const result = await aggregate3()
    return res.status(200).json(result)
    }
 catch (error) {
   return res.status(404).json({msg:" wrong"})
}   
})
booksRouter.get("/books/aggregate4",async(req,res)=>{
try {
    const result = await aggregate4()
    return res.status(200).json(result)
    }
 catch (error) {
   return res.status(404).json({msg:" wrong"})
}   
})



export default booksRouter






