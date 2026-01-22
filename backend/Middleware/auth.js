import User from '../Models/user.js';
import jwt from 'jsonwebtoken';

const protect=async (req,res,next)=>{
    let token;

    // Authorization:[Bearer, <token>]
    if(req.headers.authorization && req.headers.authorization.startsWith('Bearer')){
        try{
        token=req.headers.authorization.split(" ")[1]; //to get token 1=>index " "=>to avoid space before token
        const decoded=jwt.verify(token,process.env.JWT_SECRET)

        req.user=await User.findById(decoded.id).select("-password");

        return next(); //go to next router handler
        }catch(err){
            console.error("Error: ",err.message);
            return res.status(401).json({message:"Unauthorized user"});
        }
    }
     return res.status(401).json({message:"Unauthorized user"});
}

export default protect;
