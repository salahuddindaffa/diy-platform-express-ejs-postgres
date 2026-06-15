const pool = require("./config")
const fs = require ('fs').promises

async function seed() {

    try {

        let authors = JSON.parse(await fs.readFile("./data/authors.json","utf-8"))

        authors = authors.map(obj =>{
            return  `('${obj.fullName}','${obj.gender}')`
        }).join(',\n')

        let posts = JSON.parse(await fs.readFile("./data/posts.json","utf-8"))
        posts = posts.map(obj=>{
            return `('${obj.title}','${obj.difficulty}','${obj.estimatedTime}','${obj.description}','${obj.totalVote}','${obj.imageUrl}','${obj.createdDate}','${obj.AuthorId}')`
        })

        let authorsDB = `
        INSERT INTO "Authors" ("fullName",gender)
        VALUES \n`
        authorsDB +=authors

        let postsDB =`
        INSERT INTO "Posts" (title,difficulty, "estimatedTime",description,"totalVote","imageUrl","createdDate","AuthorId")
        VALUES ${posts}`

        await pool.query(authorsDB)
        console.log("insert authors values hasbeen succses ");
        await pool.query(postsDB)
        console.log("object posts values hasbeen succses");
        
    } catch (error) {
        console.log("error",error);
        
    }
    
}
seed()