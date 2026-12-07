const express = require('express');
const router = express.Router();
//middleware

const auth = function (req,res,next){
    req.user = {user_id:1,role:"student"};
    if(req.user){
        next();
    }
    res.json({
        success:false,
        message:"not a valid user"
    })
}

const isStudent = function(req,res,next){
    if(req.user.role === "student"){
        next();
    }
    res.json({
        success:false,
        message:"not a student"
    })
}

const isAdmin = function(req,res,next){
    if(req.user.role === "admin"){
        next();
    } 
    res.json({
        success:false,
        messagge:"not a admin"
    })
}

//routes

router.get('/',auth,isStudent,(req,res) => {
    console.log("inside student page");
    res.send("inside student page");
})
router.get('/admin',auth,isAdmin,(req,res)=>{
    console.log("inside admin page");
    res.send("inside admin page");
})


module.exports = router;