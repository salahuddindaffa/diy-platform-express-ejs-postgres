const pool = require("../db/config")
const {Author,Post,AuthorDetail,PostDetail} = require("./class")


class Model{

    static async readAuthor(){
        
        try {
        let selectAuthor = `
        SELECT * FROM "Authors" ORDER BY id ASC
        `

        let {rows} = await pool.query(selectAuthor)

        let result = rows.map(obj=>{
            return new Author(obj.id,obj.fullName,obj.gender)

        })
        return result
        } catch (error) {
            throw errors
            
        }

    }
    static async showAuthorDetail(){
        try {
            let data =`
            SELECT a.id, a."fullName", a.gender, COUNT(p.id) AS "totalPost",SUM(p."totalVote") AS "totalVote", AVG(p."estimatedTime")::FLOAT AS "averageTime"
            FROM "Authors"a
            LEFT JOIN "Posts" p
            ON a.id = p."AuthorId"
            GROUP BY a.id, a."fullName",a.gender
            ORDER BY a.id ASC `

            let {rows} = await pool.query(data)
            console.log(data);

            return rows.map(obj => {
                return new AuthorDetail(
                    obj.id,
                    obj.fullName,
                    obj.gender,
                    obj.totalPost,
                    obj.totalVote,
                    obj.averageTime
                )
            
            }

            )
           
        } catch (error) {
            throw errors
            
        }
    }
     
    
    static async readPost(search){
        try {
            let data = `SELECT id, "title","difficulty","totalVote"
            FROM "Posts" 
            `
            let value =[]
            if(search){
                data +=`
                WHERE title ILIKE $1`
                value.push(`%${search}%`)
            }
            data += `
                ORDER BY "totalVote" ASC`
            let {rows} = await pool.query(data,value)

            let result =rows.map(obj =>{
                return new Post(obj.id,obj.title, obj.difficulty, obj.totalVote)
            })
            return result
        } catch (error) {
            throw errors
            
        }
    }
    static async showPostDetail(id){

        try {
            let data = `
            SELECT p.*, a."fullName" AS "authorName"
            FROM "Posts" p
            JOIN "Authors" a
            ON a.id = p."AuthorId"
            WHERE p.id = $1
            `
        let {rows} = await pool.query(data,[id])

         let obj = rows[0]

         return new PostDetail(
            obj.id, obj.title, obj.difficulty, obj.totalVote, obj.estimatedTime, obj.description, obj.imageUrl, obj.createdDate, obj.AuthorId, obj.authorName
         )
        
          
        } catch (error) {
            throw errors
            
        }


    }
    static async addPost(title,AuthorId,difficulty ,estimatedTime,description,imageUrl,createdDate){
        try {
            let data =`INSERT INTO "Posts" (title ,"AuthorId", difficulty, "estimatedTime",description,"imageUrl", "createdDate")
        VALUES ($1,$2,$3,$4,$5,$6,$7) 
        RETURNING *`

         await pool.query(data,[title,AuthorId,difficulty,estimatedTime,description,imageUrl,createdDate])
        

  


        } catch (error) {
            throw errors
            
        }
    }
    static async editPost(id,title,AuthorId,difficulty,estimatedTime,description,imageUrl,createdDate){
        try {
            let data=`UPDATE "Posts"
            SET title = $1,
                "AuthorId"=$2,
                difficulty=$3,
                "estimatedTime"=$4,
                description =$5,
                "imageUrl" = $6,
                "createdDate" = $7
                WHERE id = $8
                RETURNING *
            `
            await pool.query(data,[title,AuthorId,difficulty,estimatedTime,description,imageUrl,createdDate,id])
        } catch (error) {
            throw errors
            
        }
    }
    static async deletePost(id){
        try {
            let data =`
            DELETE 
            FROM "Posts"
            WHERE id = $1`
            await pool.query(data, [id])
        } catch (error) {
            throw errors
            
        }
    }
    static async votepost(id){
       try {
         let data =`
         UPDATE "Posts"
         SET "totalVote" = "totalVote" +1
         WHERE id = $1
         `
         await pool.query(data,[id])
       } catch (error) {
        throw errors
        
       }
    }
}
module.exports = Model