import express from 'express';
// import User from '..models/user.js';
import { Protect } from '../middleware/auth.js'; 
import jwt from 'jsonwebtoken';


const router =express.Router();


// registration route 

router.post('/register', async(req,res)=>{
    const {username ,email,password} =req.body;
    try{
        if (!username  ||!email||!password){
            return res.status(400).json(({mesage:"please enter required details"}));
        }

const userExists =await User.findOne({email});
if (userExits){
    return res.status(400).json(({mesage:"Already exits"}));
}

const user= await User.create({username,eamil,password});
const token =genetrateToken(user._id);
res.status (201).json({
    id:user_id,
    username:user.username,
    email:user.email,
    token,
})

    }catch (err){
        res.status(500).json({message:"Server error"});
    }
    
})

// login route


router.post('/login', async(req,res)=>{
    const {username ,email,password} =req.body;
    try{
        if (!username  ||!email||!password){
            return res.status(400).json(({mesage:"please enter required details"}));
        }

        const user =await User.findOne({email});


        if (!user|| !(await user.matchPassword(password))){
            return res.status(401).json(({mesage:"Invalid details"}));

        }
        const token =genetrateToken(user._id);
        res.status(200).json({
                id:user_id,
                username:user.username,
                email:user.email,
                token,

        });


    }catch (err){
        res.status(500).json({message:"Server error"});
    }
    
})



// valid session

router.get("/me",Protect,async(req,res)=>{
    res.status(200).json(req.user);
})


// genetrate token
const genetrateToken =(id)=>{
    return jwt.sign({id},process.env.JWT_SECRET,{expiresIn:"30d"})
}


export default router;