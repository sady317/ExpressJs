const express=require('express')
const router=express.Router()



router.get('/register',(req,res)=>{
    res.send('This is get method register')
})
router.get('/signin',(req,res)=>{
    res.send('This is get method signin')
})

module.exports=router