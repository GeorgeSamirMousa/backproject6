import { booksmodel } from "../../DB/models/books.model.js"



 export const checkTitle = async(title)=>{

        await booksmodel.insertOne({
            title
        })
    }
export const titleIndex=async()=>{ 
    return await  booksmodel.createIndex({title:1})

}
export const booksdetals = async(title, author, year ,genres)=>{
 return await booksmodel.insertOne({
            title, author, year ,genres
        })
}
export const manybooksdetals = async(books)=>{
 return await booksmodel.insertMany(books)
}
export const updatebook =async(title ,year)=>{
    return await booksmodel.updateOne(
       { title }, { $set: { year } }
    )
}
export const findbook=async(query)=>{
    return await booksmodel.findOne(
query
    )
}
export const manyfindbookByYear=async(query)=>{
    return await booksmodel.find(query).toArray()
}
export const manyfindbookByGenre=async(query)=>{
    return await booksmodel.find(query).toArray()
}
export const manyfindbookSkip=async()=>{
    return await booksmodel.find()
    .sort({ year: -1 })
    .skip(2)
    .limit(3)
    .toArray()
}

export const manyfindbookByYearInt=async(query)=>{
    return await booksmodel.find(query).toArray()
}
export const manyfindbookByGenreExept=async(query)=>{
    return await booksmodel.find(query).toArray()
}
export const deletBooksByYear =async(year)=>{
    return await booksmodel.deleteMany(year)
} 
export const aggregate1 =async(query)=>{
    return await booksmodel.aggregate([ { $match: { year:{$gt: query}} },
        { $sort:{year: -1} }]).toArray()
}
export const aggregate2 =async(query)=>{
    return await booksmodel.aggregate([ { $match: { year:{$gt: query}} },
      { $project :{title:1,author:1,year:1,_id:0}}]).toArray()
}
export const aggregate3 =async()=>{
    return await booksmodel.aggregate([ { $unwind: "$genres" }]).toArray()
}
export const aggregate4 =async()=>{
    return await booksmodel.aggregate([{
    $lookup: {
        from: "logs",
        localField: "_id",
        foreignField: "book_id",
        as: "logs"
    }
} ]).toArray()
}

