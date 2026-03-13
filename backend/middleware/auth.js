import User from "../models/User.js";
import jwt from 'jsonwebtoken';


export const Protect= async (req,res,next)=>{
    let token;

    if (req.header.authorization && req.headers.authorization.startsWith("Bearer")){
        try{
                    token=req.headers.authorization.split(" ")[1]


        const decoded =jwt.verify(token,process.env.JWT_SECRET)

        req.user =await User.findById(decode.id.select("-password"));

        return next();
        }catch(err){
            console.log("TOKEN verification failed ",err.message);
            return res.status(401).json({mesage:"Not authorized to access this site "})
        }


    }
    return res.status(401).json({mesage:"Not authorized to access this site "});
}

// Authorozarion :[Bearer,<token>]