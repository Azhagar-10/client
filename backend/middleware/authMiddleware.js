
import jwt from "jsonwebtoken";

const authMiddleware = (req, res, next) => {
    // Get JWT token from cookies
    const token = req.cookies?.token;

    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Please login first"
        });
    }

    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.user = decoded;
        next();

    } catch (error) {
        console.error("Authentication error:", error.message);

        return res.status(401).json({
            success: false,
            message: "Invalid or expired token"
        });
    }
};

export default authMiddleware;


/*import jwt from "jsonwebtoken";

const authMiddleware = (req,res,next) => {


    const token = req.cookie.token;

    if(!token){
        return res.status(401).json({
            message: "Please login first"
        });
    }

    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );
        
        req.user = decoded;
        next();
    } catch (error){
        res.status (401).json({
            message: "Invalid token"
        });
    }
    
    

}
export default authMiddleware;*/