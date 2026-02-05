const express=require('express')
const app=express()
const userRouter=require('./routes/user')
app.use("/api/user",userRouter)

app.use('/register',(req,res)=>{
    // res.status(200).json({
    //     "message":"I am a register page"
    //     ,statusCode:200
    // })
// res.redirect("/login")
// REDIRECT IS USE FOR SEARCHING ONE PAGE AND GOING ANOTHER PAGE

res.statusCode=200
res.sendFile(__dirname + "/views/register.html")
// dirname means directory name .
})


app.get('/login',(req,res)=>{
    // res.cookie('name','sady')
    // res.cookie("Age",30)
    res.clearCookie('name')
    res.append('id','293938')
    res.end()
})

app.use('/',(req,res)=>{
 res.statusCode=200
res.sendFile(__dirname  + "/views/index.html")
})
app.use((req,res)=>{
    res.send('<h1>404 !!! page not found!</h1>')
})


module.exports=app;