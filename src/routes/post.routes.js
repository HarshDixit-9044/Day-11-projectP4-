const express=require("express")
const postController=require("../controllers/post.controller")
const postRouter=express.Router()
const multer=require("multer")
const upload=multer({storage:multer.memoryStorage()})

/**
 * post /api/posts [Protected]
 * req.body={caption ,image-file}
 */

postRouter.post("/",upload.single("image"),postController.createPostController)

postRouter.get("/",postController.getPostController)

// http://localhost:3000/api/posts/details/:id

postRouter.get("/details/:postId",postController.getPostDetailsController)

module.exports=postRouter