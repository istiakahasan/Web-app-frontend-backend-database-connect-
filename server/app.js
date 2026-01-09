const express=require("express");
require("dotenv").config();
const cors=require("cors");
const bcrypt=require("bcrypt");
const User=require("./models/user.model");
const { error } = require("node:console");
require("./config/database");
const saltRounds = 10;
const  jwt = require('jsonwebtoken');
const passport=require("passport");
require("./config/passport");


const app=express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(passport.initialize());




//home route
app.get("/",(req,res)=>{
    res.send("welcome to the server");
});


//register route
app.post("/register",async(req,res)=>{
   try {
     const user=await User.findOne({username:req.body.username});
    if(user)return res.status(400).send({message:"Username already exists"});
    
    
    
    bcrypt.hash(req.body.password, saltRounds, async function(err, hash) {
    const newUser=new User({
        username:req.body.username,
        password:hash,
    });


    await newUser.save().then((user) => {
        res.send({
            success:true,
            message:"User registered successfully",
            user:{
                id:user._id,
                username:user.username,
            }
        });
    }).catch((error) => {
            res.send({
                success:false,
                message:"user in not created",
                error:error,
        });
    });
}); 
} 
     catch (error) {
        res.status(500).send(error.message);
    }
});





//login route
app.post("/login",async(req,res)=>{
    
    const user=await User.findOne({username:req.body.username});
    if(!user){
        return res.status(401).send({
            success:false,
            message:"User is not found",
        });
    }

     if(!bcrypt.compareSync(req.body.password,user.password)){
        return res.status(401).send({
            success:false,
            message:"Incorrect password",
        });
    }

    const payload={
        id:user._id,
        username:user.username,
    };

    const token=jwt.sign(payload,process.env.SECRET_KEY,{expiresIn:"2d"});
    return res.status(200).send({
        success:true,
        message:"login successfully",
        token:"Bearer "+token,
    })

});

//profile route
app.get("/profile", passport.authenticate('jwt', { session: false }),
    function(req, res) {
        res.status(200).send({
            success:true,
            user:{
            id:req.user._id,
            username:req.user.username,
        }


        });

    }
);




//resource not found
app.use((req,res,next)=>{
    res.status(404).json({message:"Resource not found",});
});

//server error
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).send('Something broke!')
});



module.exports=app;