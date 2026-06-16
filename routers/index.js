const  router = require('express').Router()
const Controller = require("../controller/controller")
const { Router } = require('express')
// const controller =
const authorsRouter = require("./authors")
const postsRouter = require("./posts")

router.get("/",Controller.landingPage)
router.use("/authors", authorsRouter)

router.use("/posts",postsRouter )

module.exports = router   