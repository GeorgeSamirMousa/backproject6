import { logsmodel } from "../../DB/models/logs.models.js"


export const check = async(title)=>{

    await logsmodel.insertOne({
    title
    })
    }
    export const newLogs=async(book_id,action)=>{
      return  await logsmodel.insertOne({
            book_id,action
        })
    }
  