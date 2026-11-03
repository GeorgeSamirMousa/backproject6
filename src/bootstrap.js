import { DB, testDBConnection } from "./DB/db.conniction.js"
import express from "express"
import booksRouter from "./modules/books/books.controlles.js"
import authorsRouter from "./modules/Authors/authors.controlles.js"
import logsRouter from "./modules/logs/logs.controlles.js"
authorsRouter
const app = express( )
export const bootstrap = async()=>{
    await testDBConnection()
    app.use(express.json())
    app.listen(1616,()=>{
        console.log("server runnning on port 1616");
        
    })
app.use(booksRouter,authorsRouter,logsRouter)
}

