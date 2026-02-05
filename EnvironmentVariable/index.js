require('dotenv').config()
const express=require('express')
const app=express()
const port=process.env.port

app.get('/',(req,res)=>{
    res.send('hello this is home route')
})



app.listen(port,()=>{
    console.log(`server is running succesfully at http://localhost:${port}`)
   
})