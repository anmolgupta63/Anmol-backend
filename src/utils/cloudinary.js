import { v2 as cloudinary } from "cloudinary";
import fs from "fs"

cloudinary.config({ 
        cloud_name: CLOUDINARY_CLOUD_NAME, 
        api_key: CLOUDINARY_API_KEY, 
        api_secret: CLOUDINARY_API_SECRET // Click 'View API Keys' above to copy your API secret
    });
const uploadOnCloudinary = async (localFilePath) => {
    try{
    if (!localFilePath) return null
    //upload the file on cloudinary
    const response = await cloudinary.uploader.upload(localFilePath, {
        resource_type: "auto"
    })
    //file has been uploaded successfully
    console.log("file is uploaded on cloudinary ", response.url);
    return response
}
    catch{
        fs.unlinkSync(localFilePath) //remove the locally saved temporary file from the server as the upload opeartion got failed
        return null;
    }

}
export {uploadOnCloudinary}

// const result = cloudinary.uploader.upload("image.jpg",
//     {},
//     function(error, result) {console.log(result); });