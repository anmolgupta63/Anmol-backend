import multer from "multer";

const storage = multer.diskStorage({ // multer configuration storage method use as a middleware 
  destination: function (req, file, cb) {
    cb(null, "./public/temp")
  },
  filename: function (req, file, cb) {
      cb(null, file.originalname)
    }
  })

export const upload = multer(
    {
        storage
    }
)

 