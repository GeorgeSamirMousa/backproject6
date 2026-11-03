
import { DB } from "../db.conniction.js";


export const logsmodel =await DB.createCollection("logs",{
      capped: true,
      size:1048576})
