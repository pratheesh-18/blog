const express = require("express")
const { createCategory, getCategory, updateCategory, deleteCategory } =require("../Controller/Category_controller.js") ;

const router = express.Router();

router.post("/", createCategory);
router.get("/", getCategory);
router.put("/:category_id", updateCategory);
router.delete("/:category_id", deleteCategory);

module.exports=router
