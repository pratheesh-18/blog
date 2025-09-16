const express  =require('express')



const {createuser,loginUser} = require("../Controller/UserController")
const router = express.Router()


router.post('/',createuser)
router.post('/',loginUser)