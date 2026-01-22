import express from 'express';
import User from '../Models/user.js';
import protect from '../Middleware/auth.js';
import jwt from 'jsonwebtoken';

const router=express.Router();

console.log("authRoutes loaded"); // to test

router.post('/signup',async (req,res)=>{
    const {username,email,password,committee}=req.body;
    try{
        if(!username || !email || !password || !committee){
            return res.status(400).json({message:"Please fill all the fields"});
        }
        const userExists=await User.findOne({email});
        if(userExists){
           return res.status(400).json({message:"User already exists"});
        }
        const user=await User.create({username,email,password,committee});
        const token=generateToken(user._id);
        res.status(201).json({username:user.username,email:user.email,committee:user.committee,token})
    }catch(err){
        console.error("ACTUAL ERROR:", err);
        res.status(500).json({message: "Server error.."});
    }
});

router.post('/login',async (req,res)=>{
   const {username,password}=req.body;
    try{
        if(!username || !password){
            return res.status(400).json({message:"Please fill all the fields"});
        }
        const user=await User.findOne({username});

        if(!user || !(await user.comparePasswords(password))){
            return res.status(400).json({message:"Invalid credentials"});
        }
        const token=generateToken(user._id);
        res.status(200).json({username:user.username,email:user.email,committee:user.committee,token});
    }catch(err){
        console.error("ACTUAL ERROR:", err);
        res.status(500).json({message: "Server error.."});
    }
})

//to access the currently logged in user
router.get('/me',protect,async (req,res)=>{
    res.status(200).json(req.user);
});

//JWT Token generation
const generateToken=(id)=>{
    return jwt.sign({id},process.env.JWT_SECRET,{expiresIn:"30d"})
}

export default router;
