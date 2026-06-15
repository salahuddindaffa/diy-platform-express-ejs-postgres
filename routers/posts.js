const router = require('express').Router()
const Controller = require("../controller/controller")

router.get("/" , Controller.showPost)
router.get("/add",Controller.addForm)
router.post("/add", Controller.postAdd)
router.get("/:id/edit", Controller.editForm)
router.post("/:id/edit", Controller.postEdit)
router.get("/:id/delete", Controller.deletePost)
router.get("/:id/vote", Controller.votePost)

router.get("/:id", Controller.showPostDetail)

module.exports =router