

const errorHandler = (err,req,res,next) => {
    console.log(err.message);
    const statuscode = err.message || 500;





    res.status(500).json({
        "message":err.message||"Internal server error",
        "success":false
    })




}

export default errorHandler




