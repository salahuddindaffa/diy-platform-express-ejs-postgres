const pool =require("../db/config")
const Model = require("../models/model")

class Controller{
    static async landingPage(req,res){
        try {
            res.render("landingPage")
        } catch (error) {
            res.send(error.message)
            
        }
    }
    static async showAuthor(req,res){
        try {
            const authors = await Model.readAuthor()
            res.render("authors", {authors})
        } catch (error) {
            console.log(error);
            res.send(error.message)
            
        }
    }

    static async showAuthorDetail(req,res){
       
        try {
            const authors = await Model.showAuthorDetail()
            res.render("authorDetail",{authors})
            console.log(authors[0]);
            
        } catch (error) {
            res.send(error.message)
            
        }
    }
    static async showPost(req,res){
        try {
            const{search} = req.query
            const posts = await Model.readPost(search)
            res.render("posts", {posts})
        } catch (error) {
            res.send(error.message)
            
        }
    }
    static async showPostDetail(req,res){
     
        try {
            const {id} = req.params
            const post = await Model.showPostDetail(id)
            res.render("postDetail",{post})
        } catch (error) {
            console.log(error);
            res.send(error.message)
            
        }
    }
    static async addForm(req,res){
        try {
            const authors = await Model.readAuthor()
            res.render("addPost", {authors, errorMessage :[]})
        } catch (error) {
            res.send(error.message)
            
        }
    }
    static async postAdd(req,res){
        try {
             const {title,AuthorId,difficulty,estimatedTime,description,imageUrl,createdDate} = req.body
             let error =[]
            if(!title) error.push("Title is required")
            if(!AuthorId) error.push("Author is required")
            if(!difficulty) error.push("Difficulty is required")
            if(!estimatedTime) error.push("Estimated time is required")
            if(!description) error.push("Description is required")
            if(!imageUrl) error.push("image URL is required")
            if(!createdDate) error.push("Created Date is required")

            if(estimatedTime && Number(estimatedTime)<5){
                error.push("minimum estimated time is 5 minutes.")
            }
            if (title && title.length > 100) {
                error.push("Post title maximum character is 100.")
            }
            if (imageUrl && imageUrl.length > 100) {
                error.push("Image Url maximum character is 100.")
            }
            if (createdDate && new Date(createdDate) > new Date()) {
                error.push("Maximum created date is today.")
            }
            if (description) {
                let totalWord = description.trim().split(/\s+/).length

                if (totalWord < 10) {
                    error.push("Minimum word in description is 10.")
                }
            }
            if(error.length >0){
                const authors = await Model.readAuthor()
                return res.render("addPost",{authors, errorMessage : error}

                )
            }
            await Model.addPost(title,AuthorId,difficulty,estimatedTime,description,imageUrl,createdDate)
            res.redirect("/posts")
        } catch (error) {
            res.send(error.message)
            
        }

    }
    static async editForm(req,res){
        try {
            const {id} = req.params
            const post = await Model.showPostDetail(id)
            const authors = await Model.readAuthor()
            res.render("editPost",{post,authors})
        } catch (error) {
            res.send(error.message)
            
        }
    }
    static async postEdit(req,res){
    try {
        const {id} = req.params

        const {
            title,
            AuthorId,
            difficulty,
            estimatedTime,
            description,
            imageUrl,
            createdDate
        } = req.body

        let error = []

        if(!title) error.push("Title is required")
        if(!AuthorId) error.push("Author is required")
        if(!difficulty) error.push("Difficulty is required")
        if(!estimatedTime) error.push("Estimated time is required")
        if(!description) error.push("Description is required")
        if(!imageUrl) error.push("Image URL is required")
        if(!createdDate) error.push("Created Date is required")

        if(estimatedTime && Number(estimatedTime) < 5){
            error.push("Minimum estimated time is 5 minutes.")
        }

        if(title && title.length > 100){
            error.push("Post title maximum character is 100.")
        }

        if(imageUrl && imageUrl.length > 100){
            error.push("Image Url maximum character is 100.")
        }

        if(createdDate && new Date(createdDate) > new Date()){
            error.push("Maximum created date is today.")
        }

        if(description){
            let totalWord = description.trim().split(/\s+/).length

            if(totalWord < 10){
                error.push("Minimum word in description is 10.")
            }
        }

        if(error.length > 0){
            const authors = await Model.readAuthor()

            return res.render("editPost",{
                post:{
                    ...req.body,
                    id
                },
                authors,
                errorMessage:error
            })
        }

        await Model.editPost(
            id,
            title,
            AuthorId,
            difficulty,
            estimatedTime,
            description,
            imageUrl,
            createdDate
        )

        res.redirect("/posts")

    } catch (error) {
        res.send(error.message)
    }
}
    static async deletePost(req,res){
        try {
            const {id} = req.params
        await Model.deletePost(id)
        res.redirect("/posts")
        } catch (error) {
            res.send(error.message)
            
        }
    }
    static async votePost(req,res){
        try {
            const {id} = req.params
            await Model.votepost(id)
            res.redirect(`/posts/${id}`)
        } catch (error) {
            res.send(error.message)
            
        }
    }
}
module.exports = Controller