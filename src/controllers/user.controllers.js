import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js"
import { User } from "../models/user.model.js"
import { uploadOnCloudinary } from "../utils/cloudinary.js"
import {  ApiResponse } from "../utils/ApiResponse.js"

const userRegister = asyncHandler(async(req, res, next) => {
     //get user details from frontend
     //validation- check each and every field not empty
     //check if user is already exists: username, email
     //check for images, check for avatar
     //image upload them to cloudinary - check for avatar
     //create user object for information - create entry in db
     //while sending response to frontend remove password and refresh token field from response
     //check for user creation
     //return res

     const {fullName, username, email, password} = req.body
     console.log("email: ", email)

     if ([fullName, username, email, password].some((field) => field?.trim() === "")) {
        throw new ApiError(400, "All fields are required")
     }

    //check if user is already exists
     const existedUser = User.findOne({
        $or: [{ email }, { username }]
     })
     if (existedUser) {
        throw new ApiError(409, "user is already exists");
        
     }
     //currently at server not in cloudinary
     const avatarLocalPath = req.files?.avatar[0]?.path
     const coverImageLocalPath = req.files?.coverImage[0]?.path

     if (!avatarLocalPath) {
        throw new ApiError(400, "Avatar file is required"); 
     }

     const avatar = await uploadOnCloudinary(avatarLocalPath)
     const coverImage = await uploadOnCloudinary(coverImageLocalPath)

     if (!avatar) {
        throw new ApiError(400, "Avatar file is required");  
     }
    //create entry in db
     const user = await User.create({
        fullName,
        email,
        password,
        avatar: avatar.url,
        coverImage: coverImage?.url || "",
        username: username.toLowerCase()
     })

     const createdUser = await User.findById(user._id).select(
        "-password -refreshToken"
     )

    if (!createdUser) {
        throw new ApiError(500, "Something went wrong while registering the user");  
    }

    return res
           .status(201)
           .json(
            new ApiResponse(
                200,
                createdUser,
                "User registered successfully"
            )
           )

})
export {
    userRegister,
}