
import { DB } from "../db.conniction.js";


export const booksmodel =await DB.createCollection("books",{ validator: { $jsonSchema: {
        required: ["title"],
        properties: { title:{

            "bsonType": "string",
            "minLength": 1,}
        }
    }}})

