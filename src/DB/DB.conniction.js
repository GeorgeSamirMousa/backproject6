import { MongoClient } from "mongodb";
const client = new MongoClient("mongodb://localhost:27017")
export const DB= client.db("data") 
export const testDBConnection =async()=>{
    try {
        await client.connect()
        console.log("DB connected successfully");
    } catch (error) {
        console.log("DB connection failed=>",error);
        
    }
}

