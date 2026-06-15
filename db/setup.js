const pool = require("./config")

async function setup(){

    try {
        let authors =`
        CREATE TABLE IF NOT EXISTS "Authors"(
        id SERIAL PRIMARY KEY,
        "fullName" VARCHAR(120) NOT NULL,
        gender VARCHAR(6) NOT NULL)
        `

        let posts = `
        CREATE TABLE IF NOT EXISTS "Posts"(
        id SERIAL PRIMARY KEY,
        title VARCHAR(100),
        difficulty VARCHAR(6),
        "estimatedTime" INT,
        description TEXT,
        "totalVote" INT DEFAULT 0,
        "imageUrl" VARCHAR(100),
        "createdDate" DATE,
        "AuthorId" INT ,
        CONSTRAINT fk_AuthorId
        FOREIGN KEY ("AuthorId")
        REFERENCES "Authors"(id)
        )`

        let drop =`
        DROP TABLE IF EXISTS "Posts","Authors"`

        await pool.query(drop)
        console.log("Drop table succses");
        await pool.query(authors)
        console.log('table Authors has been created');
        await pool.query(posts)
        console.log('Table Posts has been created');
        
        
    } catch (error) {
        console.log('Error create table', error);
        
    }
    


}
setup()