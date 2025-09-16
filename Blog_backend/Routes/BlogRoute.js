const express = require("express")
const multer =require('multer')
const path =require('path')



const storage = multer.diskStorage({
    destination:(req,file,cb)=>{
       cb(null,'upload')
    },
    filename:(req,file,cb)=>{
      cb(null,file.fieldname+'_'+ Date.now() + path.extname(file.originalname))
    }
  })
  
  const upload = multer({
    storage:storage
  })

const {createPost,getPost,getCategoryPosts,getSinglePost,updatePost,deletePost,getTrendingPosts,getEditorPosts,updateViews,updateLikes,getHeroPost} =require("../Controller/BlogController.js") 
const router = express.Router()

router.post('/', upload.single('files'), createPost);
router.get('/',getPost)
router.get('/singleposts/:id',getSinglePost)
router.get('/trendingposts/',getTrendingPosts)
router.get('/editorposts/',getEditorPosts)
router.get('/heroposts/',getHeroPost)
router.get('/category/:category_id',getCategoryPosts)
router.put('/:id',updatePost)
router.put('/updateviews/:id',updateViews)
router.put('/updatelikes/:id',updateLikes)
router.delete('/:id',deletePost)


module.exports=router
