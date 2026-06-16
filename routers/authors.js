const router = require('express').Router()
const Controller = require("../controller/controller")

router.get("/", Controller.showAuthor)
router.get("/detail", Controller.showAuthorDetail)

module.exports = router;