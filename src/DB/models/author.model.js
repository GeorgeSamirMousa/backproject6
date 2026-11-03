
import { DB } from "../db.conniction.js";


export const authormodel = DB.collection("authors")

    export const detelsAuthor = async(name,nationality)=>{

  return  await authormodel.insertOne({
            name, nationality
        })
    }
