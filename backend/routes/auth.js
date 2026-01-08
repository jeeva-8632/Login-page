const express= require("express");
const User=require("../models/User");
const bcrypt=require("bcrypt");
const jwt=require("jsonwebtoken");

const router=express.Router();

router.post("/signup",async(req,res)=> {
     console.log("Signup route hit", req.body);
    try{
        const{name, email,password}=req.body;
        const exists=await User.findOne({email});
        if(exists){
            return res.status(400).json({msg:"Email already exists"});
        }

        const hashed=await bcrypt.hash(password,10);

        await User.create({
            name,
            email,
            password:hashed
        });
        res.status(201).json({msg:"you're now signup successfully"});
    } catch(error){
        res.status(500).json({msg:"server error",error});
    }
});

router.post("/login",async(req,res)=> {
    try{
        const {email,password}=req.body;

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ msg: "Invalid email or password" });
        }
        const match=await bcrypt.compare(password,user.password);
        if(!match){
            return res.status(400).json({msg:"invalid email or password"});
        }

        const token=jwt.sign(
            {id:user._id,email:user.email},
            process.env.JWT_SECRET,
            {expiresIn:"1d"}
        );
        res.json({token});
    } catch(error){
        res.status(500).json({msg:"server error",error});
    }
});

module.exports=router;