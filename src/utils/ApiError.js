class ApiError extends Error{
    constructor(
        statusCode, 
        message = "something went wrong", 
        errors = [],
        statck = ""
    ){ // overwrite
        super(message)
        this.statusCode = statusCode
        this.data = null
        this.message = message
        this.success = false // false because we handling the apierror not apiresponse
        this.errors = errors

        if (statck) {
            this.stack = statck    
        }
        else{
            Error.captureStackTrace(this, this.constructor)
        }
    }
}
export { ApiError }