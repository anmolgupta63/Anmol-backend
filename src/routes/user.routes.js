import { Router } from "express";
import { userRegister } from "../controllers/user.controllers.js";
import { upload } from "../middlewares/multer.middleware.js";

const router = Router()

router.route("/register").post(
    //sending images to frontend through using middleware
    upload.fields(
        [
            {
               name: "avatar",
               maxCount: 1
            },
            {
               name: "coverImage",
               maxCount: 1 
            }
        ]
    ) ,userRegister)


export default router